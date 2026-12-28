/**
 * The journal articles written in Romanian, newest first. The English ones
 * live in the CMS.
 *
 * An entry is all a new article needs: the page, the journal list, the build
 * and the sitemap read this file. When it has an English version, pair the two
 * addresses in routeMap.js as well. Plain Node scripts import this file.
 *
 * metaTitle: at most 45 characters. metaDescription: at most 155; it is also
 * the summary shown in the journal list.
 * related: slugs of the services listed under the article, in order.
 * body: blocks of { h2 }, { h3 }, { p } or { ul: [...] }.
 */
export const roArticles = [
  {
    slug: "ghid-email-marketing-klaviyo",
    title: "Ghid complet de email marketing: cum crești vânzările prin automatizare",
    metaTitle: "Email marketing: ghid pentru magazine online",
    metaDescription:
      "Ce este email marketingul și cum crești vânzările magazinului tău online: automatizări esențiale, segmentare, teste A/B și igiena listei.",
    date: "2026-12-28",
    tags: ["klaviyo", "email marketing", "automatizare"],
    related: ["automation-setup", "strategy", "newsletters"],
    body: [
      {
        p: "Email marketingul este canalul prin care trimiți mesaje comerciale, pe email, unor oameni care au ales să primească vești de la tine. Pentru un magazin online înseamnă newslettere și emailuri automate, trimise în funcție de ce face fiecare client: se abonează, abandonează coșul sau plasează o comandă. Scopul este să transformi vizitatorii în clienți și clienții în cumpărători care revin.",
      },
      {
        p: "Dacă ai un magazin online în România, știi deja că traficul este doar prima jumătate a drumului. Partea grea este să transformi vizitatorii ocazionali în clienți fideli și să crești valoarea pe care ți-o aduce fiecare client în timp (Customer Lifetime Value). Rețelele sociale și reclamele plătite atrag atenția, iar emailul îți permite să duci relația mai departe.",
      },
      {
        p: "Totuși, un newsletter generic trimis către toată baza de date nu mai funcționează. Oamenii se așteaptă la mesaje relevante, personalizate, primite la momentul potrivit. Aici intervine o platformă de email dedicată pentru e-commerce (cum sunt Klaviyo, Omnisend, theMarketer sau HubSpot), care face din automatizare o sursă reală de venituri.",
      },

      { h2: "De ce contează o platformă dedicată pentru e-commerce" },
      {
        p: "Spre deosebire de instrumentele generice de email, platformele construite special pentru magazine online se integrează nativ și în profunzime cu platformele de vânzare, precum Shopify, WooCommerce, Magento sau BigCommerce, și adună foarte multe date despre comportamentul utilizatorilor.",
      },
      {
        p: "O platformă bună nu doar păstrează adrese de email. Urmărește ce face fiecare utilizator pe site: ce produse vede, ce adaugă în coș, ce cumpără, cât valorează comanda, cât de des cumpără și cum a reacționat la emailurile anterioare. Pe baza acestor date poți construi campanii foarte bine personalizate și flow-uri automate.",
      },

      { h2: "Automatizările esențiale pentru orice magazin online" },
      {
        p: "Marele avantaj al automatizării este că trimiți mesaje relevante fără să intervii manual de fiecare dată. Odată configurată, o automatizare rulează 24/7 și generează vânzări în fundal. Iată cele mai importante flow-uri pe care ar trebui să le aibă orice magazin online:",
      },

      { h3: "1. Seria de bun venit (Welcome)" },
      {
        p: "Când un vizitator se abonează la newsletter, adesea în schimbul unui cod de reducere sau al unui ghid gratuit, atenția lui pentru brandul tău este la cel mai înalt nivel. Seria de bun venit este prima impresie pe care i-o lași.",
      },
      {
        ul: [
          "Emailul 1: trimiți imediat ce ai promis (de exemplu, codul de reducere) și prezinți pe scurt valorile brandului.",
          "Emailul 2: spui povestea brandului și pui în evidență cele mai vândute produse.",
          "Emailul 3: aduci dovezi, adică recenzii de la clienți și motive pentru care abonatul poate avea încredere în produsele tale.",
        ],
      },

      { h3: "2. Coșul abandonat" },
      {
        p: "Mulți cumpărători adaugă produse în coș și pleacă de pe site fără să finalizeze comanda. Un flow de coș abandonat bine structurat poate recupera o parte dintre aceste vânzări pierdute.",
      },
      {
        p: "Cele mai bune flow-uri afișează dinamic exact produsele rămase în coș și au ramuri diferite în funcție de valoarea coșului. De exemplu, pentru un coș cu valoare mai mare poți oferi un stimulent mai atractiv, ca să fie finalizată comanda.",
      },

      { h3: "3. Produsele vizualizate (Browse Abandonment)" },
      {
        p: "Ce se întâmplă cu cei care intră pe pagina unui produs, dar nu adaugă nimic în coș? Dacă sunt deja abonați, îi poți identifica și le poți trimite un email prietenos, care le amintește de produsul văzut și le recomandă, eventual, produse similare.",
      },

      { h3: "4. Emailurile de după comandă și cross-sell" },
      {
        p: "Relația cu un client nu se încheie când plasează o comandă. De fapt, abia atunci începe. Automatizările de după cumpărare confirmă comanda, explică modul de folosire a produsului și recomandă, mai târziu, produse complementare.",
      },
      {
        ul: [
          "Mulțumire și ghid de utilizare: un email trimis la scurt timp după comandă, care risipește îndoielile de după cumpărare.",
          "Upsell și cross-sell: un email trimis la 14-30 de zile după comandă, cu produse care se potrivesc cu cel cumpărat.",
          "Cererea de recenzie: încurajezi clientul să lase o recenzie, în schimbul unor puncte de loialitate.",
        ],
      },

      { h2: "Segmentare avansată: mesajul potrivit pentru omul potrivit" },
      {
        p: "Una dintre cele mai mari greșeli în email marketing este să trimiți același mesaj întregii liste. Cele mai bune platforme excelează la segmentarea dinamică: în loc de liste statice, construiești segmente care se actualizează automat, în timp real, după criteriile pe care le stabilești tu.",
      },
      { p: "Iată câteva exemple de segmente profitabile:" },
      {
        ul: [
          "Clienți VIP: au plasat mai mult de 3 comenzi sau au cheltuit peste o anumită sumă. Merită acces în avans la colecțiile noi sau reduceri exclusive.",
          "Clienți cu risc de pierdere: au cumpărat în trecut, dar nu au mai interacționat cu site-ul sau cu emailurile tale în ultimele 90-180 de zile. Un flow de reactivare (Winback) îi poate aduce înapoi.",
          "Vânători de reduceri: abonați care cumpără doar când au un cod de reducere.",
          "Abonați activi: au deschis un email în ultimele 30 de zile. Campaniile trimise regulat către acest segment te ajută să păstrezi o livrabilitate bună.",
        ],
      },

      { h2: "Cum îți optimizezi campaniile pentru conversii" },
      {
        p: "Majoritatea platformelor moderne de email îți oferă instrumente avansate de analiză și testare. Ca să obții rezultate cât mai bune din strategia ta de email marketing, ține cont de aceste practici:",
      },
      {
        ul: [
          "Fă teste A/B: nu ghici ce funcționează, testează. Poți compara ușor subiecte, nume de expeditor, ore de trimitere sau designul șabloanelor.",
          "Folosește un design simplu, adaptat pentru mobil: verifică dacă emailul arată bine pe ecranul telefonului, dacă butoanele de acțiune (CTA) sunt mari și ușor de apăsat și dacă textul se citește fără efort.",
          "Ai grijă de igiena listei: calitatea listei contează mult mai mult decât mărimea ei. Curăță regulat baza de date de adresele inactive sau care returnează erori, ca emailurile tale să nu ajungă în spam.",
        ],
      },

      { h2: "Concluzie" },
      {
        p: "O strategie de email marketing eficientă este o investiție pe termen lung în creșterea afacerii tale. Când combini segmentarea precisă cu automatizarea inteligentă, le oferi clienților experiențe personalizate, crești ratele de conversie și construiești o loialitate de durată.",
      },
      {
        p: "Dacă nu folosești încă tot potențialul platformei tale de email, acum este momentul potrivit să construiești primele flow-uri automate și să îți transformi lista de abonați într-o sursă de venit constantă și predictibilă.",
      },
    ],
  },
];

export const roArticlePath = (article) => `/ro/jurnal/${article.slug}`;
