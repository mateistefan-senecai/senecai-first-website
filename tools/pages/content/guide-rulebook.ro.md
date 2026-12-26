title: AI Act, GDPR, NIS2, DORA și CRA: cum se leagă | SenecAI Compliance
description: Un singur sistem AI poate intra sub cinci legi europene. Când se aplică AI Act, GDPR, NIS2, DORA și CRA, ce termene se suprapun și cum faceți un singur program.
h1: Cum se leagă AI Act de GDPR, NIS2, DORA și CRA
card: Când se aplică cinci legi europene aceluiași sistem AI, cum se suprapun termenele de raportare și cum organizați un singur program.
lead: AI Act nu înlocuiește celelalte legi europene. Un sistem AI poate intra sub AI Act prin ceea ce face, sub GDPR prin datele pe care le folosește, sub NIS2 sau DORA prin cel care îl operează și sub Cyber Resilience Act (CRA) prin modul în care este vândut. Stabiliți mai întâi ce legi se aplică, apoi construiți o singură dată controalele comune.
published: 2026-12-26
updated: 2026-12-26
service: gdpr-service
checker: eu-compliance-checker
related: roles, finance
closing: SenecAI Compliance identifică legile digitale europene aplicabile sistemelor dumneavoastră AI și ajută la implementarea unui program unitar de conformitate.
---
## Ce lege se aplică și când? {#decision-table}

| Lege | Întrebarea pe care o pune | Se aplică dacă | Stadiu |
|---|---|---|---|
| AI Act, Regulamentul (UE) 2024/1689 | Ce face sistemul și ce rol aveți? | Furnizați sau folosiți un sistem AI în UE ori rezultatele lui sunt folosite aici | Etapizat; regulile pentru risc ridicat din 2 decembrie 2027 (anexa III) și 2 august 2028 (anexa I) |
| GDPR, Regulamentul (UE) 2016/679 | Ale cui date sunt prelucrate? | Se prelucrează date cu caracter personal în orice etapă: antrenare, date de intrare, rezultate sau jurnale | Se aplică din 2018 |
| NIS2, Directiva (UE) 2022/2555 | Cât de important este serviciul organizației? | Activați într-un sector enumerat și îndepliniți criteriile de mărime sau alte criterii din legea națională | Prin legea națională; în România, OUG nr. 155/2024, modificată prin Legea nr. 124/2025 |
| DORA, Regulamentul (UE) 2022/2554 | Sunteți entitate financiară? | Sunteți o entitate financiară enumerată sau un furnizor TIC critic pentru acestea | Se aplică din 17 ianuarie 2025 |
| CRA, Regulamentul (UE) 2024/2847 | Vindeți un produs digital? | Introduceți pe piața UE software sau hardware cu elemente digitale | Raportarea din 11 septembrie 2026, majoritatea regulilor din 11 decembrie 2027 |

Legile privesc aspecte diferite, deci se aplică în paralel. Respectarea uneia nu dovedește respectarea alteia.

## Cum se leagă AI Act de GDPR? {#gdpr}

AI Act prevede expres că nu aduce atingere GDPR (articolul 2 alin. (7)). În practică, contează trei puncte de contact.

- **Două seturi de roluri.** „Furnizor” și „implementator” nu înseamnă același lucru cu „operator” și „persoană împuternicită de operator”. Compania care folosește un sistem este adesea și implementator, și operator. Stabiliți fiecare rol separat. Vedeți [furnizor sau implementator conform AI Act](@roles).
- **Două evaluări ale impactului.** Implementatorii sistemelor cu risc ridicat folosesc informațiile de la furnizor pentru evaluarea impactului asupra protecției datelor (articolul 26 alin. (9)). Când este necesară și evaluarea impactului asupra drepturilor fundamentale, aceasta poate face trimitere la prima (articolul 27 alin. (4)).
- **Încadrarea ca risc ridicat nu este un temei juridic.** Respectarea AI Act nu face prelucrarea legală. Aveți în continuare nevoie de un temei din articolul 6 GDPR și, pentru categoriile speciale de date, de o condiție din articolul 9.

Comisia și Comitetul european pentru protecția datelor au anunțat orientări comune pe această temă. Nu fuseseră publicate la data ultimei verificări a acestui ghid și sunt așteptate la începutul anului 2027.

## Cum influențează NIS2 și DORA sistemele AI? {#nis2-dora}

Niciuna nu reglementează AI în sine. Ele reglementează securitatea organizației care îl folosește.

**NIS2** cere organizațiilor vizate să gestioneze riscurile de securitate cibernetică, inclusiv în lanțul de aprovizionare, și să raporteze incidentele semnificative. Un vânzător de AI este un furnizor ca oricare altul: evaluați-l, prevedeți clauze de securitate în contract și includeți instrumentul în planul de răspuns la incidente. În România, organizațiile vizate se înregistrează și la Directoratul Național de Securitate Cibernetică (DNSC).

**DORA** face același lucru pentru entitățile financiare, mai detaliat. Instrumentele AI fac parte din cadrul de gestionare a riscurilor TIC, iar contractele cu furnizorii TIC au nevoie de clauze specifice. Pentru entitățile financiare, DORA se aplică în locul regulilor corespunzătoare din NIS2 privind gestionarea riscurilor și raportarea incidentelor. Ghidul despre [AI în servicii financiare](@finance) tratează sectorul.

## Când contează Cyber Resilience Act? {#cra}

Când produceți sau vindeți produse cu elemente digitale, cum ar fi software instalabil, o aplicație sau un dispozitiv conectat. Un serviciu exclusiv online este, în general, în afara regulamentului, cu excepția cazului în care este o componentă de prelucrare la distanță fără de care produsul nu funcționează.

Un produs poate intra atât sub CRA, cât și sub AI Act. Pentru sistemele AI cu risc ridicat care sunt și produse cu elemente digitale, îndeplinirea cerințelor esențiale de securitate din CRA poate conta pentru cerința de securitate cibernetică din articolul 15 al AI Act (articolul 12 din CRA).

## Ce termene de raportare pot curge simultan? {#deadlines}

Un singur eveniment poate declanșa mai multe termene.

| Lege | Primul termen | Pașii următori |
|---|---|---|
| GDPR, articolul 33 | 72 de ore de la data la care ați aflat de încălcarea securității datelor, dacă un risc pentru persoane nu este improbabil | Informarea persoanelor vizate fără întârzieri nejustificate, dacă riscul este ridicat (articolul 34) |
| NIS2, articolul 23 | Avertizare timpurie în 24 de ore de la data la care ați aflat de un incident semnificativ | Notificare în 72 de ore, raport final într-o lună |
| DORA | 4 ore de la clasificarea incidentului ca major și cel mult 24 de ore de la data la care ați aflat de el | Raport intermediar în 72 de ore, raport final într-o lună |
| CRA, articolul 14 | Avertizare timpurie în 24 de ore pentru o vulnerabilitate exploatată activ sau un incident grav | Notificare în 72 de ore, apoi raport final |
| AI Act, articolul 73 (furnizorii de sisteme cu risc ridicat) | 15 zile pentru un incident grav; 10 zile în caz de deces; 2 zile pentru o încălcare pe scară largă sau o perturbare gravă a infrastructurii critice | Investigație și măsuri corective |

O reformă propusă a GDPR, parte din pachetul european „omnibus digital”, ar prelungi termenul de 72 de ore. Nu fusese adoptată la data ultimei verificări a acestui ghid, deci termenul de 72 de ore rămâne valabil.

## Exemplu: planificarea turelor într-o firmă de curierat {#example}

::: Exemplu ilustrativ. Compania este fictivă.

O firmă de curierat cu 300 de angajați cumpără un instrument cloud care alocă turele în funcție de performanța anterioară a fiecărui șofer.

| Lege | Ce înseamnă aici |
|---|---|
| AI Act | Firma este implementator. Alocarea sarcinilor pe baza comportamentului individual intră sub anexa III punctul 4 lit. (b). |
| GDPR | Firma este operatorul, iar vânzătorul este, de regulă, persoana împuternicită. Este probabil necesară o evaluare a impactului asupra protecției datelor. |
| NIS2 | Serviciile de curierat sunt un sector vizat, deci firma își verifică statutul conform legii române și evaluează vânzătorul ca furnizor. |
| DORA | Nu se aplică, pentru că firma nu este entitate financiară. |

Dacă datele șoferilor ajung să fie divulgate, termenul de 72 de ore din GDPR poate curge în paralel cu avertizarea timpurie de 24 de ore din NIS2.

:::

CRA îl privește aici mai ales pe vânzător și numai dacă instrumentul include un produs cu elemente digitale, cum ar fi o aplicație pentru șoferi. Firma ar trebui să întrebe. De asemenea, trebuie să îi informeze pe șoferi și pe reprezentanții lor înainte de a folosi sistemul cu risc ridicat, după ce aceste reguli devin aplicabile (articolul 26 alin. (7) din AI Act).

## Poate un singur program să acopere toate cele cinci legi? {#one-programme}

Da, pentru partea comună.

| Control comun | Legi pe care le susține |
|---|---|
| Un singur inventar al sistemelor, datelor și furnizorilor | Toate cinci |
| O singură metodă de evaluare a riscurilor, cu o secțiune pentru fiecare lege | AI Act, GDPR, NIS2, DORA, CRA |
| O singură evaluare a furnizorilor și o singură anexă contractuală | AI Act, GDPR, NIS2, DORA |
| Un singur proces pentru incidente, cu un tabel al termenelor | Toate cinci |
| Un singur plan de instruire | Articolul 4 din AI Act, NIS2, DORA |

Unele documente nu pot fi contopite. Evidența activităților de prelucrare, documentația tehnică AI și registrul de informații DORA au conținut obligatoriu propriu.

## Ce urmează {#next-steps}

1. Pentru fiecare sistem AI, răspundeți la cele cinci întrebări din primul tabel.
2. Notați rolul pe care îl aveți în fiecare lege aplicabilă.
3. Puneți termenele de raportare unul lângă altul și desemnați persoana care le declanșează.
4. Combinați evaluările impactului acolo unde legea permite.
5. Adunați clauzele privind AI, datele și securitatea într-o singură anexă pentru furnizori.
6. Revizuiți rezultatul la fiecare schimbare a unui sistem și înaintea fiecărui termen nou.

## Surse {#sources}

- [Regulamentul (UE) 2024/1689 (AI Act), versiunea consolidată din 27 iulie 2026](%aia): articolele 2, 4, 15, 26, 27, 73 și 113, anexa III punctul 4
- [Regulamentul (UE) 2016/679 (GDPR)](%gdpr): articolele 6, 9, 33-35
- [Directiva (UE) 2022/2555 (NIS2)](%nis2): articolul 23 și anexa II
- [OUG nr. 155/2024](%oug155) și [Legea nr. 124/2025](%law124)
- [Regulamentul (UE) 2022/2554 (DORA)](%dora) și [Regulamentul delegat (UE) 2025/301](%dorarts), articolul 5
- [Regulamentul (UE) 2024/2847 (Cyber Resilience Act)](%cra): articolele 12, 14 și 71
