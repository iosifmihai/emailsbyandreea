import { useId, useState } from "react";
import PageHero from "../components/layout/PageHero";
import { Reveal } from "../components/ui/Reveal";
import { Arrow } from "../components/ui/Arrow";
import { business, mailto, site, social } from "../data/site";
import { fill, useI18n } from "../lib/i18n";
import { Seo, businessSchema } from "../lib/seo";
import { submitForm } from "../lib/submitForm";
import "./Contact.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = {
  name: "",
  company: "",
  website: "",
  email: "",
  phone: "",
  message: "",
  consent: false,
};

export default function Contact() {
  const uid = useId();
  const { copy, path } = useI18n();
  const { commercialTerms, contactPage, ui } = copy;
  const t = ui.contact;
  const [values, setValues] = useState(EMPTY);
  // Positions in contactPage.interests, so choices follow a language switch.
  const [interests, setInterests] = useState([]);
  // field -> name of its message in `t`, for the same reason
  const [errors, setErrors] = useState({});
  // idle | sending | sent | drafted | error
  const [state, setState] = useState("idle");
  const [botField, setBotField] = useState("");

  const set = (k) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const toggleInterest = (index) =>
    setInterests((list) =>
      list.includes(index) ? list.filter((i) => i !== index) : [...list, index],
    );

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "nameMissing";
    if (!values.email.trim()) e.email = "emailMissing";
    else if (!EMAIL_RE.test(values.email.trim())) e.email = "emailInvalid";
    if (!values.message.trim()) e.message = "messageMissing";
    if (!values.consent) e.consent = "consentMissing";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setState("sending");

    const chosen = interests.map((i) => contactPage.interests[i]);
    const lines = [
      `${t.draftName}: ${values.name.trim()}`,
      values.company.trim() && `${t.draftCompany}: ${values.company.trim()}`,
      values.website.trim() && `${t.draftWebsite}: ${values.website.trim()}`,
      `${t.draftEmail}: ${values.email.trim()}`,
      values.phone.trim() && `${t.draftPhone}: ${values.phone.trim()}`,
      chosen.length && `${t.draftInterests}: ${chosen.join(", ")}`,
      "",
      values.message.trim(),
    ].filter(Boolean);

    const draft = mailto({
      subject: `${t.draftSubject} ${values.name.trim()}${
        values.company.trim() ? `, ${values.company.trim()}` : ""
      }`,
      body: lines.join("\n"),
    });

    const result = await submitForm(
      {
        kind: "enquiry",
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim(),
        website: values.website.trim(),
        phone: values.phone.trim(),
        interests: chosen,
        message: values.message.trim(),
        botField,
      },
      draft,
    );

    if (!result.ok) {
      setState("error");
      return;
    }
    if (result.via === "email") {
      setValues(EMPTY);
      setInterests([]);
      setState("sent");
    } else {
      setState("drafted");
    }
  };

  const field = (key, label, props = {}) => (
    <div className="cf__field">
      <label htmlFor={`${uid}-${key}`} className="cf__label">
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={`${uid}-${key}`}
        name={key}
        className="cf__input"
        value={values[key]}
        onChange={set(key)}
        aria-invalid={errors[key] ? "true" : undefined}
        aria-describedby={errors[key] ? `${uid}-${key}-err` : undefined}
        {...props}
      />
      {errors[key] && (
        <p className="cf__err" id={`${uid}-${key}-err`}>
          {t[errors[key]]}
        </p>
      )}
    </div>
  );

  return (
    <>
      <Seo
        title={contactPage.metaTitle}
        description={contactPage.metaDescription}
        path={path("/contact")}
        jsonLd={businessSchema}
      />

      <PageHero
        eyebrow={contactPage.eyebrow}
        title={contactPage.heading}
        lead={contactPage.intro}
        crumbs={[{ label: t.crumb }]}
      />

      <section className="section ctc">
        <div className="shell ctc__grid">
          {/* ---- aside ---- */}
          <aside className="ctc__aside">
            <Reveal>
              <p className="label">{t.directLabel}</p>
              <a className="ctc__mail" href={`mailto:${site.email}`}>
                {site.email}
                <Arrow size={13} />
              </a>
            </Reveal>

            <Reveal delay={90} className="ctc__block">
              <p className="label">{t.elsewhereLabel}</p>
              <ul className="ctc__social">
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer noopener">
                      {s.label}
                      <Arrow size={12} />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160} className="ctc__block ctc__how">
              <p className="label">{t.howLabel}</p>
              <p>{fill(t.how, { email: site.email })}</p>
            </Reveal>

            <Reveal delay={230} className="ctc__block ctc__how">
              <p className="label">{commercialTerms.label}</p>
              {commercialTerms.contact.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </Reveal>

            <Reveal delay={300} className="ctc__block ctc__how">
              <p className="label">{ui.global.businessDetails}</p>
              <p>
                {business.name}, {business.taxId}
              </p>
            </Reveal>
          </aside>

          {/* ---- form ---- */}
          <div className="ctc__formwrap">
            <form className="cf" onSubmit={onSubmit} noValidate>
              <fieldset className="cf__set">
                <legend className="cf__legend">{t.aboutLegend}</legend>
                <div className="cf__row">
                  {field("name", t.name, {
                    required: true,
                    autoComplete: "name",
                    type: "text",
                  })}
                  {field("email", t.email, {
                    required: true,
                    autoComplete: "email",
                    type: "email",
                    inputMode: "email",
                  })}
                </div>
                <div className="cf__row">
                  {field("company", t.company, {
                    autoComplete: "organization",
                    type: "text",
                  })}
                  {field("website", t.website, {
                    autoComplete: "url",
                    type: "url",
                    placeholder: "https://",
                  })}
                </div>
                <div className="cf__row cf__row--single">
                  {field("phone", t.phone, {
                    autoComplete: "tel",
                    type: "tel",
                    inputMode: "tel",
                  })}
                </div>
              </fieldset>

              <fieldset className="cf__set">
                <legend className="cf__legend">{t.interestsLegend}</legend>
                <ul className="cf__interests">
                  {contactPage.interests.map((label, i) => {
                    const id = `${uid}-int-${i}`;
                    const checked = interests.includes(i);
                    return (
                      <li key={label}>
                        <input
                          type="checkbox"
                          id={id}
                          className="cf__chk visually-hidden"
                          checked={checked}
                          onChange={() => toggleInterest(i)}
                        />
                        <label htmlFor={id} className="cf__chip">
                          <span className="cf__chipbox" aria-hidden="true" />
                          {label}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>

              <fieldset className="cf__set">
                <legend className="cf__legend">{t.messageLegend}</legend>
                <div className="cf__field">
                  <label htmlFor={`${uid}-message`} className="cf__label">
                    {t.message}
                    <span aria-hidden="true"> *</span>
                  </label>
                  <textarea
                    id={`${uid}-message`}
                    name="message"
                    rows="6"
                    className="cf__input cf__textarea"
                    value={values.message}
                    onChange={set("message")}
                    aria-invalid={errors.message ? "true" : undefined}
                    aria-describedby={errors.message ? `${uid}-message-err` : undefined}
                  />
                  {errors.message && (
                    <p className="cf__err" id={`${uid}-message-err`}>
                      {t[errors.message]}
                    </p>
                  )}
                </div>

                {/* Honeypot: hidden from people, catnip for bots. */}
                <div className="cf__bot" aria-hidden="true">
                  <label htmlFor={`${uid}-hp`}>{t.leaveEmpty}</label>
                  <input
                    id={`${uid}-hp`}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </div>

                <div className="cf__consent">
                  <input
                    type="checkbox"
                    id={`${uid}-consent`}
                    className="cf__chk visually-hidden"
                    checked={values.consent}
                    onChange={set("consent")}
                    aria-invalid={errors.consent ? "true" : undefined}
                    aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
                  />
                  <label htmlFor={`${uid}-consent`} className="cf__chip cf__chip--consent">
                    <span className="cf__chipbox" aria-hidden="true" />
                    <span>
                      {t.consent}{" "}
                      <a href={path("/privacy-policy")}>{t.consentPolicy}</a>.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="cf__err" id={`${uid}-consent-err`}>
                      {t[errors.consent]}
                    </p>
                  )}
                </div>
              </fieldset>

              <div className="cf__foot">
                <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
                  <span>{state === "sending" ? t.sending : t.submit}</span>
                  <Arrow className="btn__arrow" />
                </button>
                <p
                  className={`cf__status${state === "error" ? " cf__status--error" : ""}`}
                  role="status"
                >
                  {state === "sent" && t.sent}
                  {state === "drafted" && t.drafted}
                  {state === "error" && t.failed}
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
