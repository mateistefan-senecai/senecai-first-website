# Activity tracking (Plausible, live once released)

The code is `assets/analytics.v1.js`, loaded by every public page. It counts `www.senecai.eu` only, so
nothing is sent until it is released to production, together with the privacy policy text below.

Not deployed: `tools/` is in `.vercelignore`. Facts checked on the providers' own pages on 26 December 2026.

## Recommendation: Plausible, Starter plan

| | Vercel Web Analytics, current Hobby plan | Vercel Pro | Plausible Starter |
|---|---|---|---|
| Price | Free | $20 per developer seat a month, plus $0.03 per 1,000 events | $9 a month for 10,000 page views and events; 30-day free trial |
| Custom events (forms, clicks, checkers) | No | Yes | Yes |
| History | 1 month | 12 months | No limit while subscribed |
| Cookies | None | None | None, and nothing stored on the device |
| Provider and data location | US company | US company | Estonian company, data stays in the EU |
| AI assistants as a source | Referrer list only | Referrer list only | Built-in AI traffic view |

Sources: [Vercel analytics pricing](https://vercel.com/docs/analytics/limits-and-pricing),
[Vercel Hobby](https://vercel.com/docs/plans/hobby), [Plausible pricing](https://plausible.io/#pricing),
[Plausible data policy](https://plausible.io/data-policy), [Plausible EU hosting](https://plausible.io/eu-hosted-web-analytics).

## Events to track

Page views, referrers and country are automatic. Each event sends its name and the page address,
nothing else: no names, emails, companies, form text or checker answers.

| Event name | When it fires |
|---|---|
| `Quote sent` | The server confirms the quote form was sent (`/get-a-quote` only) |
| `Contact sent` | The server confirms the contact form was sent |
| `Intro call click` | Click on any Calendly link |
| `Checker started` | First answer given in a checker |
| `Checker completed` | Last question answered |
| `Report downloaded` | Click on the Global AI Policy Report PDF |
| `Webinar click` | Click on the LegalUp registration link (added with A2) |

- The page address shows which checker or language an event came from.
- Not tracked: the unlisted questionnaires (`/discovery`, `/scoping-*`), which go to named prospects,
  and preview deployments.
- `Checker started` and `Checker completed` count once per page view.
- In Plausible, add each event name above as a goal (Site settings > Goals > Custom event), or it will
  not show in the dashboard.
- The page address keeps only campaign tags (`utm_*`, `ref`, `source`), and the referrer only its domain.
- Plausible's automatic form and outbound-link tracking stays off, so only this list is recorded.

## Visits from AI assistants

In Plausible, open Sources and filter by source for `chatgpt.com`, `perplexity.ai`,
`gemini.google.com`, `copilot.microsoft.com` and `claude.ai`; save the filter as a segment called
"AI assistants". Once a month note visitors, top landing pages and events for that segment. Many AI
visits arrive without a referrer, so treat the figure as a minimum.

## Privacy policy: changes approved by Matei on 26 December 2026

Now in `privacy-policy.html` and its Romanian build. Release it together with the switch-on, and set
"Last updated" to the release date (English page and `tools/i18n/ro_pages.py`).

### English

**2. Categories of personal data**, add:

> **Website usage data:** the page visited, how far you scroll and how long you spend on the page, the referring website, approximate location (country, region, city), browser, operating system and device type, and actions such as sending a form, starting or completing a compliance checker, downloading our report or clicking a booking link. We do not record what you type or your checker answers in our statistics.
>
> **Technical data:** your IP address and the request details your browser sends, processed by our hosting provider to deliver and protect the website.

**3. Purposes and legal bases**, add:

> **Measuring website use:** To understand which pages are useful and how visitors find us, based on our legitimate interest in improving the website (Art. 6(1)(f) GDPR). You can object at any time by writing to us.
>
> **Hosting and security:** To deliver the website, process form submissions and protect it against abuse, based on our legitimate interest in running a secure website (Art. 6(1)(f) GDPR).

**4. Data recipients and international transfers**, add to the list:

> **Vercel Inc. (USA):** For hosting the website and processing form submissions.
>
> **Plausible Insights OÜ (Estonia):** For website statistics. This data is processed and stored in the European Union.

and replace "These providers may process data outside…" with:

> Google, Calendly and Vercel may process data outside the European Economic Area (EEA). In such cases, transfers rely on appropriate safeguards, such as Standard Contractual Clauses (SCCs) or the EU-U.S. Data Privacy Framework.

**5. Data retention**, add:

> Website statistics are kept for as long as we use the statistics service. They contain no names, email addresses or stored IP addresses. The identifier used to count daily visitors is based on a key that is deleted every 24 hours, so visits cannot be linked from one day to the next.

**7. Cookies and security**, replace the Cookies item with:

> **Cookies and similar technologies:** This website does not use cookies. Our statistics service, Plausible, stores nothing on your device. If you start a questionnaire, your progress is saved in your own browser so that you can continue later.

### Română

**2. Categorii de date cu caracter personal**, de adăugat:

> **Date privind utilizarea website-ului:** pagina vizitată, cât de mult derulați și cât timp petreceți pe pagină, website-ul de proveniență, locația aproximativă (țară, regiune, oraș), browserul, sistemul de operare și tipul dispozitivului, precum și acțiuni precum trimiterea unui formular, începerea sau finalizarea unui verificator de conformitate, descărcarea raportului nostru ori accesarea unui link de programare. Statisticile noastre nu includ textul pe care îl introduceți și nici răspunsurile din verificatoare.
>
> **Date tehnice:** adresa IP și detaliile solicitării transmise de browser, prelucrate de furnizorul nostru de găzduire pentru a afișa și a proteja website-ul.

**3. Scopuri și temeiuri juridice**, de adăugat:

> **Măsurarea utilizării website-ului:** Pentru a înțelege ce pagini sunt utile și cum ajung vizitatorii la noi, în temeiul interesului nostru legitim de a îmbunătăți website-ul (art. 6 alin. (1) lit. (f) GDPR). Vă puteți opune oricând, scriindu-ne.
>
> **Găzduire și securitate:** Pentru a afișa website-ul, a prelucra formularele trimise și a preveni abuzurile, în temeiul interesului nostru legitim de a administra un website sigur (art. 6 alin. (1) lit. (f) GDPR).

**4. Destinatarii datelor și transferuri internaționale**, de adăugat în listă:

> **Vercel Inc. (SUA):** Pentru găzduirea website-ului și prelucrarea formularelor trimise.
>
> **Plausible Insights OÜ (Estonia):** Pentru statisticile website-ului. Aceste date sunt prelucrate și stocate în Uniunea Europeană.

iar „Acești furnizori pot prelucra date în afara…” se înlocuiește cu:

> Google, Calendly și Vercel pot prelucra date în afara Spațiului Economic European (SEE). În astfel de cazuri, transferurile se bazează pe garanții adecvate, precum clauzele contractuale standard (SCC) sau Cadrul UE-SUA privind protecția datelor (EU-U.S. Data Privacy Framework).

**5. Păstrarea datelor**, de adăugat:

> Statisticile website-ului se păstrează cât timp folosim serviciul de statistică. Ele nu conțin nume, adrese de e-mail sau adrese IP stocate. Identificatorul folosit pentru numărarea vizitatorilor zilnici se bazează pe o cheie care se șterge la fiecare 24 de ore, astfel încât vizitele nu pot fi corelate de la o zi la alta.

**7. Cookie-uri și securitate**, punctul despre cookie-uri se înlocuiește cu:

> **Cookie-uri și tehnologii similare:** Acest website nu folosește cookie-uri. Serviciul nostru de statistică, Plausible, nu stochează nimic pe dispozitivul dumneavoastră. Dacă începeți un chestionar, progresul se salvează în propriul browser, pentru a putea continua mai târziu.
