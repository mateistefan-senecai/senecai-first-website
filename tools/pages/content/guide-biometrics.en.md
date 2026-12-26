title: AI Act rules on biometrics and emotion recognition | SenecAI Compliance
description: Which AI cameras are banned, high-risk or allowed? Face recognition, staff access, emotion detection and people counting under the EU AI Act and GDPR.
h1: Biometrics and emotion recognition: where the line sits
card: Which AI camera functions are banned, high-risk or outside the biometric rules, and what the GDPR adds.
lead: Reading employees' emotions from their faces or voices is banned in the EU, except for medical or safety reasons. Recognising people from a distance against a database is high-risk where the law allows it at all. Checking that one person is who they claim to be, or counting people without identifying them, falls outside those AI Act categories, but the GDPR can still apply.
published: 2026-12-26
updated: 2026-12-26
service: ai-act-service
checker: ai-act-checker
related: recruitment, roles
closing: SenecAI Compliance assesses AI cameras and biometric systems under the AI Act and GDPR, and helps implement the safeguards they need.
---
## Which question should you ask first? {#first-question}

Ask what each function does, not what the camera is called. One camera system can count visitors, open a staff door and compare faces with a list. The AI Act may treat each of those functions differently.

For each function, work through three questions:

1. **Does it use biometric data?** The AI Act means personal data from technical processing of a person's physical, physiological or behavioural characteristics, such as a face, voice or way of walking (Article 3(34)). A system that follows a red jacket or spots an object in a bag does not use biometric data for that purpose.
2. **What does it do with that data?** Verifying, identifying, categorising and reading emotions are four different things in law.
3. **Where and on whom is it used?** Emotion recognition at work or in education is banned. The same technology elsewhere is usually high-risk.

## What is banned, high-risk or outside the categories? {#decision-table}

| What the system does | Position under the AI Act | Provision |
|---|---|---|
| Infers emotions of workers or students from biometric data | Prohibited, except for medical or safety reasons | Article 5(1)(f) |
| Infers race, political opinions, trade union membership, religious or philosophical beliefs, sex life or sexual orientation from biometric data | Prohibited, with a narrow exception for labelling or filtering lawfully acquired datasets | Article 5(1)(g) |
| Builds a face database by untargeted scraping of the internet or CCTV footage | Prohibited | Article 5(1)(e) |
| Identifies people at a distance, without their active involvement, by comparison with a database | High-risk, where the use is permitted by law | Annex III, point 1(a) |
| Infers other sensitive or protected characteristics from biometric data | High-risk, where permitted | Annex III, point 1(b) |
| Recognises emotions outside work and education, such as customers' emotions | High-risk, where permitted | Annex III, point 1(c) |
| Confirms only that a person is who they claim to be | Outside the remote identification category | Annex III, point 1(a), last sentence |
| Counts people or detects objects without using biometric data | Outside the biometric categories | None of the above |

"High-risk" does not mean "allowed". Annex III covers biometric systems only "in so far as their use is permitted under relevant Union or national law". The GDPR can rule out a system that the AI Act would merely regulate.

## When is emotion recognition banned? {#emotions}

The ban covers AI systems that infer emotions "in the areas of workplace and education institutions". It has applied since 2 February 2025. The only exceptions are medical and safety reasons.

The Commission's guidelines on prohibited practices give useful examples. They are adopted but not legally binding.

- A supermarket that uses cameras to track its employees' emotions, such as happiness, is using a prohibited system.
- A call centre may not track its employees' emotions through webcams or voice. Tracking customers' anger or impatience is not caught by this ban, but the system is then likely to be high-risk.
- Using emotion recognition during recruitment or a probationary period is prohibited.
- Detecting that a driver is tired is not emotion recognition, because fatigue is a physical state.
- Noticing that someone is smiling is not emotion recognition. Concluding that the person is happy is.

The same guidelines accept a narrow case for training. Emotion recognition used only for an employee's personal training may be allowed if the results never reach HR and cannot affect assessment or promotion.

## Is facial recognition at the entrance high-risk? {#identification}

It depends on whether the system verifies or identifies, and on whether the person takes an active part.

**Verification** compares one person with their own record, such as a face with the photo stored on a badge. The AI Act excludes it from the high-risk identification category when confirming identity is its sole purpose.

**Remote identification** picks people out at a distance and compares them with a database, typically without their active involvement (Article 3(41)). A shop that scans every visitor against a watchlist does this.

::: Draft guidance

The Commission's guidelines on high-risk classification were published in draft on 19 May 2026, and the final version had not been adopted when this guide was last checked. The draft says that a sign telling people about the camera is not enough to count as active involvement. People have to take part knowingly, for example by presenting themselves to the reader. Treat the draft as an indication, not as settled law.

:::

The separate ban on real-time remote identification in public spaces (Article 5(1)(h)) covers law enforcement. A private shop falls outside that ban, but not outside the high-risk rules or the GDPR.

## What does the GDPR add? {#gdpr}

The GDPR applies whenever people are identifiable, including in ordinary CCTV footage. Three points matter most.

- **Special category data.** Biometric data used to identify a person uniquely is covered by Article 9 GDPR. You need one of the Article 9(2) conditions as well as an Article 6 legal basis. A company's legitimate interest is not on the Article 9(2) list.
- **Verification counts too.** A face check at a staff door can fall outside the AI Act's high-risk list and still process special category data. Employee consent is a weak basis, because employees are rarely free to refuse. Offer a badge or PIN as an alternative.
- **Impact assessment.** The Romanian authority's Decision 174/2018 lists cases where a data protection impact assessment is mandatory. They include large-scale processing of biometric data for identification, and large-scale systematic monitoring of public areas, such as CCTV in shopping centres.

A list of past shoplifters adds a further problem. It may contain data about criminal offences, which Article 10 GDPR restricts.

## What applies to employees in Romania? {#romania}

Law 190/2018 adds two rules.

**Article 5** allows video or electronic monitoring at work on the basis of legitimate interest only if all of these conditions are met:

- the employer's interests are properly justified and outweigh those of the employees;
- employees received full and explicit information beforehand;
- the union or the employees' representatives were consulted before the system was introduced;
- less intrusive methods had already proved ineffective;
- storage is proportionate and no longer than 30 days, unless the law provides otherwise or the case is properly justified.

**Article 3** allows biometric data to be used for automated decisions or profiling only with explicit consent or under an express legal provision, with suitable safeguards.

## Example: one camera system, five functions {#example}

::: Illustrative example. The company is fictional.

A supermarket chain wants one camera system to do five things.

| Function | Likely position |
|---|---|
| Counts people in the queue | Outside the biometric categories |
| Detects a product placed in a bag | Outside the biometric categories |
| Checks an employee's face against their own record at a staff door | Verification, outside the high-risk identification category |
| Recognises people from a list of past shoplifters | Remote biometric identification: high-risk, with a serious GDPR Article 9 problem |
| Reads whether cashiers look happy | Prohibited |

The GDPR applies to all five functions wherever people are identifiable. Law 190/2018 adds rules on monitoring employees in Romania.

:::

In practice, the chain should switch off the fifth function now, and should not start the fourth without a legal analysis showing that it is lawful at all. If one product offers all five, the contract should say which functions are disabled and who can turn them on.

## When do the rules apply? {#dates}

| Rule | Applies from |
|---|---|
| Prohibited practices, Article 5(1)(e), (f), (g) and (h) | 2 February 2025 |
| Duty to inform people exposed to emotion recognition or biometric categorisation, Article 50(3) | 2 August 2026 |
| High-risk rules for Annex III systems | 2 December 2027 |

The high-risk date was moved to December 2027 by Regulation (EU) 2026/1744. High-risk systems already in use before then are covered only if their design changes significantly afterwards, with a separate deadline of 2 August 2030 for systems intended for public authorities (Article 111(2)). The GDPR and Law 190/2018 already apply.

Breaching a prohibition can cost up to EUR 35 million or 7% of worldwide annual turnover, whichever is higher. For SMEs it is whichever is lower (Article 99).

## What to do next {#next-steps}

1. List every function of each camera or voice system, including functions that are installed but switched off.
2. Place each function in the table above and record why.
3. Disable any emotion inference that reaches employees, candidates or students.
4. For each function that uses biometric data, write down the Article 6 legal basis and the Article 9(2) condition. If you cannot find one, stop.
5. Carry out the impact assessment before the system goes live, and consult employee representatives where staff are filmed.
6. Ask the vendor for the intended purpose, the instructions for use and its own high-risk assessment.

::: Webinar, 16 February 2027

Matei Ștefan covers this topic in a live webinar in Romanian: "Camere cu AI, recunoaștere facială și detectarea emoțiilor". [Details and registration at LegalUp](https://legalup.ro/webinar-camere-cu-ai/).

:::

## Sources {#sources}

- [Regulation (EU) 2024/1689 (AI Act), consolidated version of 27 July 2026](%aia): Articles 3, 5, 50, 99, 111 and 113, Annex III point 1
- [Commission guidelines on prohibited AI practices](%proh) (adopted, not legally binding)
- [Draft Commission guidelines on high-risk classification](%hr) (draft of 19 May 2026)
- [Regulation (EU) 2016/679 (GDPR)](%gdpr): Articles 6, 9, 10 and 35
- [Law 190/2018](%law190): Articles 3 and 5 (in Romanian)
- [ANSPDCP Decision 174/2018](%dec174) (in Romanian)
