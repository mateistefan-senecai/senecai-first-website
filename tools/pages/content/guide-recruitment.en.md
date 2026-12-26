title: AI in recruitment: when is a hiring tool high-risk? | SenecAI Compliance
description: Under the EU AI Act, tools that filter or score candidates are high-risk. See what can fall outside, what is banned, who is responsible and what to do before December 2027.
h1: AI in recruitment: when is a hiring tool high-risk?
card: Which hiring tools are high-risk or banned, who is responsible, and what employers and HR-tech companies need to do.
lead: A hiring tool is high-risk under the EU AI Act when it is intended to filter applications, evaluate candidates or target job adverts. Having a recruiter make the final decision does not change that. Tools that only do a narrow, preparatory task can fall outside, and tools that read candidates' emotions are banned.
published: 2026-12-26
updated: 2026-12-26
service: ai-act-service
checker: ai-act-checker
related: roles, biometrics
closing: SenecAI Compliance helps HR-tech companies and employers classify recruitment tools and implement the AI Act requirements that apply to them.
---
## Which hiring tools does the AI Act cover? {#scope}

Annex III, point 4(a) lists AI systems intended to be used for the recruitment or selection of people, in particular to:

- place targeted job advertisements;
- analyse and filter job applications;
- evaluate candidates.

Point 4(b) covers what happens after hiring: decisions on working terms, promotion and termination, task allocation based on behaviour or personal traits, and performance monitoring.

What counts is the intended purpose set by the provider in its documentation, instructions and marketing. A tool sold as "productivity software" is still covered if its materials present it as a way to rank applicants.

The list is not limited to employees. According to the Commission's draft guidelines, freelancers and platform workers are covered too when an AI system affects their access to work.

## Is your tool high-risk? {#decision-table}

| What the tool does | Likely position | Reason |
|---|---|---|
| Scores, ranks or shortlists candidates | High-risk | It evaluates candidates or filters applications |
| Rejects applications that miss a requirement | High-risk | It filters applications |
| Decides who sees a job advert, based on personal data | High-risk | Targeted job advertising is listed in point 4(a) |
| Turns a recruiter's list of requirements into an advert | Can fall outside | It may be a narrow procedural task |
| Schedules interviews chosen by a recruiter | Often outside | It does not evaluate anyone, if it stands alone |
| Infers enthusiasm, stress or honesty from a face or voice | Prohibited | Emotion recognition at work, Article 5(1)(f) |

## Does human review take a tool out of the high-risk category? {#human-review}

No. The draft guidelines are clear that human involvement has no effect on classification. Human oversight is something a high-risk system must have, not a way to avoid being one.

A tool on the list can escape the category only through Article 6(3). It must not pose a significant risk of harm, including by not materially influencing the decision, and it must meet one of four conditions:

1. it performs a narrow procedural task;
2. it improves the result of a completed human activity;
3. it detects patterns or deviations in earlier decisions, without replacing or influencing the human assessment without proper review;
4. it performs a preparatory task.

Two limits apply. A system that profiles people is always high-risk. A provider that relies on the exception must document its assessment before placing the tool on the market, and must register (Articles 6(4) and 49(2)).

::: Draft guidance

The Commission's guidelines on high-risk classification are still a draft, dated 19 May 2026. The draft treats a tool that only writes job descriptions from requirements set by a recruiter as a narrow procedural task. It also says the exception is lost when the tool is part of a wider system whose combined output materially influences a decision. The final text may differ.

:::

## What is banned in recruitment? {#banned}

Emotion recognition is banned "in the areas of workplace and education institutions", except for medical or safety reasons. The Commission's adopted guidelines on prohibited practices read this as covering recruitment and probation. The ban has applied since 2 February 2025, so there is no transition period left.

Sorting candidates by race, religion, political opinion, trade union membership or sexual orientation inferred from biometric data is also banned (Article 5(1)(g)). Our guide on [biometrics and emotion recognition](@biometrics) covers both.

## Who is responsible: the vendor or the employer? {#roles}

Usually both, with different duties. The vendor is the provider and the employer is the deployer.

| Role | Main duties once the high-risk rules apply |
|---|---|
| Provider | Risk management, data governance, technical documentation, logging, human oversight by design, accuracy and security, conformity assessment, CE marking and registration |
| Deployer | Follow the instructions, assign trained people to oversight, check the input data they control, monitor the system, keep logs for at least six months, inform workers' representatives, workers and candidates (Article 26) |

For recruitment tools, the provider can carry out the conformity assessment itself (Article 43(2)). An employer that puts its own brand on a tool, or turns a general-purpose assistant into a candidate-ranking tool, can become the provider. See [provider or deployer under the AI Act](@roles).

Most private employers do not need a fundamental rights impact assessment for recruitment tools. Article 27 requires one from public bodies and from private companies providing public services.

## What does the GDPR require? {#gdpr}

The GDPR applies now, whatever the AI Act date.

- **Automated decisions.** Article 22 restricts decisions based solely on automated processing that significantly affect a person. In the SCHUFA case (C-634/21), the Court of Justice held that producing a score can itself be such a decision when a third party draws strongly on it. The case concerned credit, but the reasoning matters for candidate scores that recruiters follow in practice.
- **Impact assessment.** Scoring candidates systematically is likely to need a data protection impact assessment under Article 35.
- **Information.** Candidates must be told how their data is used, including meaningful information about the logic of any Article 22 decision.

## Example: a hiring tool with three features {#example}

::: Illustrative example. The company is fictional.

A 25-person HR-tech start-up sells a hiring tool to retail chains. It has three features.

| Feature | Likely position | Why |
|---|---|---|
| Turns a manager's list of requirements into a job advert | Can fall outside high-risk | Narrow procedural task, if it stands alone |
| Gives each applicant a score from 0 to 100 | High-risk | It evaluates candidates, even if a recruiter decides |
| Infers enthusiasm from facial expressions in video interviews | Prohibited | Emotion recognition in the workplace, which the Commission reads as covering hiring |

The start-up is the provider and the retailers are deployers. If the advert feature feeds the scoring, the system is assessed as a whole.

:::

The start-up should remove the third feature immediately. It can then decide whether to keep the advert writer as a separate product or to assess it together with the scoring.

## When do the rules apply? {#dates}

| Rule | Applies from |
|---|---|
| Ban on emotion recognition | 2 February 2025 |
| Support for AI literacy among staff, Article 4 | 2 February 2025 |
| High-risk rules for recruitment tools (Annex III) | 2 December 2027 |

A tool placed on the market before 2 December 2027 is covered only if its design changes significantly after that date (Article 111(2)). Products under active development are likely to change, so relying on this is risky.

Fines reach EUR 35 million or 7% of worldwide turnover for prohibited practices, and EUR 15 million or 3% for breaches of provider or deployer duties. SMEs face the lower of the two amounts (Article 99).

## What to do next {#next-steps}

**If you are an employer:**

1. List every tool used in hiring, including AI features inside your applicant tracking system.
2. Ask each vendor whether it treats the tool as high-risk and request its written assessment.
3. Switch off any emotion or personality inference from video or voice.
4. Update the candidate privacy notice and carry out the impact assessment.

**If you sell a hiring tool:**

1. Write down the intended purpose of each feature and check it against point 4.
2. If you rely on Article 6(3), document the reasoning now.
3. Plan technical documentation, data governance and human oversight ahead of December 2027.
4. Prepare the answers that customers will ask for in procurement.

## Sources {#sources}

- [Regulation (EU) 2024/1689 (AI Act), consolidated version of 27 July 2026](%aia): Articles 4, 5, 6, 16, 26, 27, 43, 49, 99, 111 and 113, Annex III point 4
- [Draft Commission guidelines on high-risk classification](%hr) (draft of 19 May 2026)
- [Commission guidelines on prohibited AI practices](%proh) (adopted, not legally binding)
- [Regulation (EU) 2016/679 (GDPR)](%gdpr): Articles 13, 14, 22 and 35
- [Court of Justice, C-634/21 SCHUFA Holding (Scoring), 7 December 2023](%schufa)
