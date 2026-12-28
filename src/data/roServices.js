/**
 * The Romanian words of the services overview and the nine service pages. Part
 * of ro.js, kept apart only for its length.
 *
 * Same shapes as services.js and content.js, with the English slugs: routeMap.js
 * holds the Romanian addresses. Every fact mirrors the English copy.
 *
 * „Audit gratuit” names an option of the contact form (roPages.js): keep the
 * two the same.
 */

export const pillars = [
  {
    n: "01",
    title: "Fundație strategică și date corecte",
    copy: "Punem de acord partea tehnică și strategia. În această etapă aduc datele la un loc, autentific domeniile de trimitere pentru livrabilitate maximă și transform comunicarea fragmentată într-o strategie coerentă și predictivă, care ghidează creșterea de mai departe.",
    core: "Auditul programului, dezvoltarea strategiei, configurarea contului, integrarea platformei.",
    slugs: ["audit", "strategy", "account-setup"],
  },
  {
    n: "02",
    title: "Automatizări care aduc venituri",
    copy: "Surse de venit care lucrează 24/7. Flow-urile automate răspund la comportamentele care arată intenție mare de cumpărare, recuperează venituri pierdute și grăbesc următoarea comandă, prin secvențe bine gândite, în mai mulți pași.",
    core: "Configurarea automatizărilor de bază, optimizarea continuă a flow-urilor, testare A/B/N avansată.",
    slugs: ["automation-setup", "flow-optimization"],
  },
  {
    n: "03",
    title: "Execuție integrată pe mai multe canale",
    copy: "Creșterea coordonată a audienței. Formularele performante din site transformă vizitatorii în abonați, iar campaniile de email și SMS sunt sincronizate între canale, pentru un impact promoțional maxim.",
    core: "Newslettere promoționale, implementare de pop-up-uri, integrarea strategică a SMS marketingului.",
    slugs: ["newsletters", "pop-up-implementation", "sms-marketing"],
  },
  {
    n: "04",
    title: "Responsabilitate și raportarea performanței",
    copy: "De la engagement la rezultate financiare. Raportarea transparentă lasă deoparte cifrele care doar arată bine și îți prezintă clar atribuirea veniturilor, evoluția LTV și informațiile despre conversie de care ai nevoie ca să validezi și să ghidezi fiecare investiție.",
    core: "Raportare la obiect și recomandări strategice.",
    slugs: ["reporting"],
  },
];

export const servicesPage = {
  metaTitle: "Email marketing pentru magazine online",
  metaDescription:
    "Servicii de email marketing și SMS pentru magazine online: audit, strategie, configurare, automatizări, newslettere, pop-up-uri și raportare.",
  heading: "Servicii de email marketing pentru magazine online",
  intro:
    "Emailul și SMS-ul îți oferă o legătură directă cu clienți care au ales să primească vești de la tine. Construiesc programe de lifecycle gândite ca un sistem, care reunesc segmentarea inteligentă a audienței, atribuirea precisă și automatizarea, toate gândite în jurul Customer Lifetime Value.",
  positioning: {
    heading: "Email și SMS care accelerează veniturile magazinelor online consacrate",
    copy: "Lucrez cu branduri de e-commerce consacrate, în creștere rapidă, și le construiesc canale de lifecycle pe o arhitectură scalabilă, bazată pe date. Primești strategia, configurarea tehnică și rapoarte clare despre contribuția emailului și a SMS-ului la veniturile tale.",
    points: [
      {
        title: "Gestionarea completă a canalului",
        copy: "Mă ocup de ecosistemul tău de email de la un capăt la altul: de la preluarea contului și igiena bazei de date până la segmentare avansată și optimizarea automatizărilor. Fiecare element, inclusiv strategia de newsletter, designul pop-up-urilor și ritmul riguros de testare, este gândit pentru performanță.",
      },
      {
        title: "Strategie SMS integrată",
        copy: "Ca să completez ce faci pe email, construiesc strategii de lifecycle prin SMS care aduc conversii la momentul potrivit, respectă regulile și le oferă clienților o experiență unitară pe toate canalele.",
      },
    ],
  },
  pillarsIntro: {
    heading: "Cei patru piloni ai unei comunicări profitabile",
    copy: "Serviciile mele sunt organizate în patru zone esențiale și acoperă tot drumul, de la corectitudinea datelor până la atribuirea veniturilor.",
  },
  // Romanian only: the page it leads to has no English version.
  specialist: {
    label: "Folosești theMarketer? Vezi cum te pot ajuta",
    to: "/ro/specialist-themarketer",
  },
  faqs: [
    {
      q: "Ce este email marketingul?",
      a: "Email marketingul este strategia digitală prin care trimiți mesaje comerciale unor grupuri de oameni, pe email. Pentru un magazin online înseamnă să folosești lista de abonați ca să construiești relații, să crești vânzările prin promoții și să obții mai multe cumpărări repetate, cu ajutorul segmentării și al automatizării.",
    },
    {
      q: "De ce este email marketingul esențial pentru afacerea mea?",
      a: "Email marketingul este cel mai direct canal către clienții tăi și oferă, de obicei, cel mai mare ROI dintre strategiile de marketing digital. Audiența îți aparține, poți crește Customer Lifetime Value (CLV) și poți genera venituri predictibile fără să depinzi de schimbările de algoritm sau de costurile tot mai mari ale reclamelor.",
    },
    {
      q: "Cu ce platforme de email marketing lucrezi?",
      a: "Lucrez cu o gamă largă de platforme de top, potrivite pentru nevoi diferite de e-commerce: Klaviyo, Mailchimp, theMarketer, Omnisend, AWeber, Beehiiv, HubSpot și Sendy. Oricare ar fi platforma ta actuală, îi pot optimiza funcțiile pentru venituri maxime din e-commerce. Sunt specializată în integrări avansate și migrări strategice.",
    },
    {
      q: "Care este diferența dintre campanii și flow-uri?",
      a: "Flow-urile sunt emailuri automate, declanșate de acțiuni concrete ale clientului (de exemplu, un coș abandonat sau o comandă), care generează venituri 24/7 în fundal. Campaniile sunt trimiteri manuale, făcute o singură dată (newslettere), către anumite segmente, pentru promoții, lansări de produse sau povești de brand.",
    },
    {
      q: "Te ocupi și de design și de texte?",
      a: "Da, serviciile mele sunt complete. Scriu texte strategice, gândite să convertească, și implementez un design adaptat pentru mobil, care respectă întocmai identitatea brandului tău.",
    },
    {
      q: "Cum măsori succesul?",
      a: "Mă concentrez pe indicatori legați de venituri: veniturile totale atribuite emailului și SMS-ului, procentul din veniturile totale (cu o țintă de 25-40%), rata de conversie și Revenue Per Recipient (RPR), adică venitul per destinatar. Urmăresc îndeaproape și livrabilitatea, ca să protejez pe termen lung reputația domeniului.",
    },
    {
      q: "În cât timp se văd rezultatele?",
      a: "Fiecare afacere este diferită, dar optimizarea flow-urilor automate (cum este cel pentru coșul abandonat) aduce adesea creșteri imediate de venituri, în primele 30 de zile. Implementarea completă a strategiei și încălzirea listei arată, de obicei, o creștere semnificativă și constantă în 3-6 luni. Acestea sunt termene orientative, nu o perioadă obligatorie: durata minimă pentru o colaborare continuă este de 1 lună.",
    },
    {
      q: "Cât costă un audit și există o durată minimă?",
      a: "Auditul avansat costă 200 €. Există și un audit mai simplu, gratuit, pentru care poți aplica prin formularul de contact. Dacă mergem mai departe cu o colaborare continuă, durata minimă este de 1 lună.",
    },
  ],
  closing: {
    heading: "Următorul tău nivel de creștere începe aici.",
    copy: "Hai să lucrăm împreună și să punem datele clienților tăi la treabă, pe email și SMS.",
    cta: { label: "Lucrează cu mine", to: "/contact" },
  },
};

export const commercialTerms = {
  label: "Bine de știut",
  heading: "Prețuri și condiții, pe înțelesul tuturor",
  points: [
    {
      title: "Audit avansat: 200 €",
      copy: "Auditul complet al programului tău de email, cu un raport detaliat al contului și un plan de acțiune ordonat pe priorități.",
    },
    {
      title: "Audit mai simplu: gratuit",
      copy: "Nu ești încă în punctul în care ai nevoie de auditul avansat? Poți aplica pentru unul mai simplu, gratuit. Alege „Audit gratuit” în formularul de contact și povestește-mi despre contul tău de email.",
    },
    {
      title: "Colaborare: de la 1 lună",
      copy: "Dacă mergem mai departe cu o colaborare continuă, durata minimă este de 1 lună.",
    },
  ],
  contact: [
    "Auditul avansat costă 200 €. Pentru cel mai simplu, gratuit, alege „Audit gratuit” în formular.",
    "Pentru o colaborare continuă, durata minimă este de 1 lună.",
  ],
};

export const services = [
  /* ------------------------------------------------------------ audit -- */
  {
    slug: "audit",
    name: "Audit",
    summary:
      "O analiză completă a livrabilității, a flow-urilor, a segmentării și a conținutului, care arată exact unde pierzi venituri.",
    metaTitle: "Audit email marketing pentru e-commerce",
    metaDescription:
      "Audit de email marketing pentru livrabilitate, automatizări, segmentare și conținut, cu un plan prioritizat pe 90 de zile.",
    headline: "Audit complet de email marketing",
    intro:
      "Cele mai multe branduri pierd venituri din cauza unor probleme pe care nu le văd. Auditul le scoate la iveală și îți oferă un plan strategic clar, ca să stabilizezi performanța și apoi să o crești.",
    highlightsLabel: "Cum funcționează",
    highlights: [
      {
        title: "Analiză în profunzime",
        copy: "Îți analizez contul de email marketing ca să văd exact unde se pierd veniturile potențiale.",
      },
      {
        title: "Plan de acțiune",
        copy: "Primești un plan ordonat pe priorități, cu recomandări bazate pe date, care îți ghidează echipa în optimizare și în implementarea tehnică.",
      },
    ],
    deliverablesLabel: "Ce primești",
    deliverables: [
      "Un raport detaliat al contului, care rezumă situația actuală, riscurile, oportunitățile și KPI-urile de pornire, cu repere relevante de comparație.",
      "Recomandări strategice pentru următoarele 3-6 luni: un plan ordonat pe priorități, cu raportul dintre efort și impact, ordinea pașilor, ipoteze de testare și reguli clare de măsurare.",
    ],
    showTerms: true,
    ctaLabel: "Cere un audit",
    faqs: [
      {
        q: "Cât costă auditul?",
        a: "Auditul avansat descris pe această pagină costă 200 €. Dacă vrei să începi cu ceva mai simplu, poți aplica pentru un audit gratuit: alege „Audit gratuit” în formularul de contact.",
      },
      {
        q: "Ce este un audit de email marketing?",
        a: "Este o analiză completă, bazată pe date, a întregului tău program de email: livrabilitate, flow-uri automate, segmentare și strategie de conținut. Funcționează ca un diagnostic precis, care arată unde pierzi venituri și ce îți blochează creșterea.",
      },
      {
        q: "De ce este important auditul pentru un brand consacrat?",
        a: "Îți oferă o perspectivă obiectivă, din exterior, asupra performanței, pe care echipele interne o ratează adesea. Primești un raport detaliat al contului, cu riscuri, oportunități și KPI-uri de pornire, plus un plan pe priorități care îi arată echipei tale de ce să se ocupe mai întâi și ce mai poate aștepta.",
      },
      {
        q: "Cui i se potrivește auditul?",
        a: "Serviciul este gândit pentru magazine online consacrate, a căror creștere a stagnat, ale căror campanii merg tot mai slab sau care au un cost de achiziție (CPA) ridicat. Este pentru afaceri pregătite să investească într-o strategie clară, bazată pe date.",
      },
      {
        q: "Ce probleme concrete rezolvă auditul?",
        a: "Auditul diagnostichează trei probleme de bază: (1) venituri pierdute (flow-uri automate slab optimizate), (2) probleme de livrabilitate (emailuri care ajung în spam și afectează reputația de expeditor) și (3) lipsuri de strategie (segmentare ineficientă sau absența unei hărți clare a parcursului clientului).",
      },
      {
        q: "Cât durează auditul?",
        a: "Auditul complet durează, de obicei, între 2 și 3 săptămâni din momentul în care primesc accesul necesar la cont. Este timpul de care am nevoie pentru analiza în profunzime a datelor, verificarea tehnică și redactarea planului strategic detaliat.",
      },
      {
        q: "Care este cea mai valoroasă parte a auditului?",
        a: "Planul pe 90 de zile, ordonat pe priorități. Nu este doar o listă de probleme, ci un plan de acțiune pas cu pas, care detaliază flow-urile, testele și corecturile tehnice de care trebuie să te ocupi, plus ordinea în care să le abordezi.",
      },
      {
        q: "Auditul include și implementarea recomandărilor?",
        a: "Auditul îți oferă diagnosticul detaliat și planul strategic pentru implementare. Este un serviciu separat de administrarea continuă. Dacă vrei să mă ocup apoi eu de implementare și administrare, planul este punctul nostru de plecare, iar durata minimă este de 1 lună.",
      },
      {
        q: "Ce acces la date îți trebuie pentru audit?",
        a: "Am nevoie de acces doar pentru citire la platforma ta principală de email (de exemplu, Klaviyo) și de datele generale de performanță din platforma de e-commerce (de exemplu, Shopify), ca să urmăresc corect comportamentul clienților și atribuirea veniturilor. Toate datele sunt tratate cu strictă confidențialitate profesională.",
      },
    ],
    closing: {
      title: "Nu știi de unde să începi?",
      copy: "Dacă ai deja un cont activ, dar nu vezi rezultatele la care te aștepți, un audit strategic este cel mai bun prim pas. Hai să vedem unde pierzi venituri înainte să construim noua fundație.",
    },
    related: ["strategy", "flow-optimization", "reporting"],
  },

  /* --------------------------------------------------------- strategy -- */
  {
    slug: "strategy",
    name: "Strategie",
    summary:
      "Un plan la nivel de management care ghidează ecosistemul tău de retenție în următoarele 6-12 luni, legat direct de KPI-urile afacerii tale.",
    metaTitle: "Strategie de email marketing",
    metaDescription:
      "Strategie de email marketing pe 6-12 luni pentru magazine online: segmentare, atribuire și automatizări, legate de KPI-urile afacerii tale.",
    headline: "Strategie de email marketing pentru creștere",
    intro:
      "Emailul rămâne canalul cu cel mai mare ROI din e-commerce și depășește constant reclamele plătite. Pornesc de la sistem, nu de la campanii izolate, și îți construiesc un plan personalizat care acoperă segmentarea inteligentă, atribuirea precisă și automatizări făcute să crească odată cu tine.",
    rationale: {
      title: "De la date la creștere, prin pași concreți",
      copy: "Fiecare brand este unic, așa că recomandările generice nu își au locul aici. Construiesc planuri strategice proprii, care aliniază ecosistemul tău de email direct cu KPI-urile principale ale afacerii. Astfel, fiecare campanie și fiecare secvență automată are un obiectiv clar și profitabil, adaptat la dimensiunea și direcția brandului tău.",
    },
    ctaLabel: "Cere un audit",
    faqs: [
      {
        q: "Ce este strategia de email marketing?",
        a: "Este un plan personalizat, la nivel de management, care ghidează întregul tău ecosistem de retenție în următoarele 6-12 luni. Se bazează pe analiza riguroasă a datelor istorice și a comportamentului clienților și îți oferă un plan de execuție pas cu pas, cu impact mare, gândit în jurul obiectivelor tale de venituri.",
      },
      {
        q: "De ce am nevoie de strategie dacă am deja flow-uri?",
        a: "Flow-urile izolate duc adesea la o experiență fragmentată pentru client și la un ROI care stagnează. O strategie transformă automatizările separate într-un ecosistem performant, în care fiecare campanie și fiecare secvență lucrează pentru aceleași KPI-uri. Abordarea aceasta previne oboseala audienței și îți oferă mutări clare, susținute de date, ca să treci de plafonarea veniturilor și să crești eficient.",
      },
      {
        q: "Cui i se potrivește acest serviciu?",
        a: "Serviciul este gândit pentru branduri de e-commerce consacrate, care au depășit configurările de bază și au nevoie de un cadru mai avansat ca să crească. Este potrivit dacă simți că stagnezi sau îți lipsește un plan clar pentru următoarea etapă. Îți ofer coordonarea strategică necesară ca să treci de la automatizări fragmentate la un ecosistem coerent, cu un plan clar în spate.",
      },
      {
        q: "Prin ce diferă de un audit?",
        a: "Auditul este un diagnostic care scoate la iveală pierderile tehnice și strategice imediate. Strategia este planul care urmează: preia concluziile și construiește un motor de creștere pe termen lung. Auditul arată ce lipsește acum, iar strategia stabilește exact cum și când acționezi ca să îți atingi obiectivele de venituri în următoarele 12 luni.",
      },
      {
        q: "Cât durează dezvoltarea strategiei?",
        a: "O strategie completă cere o analiză tehnică și comportamentală în profunzime și durează, de obicei, până la o lună. Am astfel timpul necesar să sintetizez datele istorice, să compar performanța cu repere relevante și să construiesc un plan realist, cu impact mare, adaptat complet la ritmul de creștere și la obiectivele de venituri ale brandului tău.",
      },
      {
        q: "Ce se întâmplă după ce primesc strategia?",
        a: "La livrare primești documentația strategică completă și o sesiune de prezentare, ca totul să fie clar. Apoi poți folosi planul ca ghid pentru echipa ta internă sau putem discuta despre o colaborare pe termen lung, în care asigur coordonarea strategică și optimizarea continuă de care sistemele tale au nevoie ca să își atingă întregul potențial de venituri.",
      },
    ],
    closing: {
      title: "Vrei o direcție strategică clară?",
      copy: "Hai să vorbim despre direcția brandului tău. Te ajut să trasezi drumul spre o profitabilitate sustenabilă și automatizată, printr-un plan strategic personalizat.",
    },
    related: ["audit", "automation-setup", "reporting"],
  },

  /* ---------------------------------------------------- account-setup -- */
  {
    slug: "account-setup",
    name: "Configurare cont",
    summary:
      "Arhitectura tehnică a platformei tale de email, configurată pentru livrabilitate maximă și date corecte încă de la prima trimitere.",
    metaTitle: "Configurare Klaviyo și theMarketer",
    metaDescription:
      "Configurarea sau migrarea platformei de email pentru magazine online, în Klaviyo, theMarketer și altele: integrare, livrabilitate, date corecte.",
    headline: "Configurarea contului de email marketing",
    intro:
      "Pune o fundație solidă pentru magazinul tău online. Mă ocup de arhitectura strategică a platformei tale de email, elimin riscurile tehnice și mă asigur că sistemul este configurat pentru livrabilitate maximă și date corecte din prima zi.",
    body: [
      "Nu lăsa problemele tehnice adunate în timp să îți frâneze creșterea. Construiesc cadrul de care brandul tău are nevoie ca să trimită mesaje automate pe o bază tehnică sănătoasă. Stabilesc reguli riguroase de trimitere și standarde pentru date, iar echipa ta primește planul tehnic prin care platforma de email devine o sursă de venit sigură.",
    ],
    ctaLabel: "Vreau contul configurat",
    faqs: [
      {
        q: "Ce include configurarea contului de email marketing?",
        a: "Serviciul acoperă arhitectura și configurarea profesionistă a platformei tale de email. Mă ocup de alinierea tehnică esențială și de strategia de bază, astfel încât contul tău să fie pregătit pentru livrabilitate maximă, date corecte și automatizări care aduc venituri încă de la prima trimitere.",
      },
      {
        q: "De ce contează o configurare profesionistă pentru un brand consacrat?",
        a: "O configurare profesionistă reduce riscul unor probleme tehnice costisitoare, al ajungerii în spam și al declanșatoarelor bazate pe date greșite. Primești un cont testat complet și gata de folosit, documentația tehnică strategică, structura flow-urilor automate și o sesiune în care îi prezint echipei tale configurarea.",
      },
      {
        q: "Cui i se potrivește acest serviciu?",
        a: "Este gândit pentru branduri de e-commerce în creștere, care au nevoie de o fundație tehnică solidă. Este esențial dacă migrezi către o platformă de email mai puternică, dacă implementezi pentru prima dată o platformă avansată sau dacă ai deja un cont cu probleme tehnice care îl împiedică să dea randament maxim.",
      },
      {
        q: "Cât durează configurarea contului?",
        a: "O infrastructură sigură și complet optimizată are nevoie, de obicei, de 1 până la 2 săptămâni. În acest timp fac configurarea tehnică atentă, verific corectitudinea datelor și pun în funcțiune flow-urile de bază. Durata exactă depinde de complexitatea datelor tale și de viteza integrării platformei, astfel încât totul să fie pus la punct înainte de prima trimitere.",
      },
      {
        q: "Pentru ce platforme faci configurarea și integrarea?",
        a: "Sunt specializată în primul rând în Klaviyo, pentru ecosisteme avansate de e-commerce, dar configurez toate platformele importante, inclusiv theMarketer, Omnisend, Sendy, AWeber, Beehiiv, HubSpot și Mailchimp. Mă concentrez pe o arhitectură tehnică optimă și pe date corecte, indiferent de platforma pe care o alege brandul tău.",
      },
      {
        q: "Ce acces îți trebuie pentru configurare?",
        a: "Pentru o integrare fără probleme am nevoie de acces de administrator la platforma ta de email și de datele de acces API pentru platforma de e-commerce (de exemplu, Shopify sau WooCommerce). Astfel pot verifica sincronizarea datelor și protocoalele tehnice. Toate informațiile sunt tratate la cele mai înalte standarde de securitate și cu strictă confidențialitate.",
      },
      {
        q: "Ce se întâmplă după configurarea contului?",
        a: "La final îți predau un cont testat complet și gata de folosit, împreună cu documentația tehnică strategică și structura flow-urilor automate. Facem o sesiune în care trecem prin toată configurarea, iar echipa ta poate începe să adauge conținut sau putem continua cu o colaborare pe termen lung pentru optimizarea flow-urilor.",
      },
    ],
    closing: {
      title: "Te ține pe loc configurarea actuală?",
      copy: "Un sistem de email performant are nevoie de mai mult decât un simplu cont: are nevoie de o arhitectură tehnică sănătoasă, care să crească fără blocaje. Dacă nu știi sigur că ce ai acum este optimizat pentru creștere, hai să vorbim. Te ajut să afli dacă ai nevoie de o configurare strategică nouă sau dacă un audit este primul pas potrivit ca să recuperezi veniturile pierdute.",
    },
    related: ["audit", "automation-setup", "pop-up-implementation"],
  },

  /* ------------------------------------------------- automation-setup -- */
  {
    slug: "automation-setup",
    name: "Configurare automatizări",
    summary:
      "Flow-uri gândite ca un sistem pentru tot ciclul de viață al clientului: Welcome, Abandoned Cart, Post-Purchase și Winback, construite ca să consolideze retenția în timp.",
    metaTitle: "Automatizări email marketing și SMS",
    metaDescription:
      "Automatizări de email marketing și SMS pentru magazine online: welcome, coș abandonat, browse, post-purchase și winback, construite și testate.",
    headline: "Automatizări email marketing și SMS cu impact mare",
    intro:
      "Automatizările sunt coloana vertebrală a unui magazin online în creștere și aduc, de obicei, 30-60% din veniturile totale din email. Construiesc o arhitectură gândită ca un sistem, care acoperă etapele esențiale din relația cu clientul, de la Welcome și coș abandonat până la Post-Purchase și Winback, creată special ca să consolideze retenția și să îți protejeze livrabilitatea.",
    rationale: {
      title: "De ce funcționează",
      copy: "Secvențele în mai mulți pași răspund cu precizie la comportamentele care arată intenție mare de cumpărare și lucrează 24/7 ca să aducă venituri care altfel s-ar pierde. Primești flow-uri potrivite cu parcursul clienților tăi, testate înainte de lansare și construite pentru optimizare continuă, cu cumpărările repetate și Customer Lifetime Value (CLV) drept obiective.",
    },
    ctaLabel: "Vreau automatizări email și SMS",
    faqs: [
      {
        q: "Ce sunt automatizările de email marketing?",
        a: "Sunt mesaje personalizate care pleacă pe baza unor reguli strategice, declanșate de acțiuni concrete ale clientului: se uită la un produs, abandonează coșul sau finalizează o comandă. Ai astfel o sursă de venit care lucrează 24/7, de sine stătător, și brandul tău transmite mesajul potrivit la momentul potrivit, fără intervenție manuală.",
      },
      {
        q: "Ce include serviciul de automatizare?",
        a: "Serviciul acoperă, de la un capăt la altul, arhitectura strategică, construcția tehnică și integrarea logicii pentru flow-urile tale esențiale de email și SMS. Mă ocup de tot procesul, de la harta parcursului clientului până la verificarea riguroasă a calității (QA), astfel încât ecosistemul tău automatizat să fie construit pentru rate de conversie și Customer Lifetime Value cât mai mari.",
      },
      {
        q: "Ce flow-uri automate aduc cele mai bune rezultate în e-commerce?",
        a: "Pilonii de bază sunt seria de Welcome, pentru prima conversie, coșul abandonat, pentru recuperarea imediată a veniturilor, și secvențele Post-Purchase, pentru retenție. Construiesc și flow-uri avansate de Browse Abandonment și Winback și folosesc datele din platformă ca fiecare etapă din relația cu clientul să fie gândită pentru profit maxim.",
      },
      {
        q: "Prin ce diferă de flow-urile făcute pe cont propriu?",
        a: "Înlocuiesc șabloanele de bază din platformă cu o structură avansată, construită pe măsură. Flow-urile mele folosesc filtre avansate, conținut dinamic și teste A/B integrate, mult peste o configurare standard. Precizia tehnică face ca automatizările tale să fie stabile, fără erorile de logică obișnuite și complet optimizate ca să crească odată cu brandul tău.",
      },
      {
        q: "Pe ce platforme construiești și optimizezi flow-uri?",
        a: "Construiesc și optimizez flow-uri pe toate platformele importante, inclusiv Klaviyo, Mailchimp, theMarketer, Omnisend, AWeber, Beehiiv și HubSpot, și sunt specializată în folosirea celor mai avansate funcții ale lor pentru e-commerce.",
      },
      {
        q: "Scrii textele și faci designul emailurilor din flow-uri?",
        a: "Da, livrez o soluție automatizată completă. Scriu texte strategice, gândite să convertească, și integrez direct în flow-uri șabloane adaptate pentru mobil și aliniate cu brandul tău. Vocea și identitatea vizuală a brandului se leagă astfel firesc de momentele cheie din parcursul clientului.",
      },
      {
        q: "Cât durează lansarea unui set complet de flow-uri?",
        a: "Durata depinde de complexitatea flow-urilor, dar un set strategic de 3-5 flow-uri prioritare durează, de obicei, între 3 și 4 săptămâni. Este timp suficient pentru maparea precisă a comportamentului, partea creativă și testarea tehnică riguroasă, de la aprobarea strategiei până la lansarea completă, cu teste A/B active.",
      },
      {
        q: "Ce se întâmplă după lansarea flow-urilor?",
        a: "După lansare urmăresc performanța într-o perioadă inițială de stabilizare și îți predau documentația de performanță a flow-urilor. Apoi te poți ocupa intern de ajustări sau putem trece la o colaborare continuă, în care preiau complet testele A/B și actualizarea logicii comportamentale, ca să susțin creșterea pe termen lung.",
      },
    ],
    closing: {
      title: "Automatizările tale sunt făcute să vândă?",
      copy: "O configurare de bază este ca o găleată spartă. Construiesc sisteme de automatizare solide, care răspund 24/7 la comportamentele cu intenție mare de cumpărare. Hai să gândim o structură potrivită cu parcursul clienților tăi.",
    },
    related: ["flow-optimization", "sms-marketing", "strategy"],
  },

  /* ------------------------------------------------- flow-optimization -- */
  {
    slug: "flow-optimization",
    name: "Optimizare flow-uri",
    summary:
      "Refac secvențele active, de la timing și filtre logice la textele pentru clienții cu intenție mare de cumpărare, ca să crească Revenue Per Recipient și rata de conversie.",
    metaTitle: "Optimizare automatizări email",
    metaDescription:
      "Optimizez automatizările de email pe care le ai: timing, filtre și texte testate pe date reale, cu accent pe venitul per destinatar și conversie.",
    headline: "Optimizare avansată pentru automatizările de email",
    intro:
      "O automatizare de bază este doar punctul de plecare. Optimizarea strategică face diferența între brandurile care supraviețuiesc și cele care cresc. Analizez sistematic flow-urile existente și le refac acolo unde performanța se blochează, astfel încât să primești secvențe automate cu timing, filtre și texte îmbunătățite, testate pe date reale.",
    body: [
      "Fie că ți-am construit eu automatizările de la zero, fie că vrei să îmbunătățești ce ai deja, serviciul meu de optimizare acoperă distanța dintre „funcțional” și „performant”.",
      "Sunt specializată în rafinarea riguroasă a flow-urilor, pe bază de date, ca să maximizez Revenue Per Recipient, să cresc ratele de conversie și să accelerez Customer Lifetime Value.",
    ],
    ctaLabel: "Vreau flow-uri optimizate",
    faqs: [
      {
        q: "Ce înseamnă optimizarea flow-urilor de email?",
        a: "Este procesul riguros prin care refac secvențele automate existente ca să obțin performanță maximă de la ele. Include analiza în profunzime a comportamentului și testarea unor ipoteze strategice: ajustez timingul, filtrele logice și textele pentru clienții cu intenție mare de cumpărare, ca să cresc sistematic Revenue Per Recipient (RPR) și eficiența retenției.",
      },
      {
        q: "Cui i se potrivește optimizarea flow-urilor?",
        a: "Serviciul este gândit pentru branduri de e-commerce consacrate, care au depășit etapa secvențelor făcute o dată și uitate. Dacă ai automatizările de bază active, cum sunt Welcome și coșul abandonat, dar vezi că ratele de conversie și Revenue Per Recipient stagnează, optimizarea este cheia următorului nivel de profitabilitate și a creșterii Customer Lifetime Value.",
      },
      {
        q: "Prin ce diferă de configurarea automatizărilor?",
        a: "Configurarea înseamnă construcția infrastructurii: logica de bază și fundația tehnică, de la zero. Optimizarea pornește de la flow-uri deja active și se concentrează pe performanță. Este trecerea de la construcție la administrare performantă, în care folosesc date reale ca să rafinez declanșatoarele și conținutul secvențelor existente.",
      },
      {
        q: "Poți optimiza flow-uri pe orice platformă folosesc?",
        a: "Da. Aplic metode avansate de optimizare pe toate platformele importante de retenție, inclusiv Klaviyo, Mailchimp, theMarketer, Omnisend, AWeber, Beehiiv și HubSpot. Mă concentrez pe logica comportamentală și pe declanșatoarele strategice, indiferent de tehnologia pe care o folosești acum.",
      },
      {
        q: "La ce rezultate să mă aștept după optimizare?",
        a: "Rezultatele depind de lista ta, de ofertă și de cum merg flow-urile astăzi, așa că nu promit o cifră anume. Primești timing, filtre și segmentare comportamentală refăcute și testate pe date reale, iar indicatorii pe care lucrez să îi îmbunătățesc sunt rata de conversie și Revenue Per Recipient. Filtrarea mai precisă urmărește și să reducă trimiterile inutile și oboseala abonaților.",
      },
    ],
    closing: {
      title: "Nu lăsa veniturile să stagneze din cauza unor flow-uri învechite",
      copy: "Te ajut să treci de la „funcțional” la „performant” și îți refac flow-urile. Hai să îți analizăm infrastructura și să planificăm următoarea etapă de creștere.",
    },
    related: ["automation-setup", "audit", "reporting"],
  },

  /* ------------------------------------------------------ newsletters -- */
  {
    slug: "newsletters",
    name: "Newslettere",
    summary:
      "Motorul editorial: calendar, segmentare, texte, testare și verificare pentru 4-8 trimiteri cu impact mare pe lună.",
    metaTitle: "Newslettere și campanii de email",
    metaDescription:
      "Gestionez newsletterele și campaniile de email pentru magazine online: calendar, segmentare, texte, teste A/B și verificare înainte de trimitere.",
    headline: "Newslettere și campanii de email cu strategie",
    intro:
      "Automatizările lucrează 24/7, dar campaniile cu impact mare sunt pulsul veniturilor brandului tău și aduc, de obicei, 40-70% din veniturile totale din email. Mă ocup de tot ecosistemul editorial, de la segmentare și testare disciplinată până la execuția întregului calendar. Fiecare trimitere este planificată ca un punct de contact strategic, cu grijă să nu obosească lista, și este măsurată într-un raport lunar.",
    highlightsLabel: "Ce este inclus",
    highlights: [
      {
        title: "Calendar editorial strategic",
        copy: "Planificarea completă a 4-8 trimiteri cu impact mare pe lună, în funcție de teme sezoniere, oferte exclusive și segmente cu intenție mare de cumpărare.",
      },
      {
        title: "Execuția completă a campaniilor",
        copy: "Mă ocup de tot, inclusiv de texte strategice, de alegerea precisă a audienței și de reguli avansate de excludere.",
      },
      {
        title: "Teste A/B riguroase",
        copy: "Testare structurată pentru subiecte, introduceri, unghiuri de comunicare și momentul trimiterii, cu reguli stricte de oprire, ca datele să fie corecte.",
      },
      {
        title: "Ora de trimitere optimizată după comportament",
        copy: "Programare dinamică, sincronizată cu activitatea fiecărui abonat, pentru rate de deschidere cât mai mari.",
      },
      {
        title: "Verificare riguroasă înainte de trimitere",
        copy: "Verificări în mai multe puncte: linkuri, corectitudinea trackingului și afișarea în inbox pe diferite dispozitive.",
      },
      {
        title: "Raport lunar de performanță",
        copy: "La final de lună primești o sinteză a KPI-urilor, a comportamentului abonaților și a următorilor pași strategici pentru creștere.",
      },
    ],
    ctaLabel: "Cere o campanie de newsletter",
    faqs: [
      {
        q: "Ce sunt newsletterele?",
        a: "Într-un ecosistem profesionist de retenție, newsletterele (sau campaniile manuale) sunt pulsul veniturilor brandului tău. Flow-urile automate rulează 24/7 în fundal, iar newsletterele sunt trimiteri strategice, planificate, prin care ajungi la întreaga audiență cu lansări de produse, oferte sezoniere și povești de brand. Sunt cel mai puternic instrument pentru construirea autorității pe termen lung și aduc, de obicei, între 40 și 70% din veniturile totale din email ale unui brand.",
      },
      {
        q: "Cât de des ar trebui trimise newsletterele ca să nu obosească lista?",
        a: "Frecvența se stabilește în funcție de cât de activă este audiența și de obiectivele afacerii. În locul unei rețete universale, stabilesc un calendar de trimitere personalizat, care păstrează echilibrul între prezența constantă a brandului și sănătatea listei.",
      },
      {
        q: "Pot fi personalizate newsletterele pentru segmente diferite de clienți?",
        a: "Da. Campaniile nu pleacă la grămadă către toată baza de date. Sunt trimise pe baza unei segmentări avansate, după istoricul de cumpărare, comportamentul de navigare și nivelul de engagement. Astfel, fiecare abonat primește conținut relevant pentru interesele lui.",
      },
      {
        q: "Cine se ocupă de designul și textele campaniilor?",
        a: "Serviciul acoperă execuția completă a campaniei, inclusiv planificarea strategică și textele scrise profesionist. Fiecare element este construit ca să ducă la o acțiune concretă, de la clickuri la venituri directe.",
      },
      {
        q: "Cum este urmărită performanța fiecărei campanii?",
        a: "Fiecare campanie are tracking UTM standardizat, ca să îi măsor impactul direct asupra veniturilor și a ratelor de conversie. Indicatorii sunt analizați în timp real și adunați în rapoarte lunare, ca să rafinez strategia și să optimizez conținutul viitor.",
      },
      {
        q: "Se pot face teste A/B pe elementele unui newsletter?",
        a: "Testarea A/B este o parte de bază a campaniilor. Subiectele, structura emailului și butoanele de acțiune sunt testate riguros, ca să aflăm ce funcționează cel mai bine pentru audiența ta și să facem optimizări bazate pe date, care cresc ROI-ul total.",
      },
      {
        q: "Luna asta nu am nicio reducere. Ce o să trimiți?",
        a: "Un newsletter nu este doar un pliant digital cu oferte. Mă concentrez pe o strategie de conținut care construiește o relație cu abonații tăi. Pornim de la comportamentul lor și trimitem conținut educativ, dovezi de la alți clienți sau povești de brand. Așa se construiește încrederea, iar când ai o promoție, audiența ta este deja pregătită să cumpere.",
      },
    ],
    closing: {
      title: "De la simple noutăți la o sursă strategică de venituri",
      copy: "Constanța este baza retenției. O strategie de newsletter bine gândită face mai mult decât să îți țină brandul în mintea oamenilor: le dă abonaților un motiv să rămână aproape și între promoții. Treci de la mesaje trimise tuturor la campanii țintite, planificate în jurul audienței tale.",
    },
    related: ["sms-marketing", "pop-up-implementation", "reporting"],
  },

  /* --------------------------------------------- pop-up-implementation -- */
  {
    slug: "pop-up-implementation",
    name: "Configurare pop-up-uri",
    summary:
      "Captare bazată pe comportament, gândită să treacă de nivelul de bază de 3-8% spre 10-15% și conectată direct la flow-urile de onboarding.",
    metaTitle: "Pop-up pentru abonare la newsletter",
    metaDescription:
      "Pop-up-uri de abonare pentru magazine online: reguli de afișare, targetare, testare și date trimise corect în flow-ul tău de welcome.",
    headline: "Pop-up-uri de abonare cu conversie mare",
    intro:
      "Pe magazinele online consacrate, pop-up-urile și flyout-urile au, de obicei, o rată de conversie de ~3-8% de la afișare la completare, iar cele mai bune variante ajung la 10-15%+, în funcție de ofertă și de momentul afișării. Când sunt legate de flow-uri imediate de onboarding, abonații noi aduc adesea venituri semnificative din prima comandă în 60-90 de zile, ceea ce ajută creșterea listei și recuperarea investiției.",
    highlightsLabel: "Ce este inclus",
    highlights: [
      {
        title: "Afișare în funcție de comportament",
        copy: "Stabilesc momentul exact în care apare pop-up-ul, după cât a derulat vizitatorul, cât timp a stat pe pagină sau intenția de a pleca, ca să deranjeze cât mai puțin.",
      },
      {
        title: "Segmentare avansată a vizitatorilor",
        copy: "Afișez oferte diferite după sursa de trafic, tipul de dispozitiv (mobil sau desktop) ori după cum vizitatorul este nou sau revine.",
      },
      {
        title: "Teste A/B cu mai multe variante",
        copy: "Testez continuu titluri, tipuri de stimulente (reducere sau valoare adăugată) și variante vizuale, ca să atingem reperul de conversie de 10%+.",
      },
      {
        title: "Integrare directă cu flow-urile",
        copy: "Fiecare contact este sincronizat instant cu secvența automată de onboarding potrivită, ca să poată aduce venituri imediat.",
      },
      {
        title: "Conformitate și protejarea livrabilității",
        copy: "Setez limite riguroase de frecvență, ca vizitatorii să nu fie copleșiți, și protejez astfel atât experiența lor, cât și reputația brandului.",
      },
    ],
    body: [
      "Pop-up-urile sunt construite ca să se integreze direct cu platforma de email marketing, prin maparea corectă a datelor. Abonații ajung instant în listele potrivite și în segmentele cu intenție mare de cumpărare. Consimțământul este înregistrat corect din punct de vedere tehnic, cu opțiune de double opt-in, iar trackingul este standardizat pentru rapoarte de încredere, bazate pe date.",
    ],
    ctaLabel: "Hai să creștem lista",
    faqs: [
      {
        q: "Unde este găzduit și administrat pop-up-ul?",
        a: "Sistemul de captare este construit direct în platforma de email marketing sau prin aplicații externe specializate, în funcție de complexitatea necesară. Toată configurarea tehnică, de la design și reguli de afișare până la maparea datelor și integrare, face parte din serviciu, ca să primești o soluție la cheie.",
      },
      {
        q: "Ce recomanzi: single opt-in sau double opt-in?",
        a: "Depinde de obiectivul principal al brandului. Double opt-in este recomandat pentru o listă cât mai sănătoasă și o livrabilitate ridicată, pentru că verifică fiecare adresă de email. Single opt-in este folosit pentru o creștere mai rapidă a listei și conversii fără pași în plus. Configurez varianta care se potrivește cel mai bine cu strategia ta actuală de creștere.",
      },
      {
        q: "Pot afișa oferte diferite pentru tipuri diferite de vizitatori?",
        a: "Da. Sistemul poate afișa stimulente diferite în funcție de sursa vizitatorului: o anumită campanie din social media, o căutare pe Google sau un link direct. Acest nivel de personalizare crește semnificativ rata de completare.",
      },
      {
        q: "Ce tipuri de pop-up-uri pot fi implementate?",
        a: "Din punct de vedere tehnic, orice format, în funcție de ofertă și de obiectivul brandului: de la formulare clasice de abonare până la elemente interactive, cum sunt roata norocului sau quiz-urile în mai mulți pași. Mă ocup de toată configurarea, de la alegerea celui mai eficient format până la partea tehnică, astfel încât totul să fie aliniat cu strategia generală.",
      },
      {
        q: "Nu o să îmi enerveze pop-up-urile clienții?",
        a: "Doar dacă sunt făcute prost. Scopul nu este să întrerupi experiența de cumpărare, ci să o îmbunătățești cu o ofertă relevantă, la momentul potrivit. Cu reguli avansate de afișare și limite de frecvență, pop-up-ul apare doar când vizitatorul arată intenție mare de cumpărare sau e pe cale să plece și transformă o posibilă ieșire într-o relație de durată cu un abonat.",
      },
      {
        q: "Cum se măsoară rata de conversie a unui pop-up?",
        a: "Prin procentul de vizitatori care văd pop-up-ul și completează formularul (view-to-submit). O rată standard este în jur de 3-8%, iar scopul unei implementări performante este să ajungă la repere de 10-15% sau mai mult, prin optimizarea stimulentului, a momentului și a ierarhiei vizuale.",
      },
    ],
    closing: {
      title: "Vrei să transformi traficul în venituri?",
      copy: "Nu lăsa potențialii clienți să plece fără urmă. Treci de la formulare de bază la un sistem de captare performant, care îți construiește lista 24/7. Hai să punem în funcțiune infrastructura de care magazinul tău are nevoie.",
    },
    related: ["newsletters", "automation-setup", "account-setup"],
  },

  /* ----------------------------------------------------- sms-marketing -- */
  {
    slug: "sms-marketing",
    name: "SMS marketing",
    summary:
      "Un canal SMS conform cu regulile și care aduce venituri, coordonat cu emailul, adesea cu ~10-20% din veniturile totale din lifecycle.",
    metaTitle: "SMS marketing pentru magazine online",
    metaDescription:
      "SMS marketing pentru magazine online: consimțământ, flow-uri pe cuvinte cheie, automatizări, campanii și atribuire, alături de email.",
    headline: "SMS marketing care aduce venituri",
    intro:
      "SMS-ul ajunge la clienți cu o viteză de neegalat: mesajele sunt văzute, de obicei, în câteva minute, cu rate de citire mult peste cele ale emailului. În ecosistemele mature, SMS-ul contribuie adesea cu ~10-20% din veniturile totale din lifecycle. Primești o configurare SMS conformă cu regulile, care lucrează alături de campaniile tale de retenție prin email.",
    highlightsLabel: "Ce îți ofer",
    highlights: [
      {
        title: "Conformitate și consimțământ",
        copy: "Formulări adaptate regiunii, flow-uri pe cuvinte cheie (JOIN/STOP/HELP), ore de liniște, evidența abonărilor, double opt-in acolo unde este obligatoriu.",
      },
      {
        title: "Strategie și calendar",
        copy: "Rolul canalului, ritmul trimiterilor, ierarhia ofertelor și coordonarea cu emailul, ca mesajele să nu se suprapună.",
      },
      {
        title: "Creșterea listei",
        copy: "Captare prin pop-up-uri și checkout, campanii cu cuvinte cheie și linkuri scurte pentru abonări din afara site-ului.",
      },
      {
        title: "Configurare și integrare",
        copy: "Număr scurt, TFN sau expeditor alfanumeric, reputația expeditorului, tracking și maparea corectă a datelor către liste și segmente.",
      },
      {
        title: "Automatizări",
        copy: "Welcome, coș abandonat, Browse, expediere și livrare, revenire în stoc, Post-Purchase și Winback, inclusiv logica de declanșare și limitele de siguranță.",
      },
      {
        title: "Campanii",
        copy: "Lansări de produse, promoții limitate în timp, reveniri în stoc, cu segmentare pentru clienți VIP, clienți cu risc de pierdere și clienți cu intenție mare de cumpărare.",
      },
      {
        title: "Testare și optimizare",
        copy: "Teste A/B/N pentru text, momentul trimiterii, remindere și formatul linkului (link scurt sau deep link).",
      },
      {
        title: "Livrabilitate și măsuri de siguranță",
        copy: "Verificarea filtrelor operatorilor, limite de frecvență, trimitere treptată pentru volume mari și măsuri de siguranță în perioadele de vârf.",
      },
      {
        title: "Măsurare și raportare",
        copy: "Rata de livrare, rata de click, venitul per mesaj, rata de dezabonare și de reclamații, plus atribuirea între canale.",
      },
    ],
    body: [
      "Canalul SMS este conectat complet la platforma ta de email marketing: abonații ajung în listele și segmentele corecte, consimțământul este înregistrat exact, iar trackingul și parametrii UTM sunt standardizați pentru rapoarte de încredere pe toate canalele.",
    ],
    ctaLabel: "Hai să vorbim despre SMS",
    faqs: [
      {
        q: "Ce fac dacă platforma mea nu oferă SMS în regiunea mea?",
        a: "Unele platforme nu oferă SMS nativ peste tot în lume. Soluția este o punte între platforma de email și un serviciu extern specializat de SMS, prin API sau webhooks. Mesajele pot fi declanșate astfel în timp real, în funcție de comportamentul utilizatorului, iar procesul rămâne complet automatizat.",
      },
      {
        q: "Ce costuri are SMS marketingul?",
        a: "Spre deosebire de email, la SMS plătești pe măsură ce folosești, cu un cost pentru fiecare mesaj trimis. Strategia se concentrează pe texte care se încadrează în limita standard de caractere și pe segmentele cu conversie mare, ca să păstreze costul fiecărei campanii proporțional cu ce aduce.",
      },
      {
        q: "Cum sunt gestionate consimțământul și conformitatea (GDPR)?",
        a: "Consimțământul este înregistrat exact în momentul abonării, separat de cel pentru email. Fiecare mesaj include o metodă clară și automată de dezabonare, care protejează brandul și păstrează o listă de abonați sănătoasă și conformă.",
      },
      {
        q: "Cum se respectă GDPR pentru SMS în Uniunea Europeană?",
        a: "Conformitatea în UE se asigură prin consimțământ explicit, de tip opt-in, cerut în momentul captării și separat de abonarea la email. Sistemul înregistrează ora exactă și sursa consimțământului, iar fiecare mesaj include obligatoriu un link sau un cuvânt cheie de dezabonare, ușor de folosit. Această rigoare tehnică protejează brandul de riscuri legale și păstrează o listă de calitate, cu abonați activi.",
      },
      {
        q: "Cum se măsoară succesul acestui canal?",
        a: "Performanța este urmărită prin atribuire directă și prin creșterea incrementală a veniturilor. SMS-ul adaugă, de obicei, 3-8% recuperări incrementale în flow-urile automate, iar succesul este definit de impactul direct asupra rezultatului final al afacerii.",
      },
      {
        q: "Pot vedea exact ce venituri aduce o campanie SMS?",
        a: "Da. Prin tracking UTM standardizat și coduri de reducere dedicate, fiecare click și fiecare cumpărare sunt atribuite SMS-ului care le-a generat. Raportarea arată clar creșterea incrementală, adică exact ce venituri a adus canalul SMS pe care emailul singur nu le-ar fi obținut.",
      },
    ],
    closing: {
      title: "Folosești tot potențialul canalului mobil?",
      copy: "Nu rata 10-20% din veniturile potențiale. Treci de la email ca unic canal la un ecosistem multicanal, care ajunge la clienți acolo unde sunt cel mai activi. Hai să analizăm infrastructura actuală și să punem în funcțiune o strategie SMS cu randament mare.",
    },
    related: ["automation-setup", "newsletters", "reporting"],
  },

  /* --------------------------------------------------------- reporting -- */
  {
    slug: "reporting",
    name: "Raportare",
    summary:
      "Rapoarte pe baza cărora poți lua decizii despre venituri, creștere și sănătatea contului. Fiecare ciclu se încheie cu un plan clar pe 90 de zile.",
    metaTitle: "Raportare email și SMS marketing",
    metaDescription:
      "Rapoarte de email și SMS marketing: venituri din flow-uri și campanii, creșterea listei, livrabilitate și un plan pe 90 de zile la fiecare ciclu.",
    headline: "Rapoarte de email și SMS pe baza cărora poți decide",
    intro:
      "Raportarea nu înseamnă doar să privești în urmă, ci este planul pentru profitul viitor. Fiecare ciclu de raportare se încheie cu un plan clar pe 90 de zile, gândit să consolideze rezultatele și să susțină creșterea pe termen lung. Urmăresc sănătatea tehnică a contului alături de KPI-urile de venituri, astfel încât infrastructura să rămână pregătită de creștere fără să compromită livrabilitatea sau calitatea listei.",
    deliverablesLabel: "Ce găsești în raport",
    deliverables: [
      "Performanța automatizărilor: ponderea fiecărui flow în venituri, conversie și CTR, evoluția față de perioada anterioară, blocaje și corecturi prioritare.",
      "Performanța campaniilor: contribuția la venituri, ratele de deschidere și de click, venitul per destinatar, detalii pe segmente și rezultatele testelor A/B/N.",
      "Baza de date și creșterea ei: pâlnia de captare (de la afișare la completare), creșterea netă a listei, nivelurile de engagement, motivele pierderilor și observații despre calitatea datelor.",
      "Sănătatea contului și livrabilitatea: starea autentificării, semnale de reputație, indicatori de inbox, reclamații și bounce, igiena listelor de excludere și semnale de risc.",
      "Concluzii și recomandări strategice: priorități pe 90 de zile (ce construim, ce optimizăm, la ce renunțăm), reguli de măsurare și un plan de acțiune clar pentru consolidarea rezultatelor.",
    ],
    ctaLabel: "Hai să vorbim despre raportare",
    faqs: [
      {
        q: "Ce face un raport util pentru decizii?",
        a: "Spre deosebire de exporturile automate obișnuite, un raport bun pentru decizii transformă datele brute în acțiuni strategice concrete. Lasă deoparte cifrele care doar arată bine și se concentrează pe KPI-uri legate direct de venituri și de sănătatea listei, ca să fie clar unde să investești pentru cel mai mare randament.",
      },
      {
        q: "Cum te asiguri că datele despre venituri sunt corecte?",
        a: "Prin monitorizarea continuă a livrabilității și a sănătății tehnice a contului. Verific infrastructura contului și regulile de tracking (cum sunt GA4 și standardizarea UTM), astfel încât rapoartele să ofere o imagine reprezentativă și de încredere a performanței reale a canalului.",
      },
      {
        q: "Raportul include informații despre comportamentul clienților?",
        a: "Da. Informațiile sunt legate de Customer Lifetime Value (CLV), de indicatorii de retenție și de sănătatea listei. Înțelegi astfel mai bine cum interacționează segmentele diferite cu brandul tău, dincolo de simplul engagement, prin date care țin de valoarea reală.",
      },
    ],
    closing: {
      title: "De la date brute la decizii strategice",
      copy: "Nu mai ghici. Crește cu un sistem de raportare construit pentru claritate. Un raport bun face mai mult decât să urmărească cifre: identifică pârghiile tehnice și strategice de care ai nevoie ca să îți crești veniturile. Treci de la indicatori fragmentați la un plan unitar pe 90 de zile, care arată ce să construiești, ce să optimizezi și la ce să renunți.",
    },
    related: ["audit", "flow-optimization", "strategy"],
  },
];
