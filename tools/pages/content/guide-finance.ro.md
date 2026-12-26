title: AI în servicii financiare: cerințele AI Act | SenecAI Compliance
description: Scoringul de credit și tarifarea asigurărilor de viață sau de sănătate au risc ridicat conform AI Act. Ce rămâne în afară, cine face evaluarea impactului și ce adaugă DORA și GDPR.
h1: AI în servicii financiare: ce cere AI Act
card: Ce instrumente din banking, creditare și asigurări au risc ridicat, ce rămâne în afară și ce obligații sunt specifice sectorului.
lead: AI Act consideră cu risc ridicat două utilizări financiare: evaluarea bonității persoanelor fizice și evaluarea riscurilor sau stabilirea prețurilor pentru persoane fizice în asigurările de viață și de sănătate. Detectarea fraudelor este exclusă expres din categoria creditelor. Majoritatea celorlalte instrumente, cum ar fi tarifarea asigurărilor auto sau chatboții, au obligații mai ușoare sau niciuna conform AI Act.
published: 2026-12-26
updated: 2026-12-26
service: ai-act-service
checker: ai-act-checker
related: roles, rulebook
closing: SenecAI Compliance oferă consultanță băncilor, asigurătorilor și companiilor fintech privind încadrarea instrumentelor AI și ajută la implementarea controalelor și a documentației necesare.
---
## Ce instrumente AI din domeniul financiar au risc ridicat? {#scope}

Anexa III punctul 5 numește două utilizări:

- **Litera (b):** sistemele AI destinate evaluării bonității persoanelor fizice sau stabilirii punctajului lor de credit, cu excepția celor folosite pentru detectarea fraudelor financiare.
- **Litera (c):** sistemele AI destinate evaluării riscurilor și stabilirii prețurilor în raport cu persoanele fizice, în asigurările de viață și de sănătate.

Ambele privesc persoane fizice. Un instrument care evaluează numai companii nu intră sub aceste prevederi. Atenție la persoanele fizice autorizate, care sunt tot persoane fizice.

Instrumentele de recrutare formează o categorie separată. O bancă ce ierarhizează candidați cu AI intră sub punctul 4, indiferent de sector. Vedeți ghidul despre [AI în recrutare](@recruitment).

## Ce intră și ce rămâne în afară? {#decision-table}

| Instrument | Încadrare probabilă | Temei |
|---|---|---|
| Punctează consumatorii care cer un credit | Risc ridicat | Punctul 5 lit. (b) |
| Detectează fraudele cu carduri | În afara literei (b) | Excepție expresă |
| Punctează companii pentru credit comercial | În afara literei (b) | Nu privește persoane fizice |
| Calculează doar dobânda, pe baza unui scor produs în altă parte | În afara literei (b) | Proiectul de orientări |
| Evaluează bonitatea și stabilește prețul în același sistem | Risc ridicat | Proiectul de orientări |
| Stabilește prețul unei asigurări de viață sau de sănătate pentru o persoană | Risc ridicat | Punctul 5 lit. (c) |
| Stabilește prețul asigurărilor auto sau de locuință | În afara literei (c) | Proiectul de orientări |
| Verifică dacă o cerere de despăgubire este valabilă | În afara literei (c) | Proiectul de orientări |
| Calculează numai cerințele de capital pentru un portofoliu de credite | În afara literei (b) | Considerentul 58 și proiectul de orientări |
| Chatbot pentru clienți | Obligație de transparență | Articolul 50 alin. (1) |

::: Orientări în proiect

Mai multe rânduri se bazează pe proiectul de orientări al Comisiei privind clasificarea sistemelor cu risc ridicat, din 19 mai 2026. Versiunea finală nu fusese adoptată la data ultimei verificări a acestui ghid. Proiectul sugerează și că finanțările pentru nevoi neesențiale, cum ar fi creditele de vacanță sau cardurile de credit premium, pot rămâne în afara literei (b), iar furnizorul trebuie să demonstreze acest lucru. Notați ce concluzii depind de proiect și revizuiți-le la apariția textului final.

:::

„În afara riscului ridicat” nu înseamnă nereglementat. Instrumentele de tarifare și de verificare a daunelor rămân supuse GDPR, legislației asigurărilor și a consumatorilor, precum și regulilor împotriva discriminării.

## Ce trebuie să facă o bancă sau un asigurător? {#obligations}

Dacă achiziționați instrumentul, sunteți de regulă implementator și se aplică articolul 26: respectați instrucțiunile, asigurați supraveghere de către persoane instruite, monitorizați sistemul, păstrați jurnalele și informați persoanele despre decizii. Dacă îl construiți pentru uz propriu, sunteți și furnizor. Vedeți [furnizor sau implementator conform AI Act](@roles).

Trei aspecte sunt specifice sectorului.

**1. Evaluarea impactului asupra drepturilor fundamentale.** Conform articolului 27, orice implementator al unui sistem de la punctul 5 lit. (b) sau (c) trebuie să o realizeze înainte de prima utilizare, inclusiv companiile private. Ea descrie procesul, perioada și frecvența utilizării, persoanele afectate, riscurile, supravegherea umană și măsurile luate dacă un risc se produce. Rezultatele se transmit autorității de supraveghere a pieței. Dacă evaluarea impactului asupra protecției datelor acoperă deja un punct, puteți face trimitere la ea.

Un proiect de model a fost publicat în decembrie 2026, cu termen pentru observații până la 15 ianuarie 2027.

**2. Guvernanța existentă contează.** Instituțiile financiare supuse unor cerințe de guvernanță internă în temeiul dreptului UE privind serviciile financiare pot îndeplini mai multe obligații din AI Act prin acele reguli. Este vorba despre cea mai mare parte a sistemului de management al calității (articolul 17 alin. (4)) și despre monitorizarea și jurnalele implementatorilor (articolul 26 alin. (5) și (6)). Obligațiile nu dispar. Corelați-le cu cadrul existent și completați ce lipsește.

**3. Supraveghetorul financiar poate fi și supraveghetorul AI.** Pentru sistemele cu risc ridicat folosite de instituțiile financiare reglementate în legătură directă cu serviciile financiare, AI Act încredințează supravegherea pieței autorității de supraveghere financiară, dacă statul membru nu decide altfel (articolul 74 alin. (6)).

## Cum se corelează cu celelalte legi? {#other-laws}

| Lege | Ce adaugă |
|---|---|
| GDPR | Articolul 22 limitează deciziile exclusiv automatizate. În cauza SCHUFA (C-634/21), Curtea de Justiție a stabilit că însuși scorul de credit poate fi o astfel de decizie, dacă un creditor se bazează în mod determinant pe el. Este probabil necesară o evaluare a impactului asupra protecției datelor. |
| Directiva (UE) 2023/2225 privind creditele de consum | Statele membre trebuiau să aplice regulile din 20 noiembrie 2026. Când evaluarea bonității folosește prelucrare automată, consumatorul poate cere intervenție umană, o explicație și o reexaminare (articolul 18 alin. (8)). Nu pot fi folosite categorii speciale de date și nici date din rețele sociale (articolul 18 alin. (3)). Verificați legea națională de transpunere. |
| DORA | Se aplică entităților financiare din 17 ianuarie 2025. Instrumentele AI care susțin serviciile intră sub gestionarea riscurilor TIC, iar vânzătorii lor sub regulile privind terții furnizori de servicii TIC. |

Conform AI Act, o persoană afectată de o decizie bazată pe un sistem cu risc ridicat din anexa III poate cere implementatorului o explicație clară privind rolul sistemului (articolul 86). Construiți un singur proces de explicare care să acopere toate cele trei regimuri.

## Exemplu: un asigurător cu patru instrumente {#example}

::: Exemplu ilustrativ. Compania este fictivă.

Un asigurător folosește patru instrumente AI.

| Instrument | Încadrare probabilă |
|---|---|
| Stabilește prețul asigurărilor de viață pe baza vârstei, a sănătății și a stilului de viață | Risc ridicat, anexa III punctul 5 lit. (c) |
| Stabilește prețul asigurărilor auto | În afara literei (c) |
| Verifică dacă cererile de despăgubire sunt valabile | În afara literei (c) |
| Răspunde clienților printr-un chatbot | Transparență, articolul 50 |

Dacă modelul pentru asigurări de viață este livrat de un vânzător, acesta este furnizorul, iar asigurătorul este implementatorul. Asigurătorul trebuie să realizeze o evaluare a impactului asupra drepturilor fundamentale înainte de prima utilizare, după ce devin aplicabile regulile pentru risc ridicat.

:::

Datele despre sănătate adaugă o condiție din GDPR: asigurătorul are nevoie de un temei valabil conform articolului 9 alin. (2) pentru a le folosi. Întrebarea vine înaintea analizei privind AI Act, pentru că fără acest temei modelul nu poate fi folosit.

## De când se aplică regulile? {#dates}

| Regulă | Se aplică din |
|---|---|
| DORA | 17 ianuarie 2025 |
| Alfabetizarea în domeniul AI și practicile interzise | 2 februarie 2025 |
| Transparența, inclusiv pentru chatboți | 2 august 2026 |
| Regulile naționale de transpunere a Directivei privind creditele de consum | 20 noiembrie 2026 |
| Regulile pentru risc ridicat în credite și asigurări (anexa III) | 2 decembrie 2027 |

Sistemele introduse pe piață sau puse în funcțiune înainte de 2 decembrie 2027 sunt acoperite numai dacă proiectarea lor se modifică semnificativ ulterior (articolul 111 alin. (2)). Porniți de la ideea că modelele reantrenate sau reproiectate periodic vor intra sub reguli.

## Ce urmează {#next-steps}

1. Faceți un singur inventar al modelelor și al instrumentelor AI, inclusiv cele de la vânzători și foile de calcul cu scoring integrat.
2. Încadrați fiecare instrument și notați unde rezultatul depinde de proiectul de orientări.
3. Pentru fiecare sistem de la punctul 5 lit. (b) sau (c), stabiliți cine este furnizorul.
4. Corelați obligațiile din AI Act cu gestionarea riscurilor, guvernanța modelelor și controalele DORA existente.
5. Pregătiți evaluarea impactului asupra drepturilor fundamentale împreună cu cea privind protecția datelor.
6. Scrieți acum procesul de explicare și de reexaminare umană, pentru că regulile privind creditele de consum și protecția datelor îl cer deja.

## Surse {#sources}

- [Regulamentul (UE) 2024/1689 (AI Act), versiunea consolidată din 27 iulie 2026](%aia): articolele 17, 26, 27, 50, 74, 86, 111 și 113, anexa III punctul 5, considerentul 58
- [Proiectul de orientări al Comisiei privind clasificarea sistemelor cu risc ridicat](%hr) (proiect din 19 mai 2026, în engleză)
- [Directiva (UE) 2023/2225 privind creditele de consum](%ccd): articolele 18 și 48
- [Regulamentul (UE) 2022/2554 (DORA)](%dora)
- [Regulamentul (UE) 2016/679 (GDPR)](%gdpr): articolele 9, 22 și 35
- [Curtea de Justiție, C-634/21 SCHUFA Holding (Scoring), 7 decembrie 2023](%schufa)
