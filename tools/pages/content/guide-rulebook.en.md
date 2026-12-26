title: AI Act, GDPR, NIS2, DORA and CRA: how they fit | SenecAI Compliance
description: One AI system can fall under five EU laws. See when the AI Act, GDPR, NIS2, DORA and the Cyber Resilience Act apply, which deadlines overlap and how to run one programme.
h1: How the AI Act fits with GDPR, NIS2, DORA and the CRA
card: When five EU laws apply to one AI system, how their incident deadlines overlap, and how to run one compliance programme.
lead: The AI Act does not replace other EU law. One AI system can fall under the AI Act because of what it does, the GDPR because of the data it uses, NIS2 or DORA because of who operates it, and the Cyber Resilience Act because of how it is sold. Work out which laws apply first, then build shared controls once.
published: 2026-12-26
updated: 2026-12-26
service: gdpr-service
checker: eu-compliance-checker
related: roles, finance
closing: SenecAI Compliance maps which EU digital laws apply to your AI systems, and helps implement one joined-up compliance programme.
---
## Which law applies to what? {#decision-table}

| Law | The question it asks | It applies if | Status |
|---|---|---|---|
| AI Act, Regulation (EU) 2024/1689 | What does the system do, and what is your role? | You provide or use an AI system in the EU, or its output is used there | In stages; high-risk rules from 2 December 2027 (Annex III) and 2 August 2028 (Annex I) |
| GDPR, Regulation (EU) 2016/679 | Whose data is processed? | Personal data is processed at any stage: training, input, output or logs | In force since 2018 |
| NIS2, Directive (EU) 2022/2555 | How important is your organisation's service? | You operate in a listed sector and meet the size or other criteria in national law | Through national law; in Romania, OUG 155/2024 as amended by Law 124/2025 |
| DORA, Regulation (EU) 2022/2554 | Are you a financial entity? | You are a listed financial entity, or a critical ICT provider to them | In force since 17 January 2025 |
| CRA, Regulation (EU) 2024/2847 | Do you sell a digital product? | You place software or hardware with digital elements on the EU market | Reporting from 11 September 2026, most rules from 11 December 2027 |

The laws look at different things, so they apply side by side. Meeting one does not prove that you meet another.

## How does the AI Act interact with the GDPR? {#gdpr}

The AI Act says expressly that it does not affect the GDPR (Article 2(7)). Three points of contact matter in practice.

- **Two sets of roles.** "Provider" and "deployer" are not the same as "controller" and "processor". The company using a system is often a deployer and a controller at once. Decide each role separately. See [provider or deployer under the AI Act](@roles).
- **Two impact assessments.** Deployers of high-risk systems use the provider's information for their data protection impact assessment (Article 26(9)). Where a fundamental rights impact assessment is also required, it can refer to the data protection one (Article 27(4)).
- **A high-risk label is not a legal basis.** Compliance with the AI Act does not make the processing lawful. You still need a ground under Article 6 GDPR, and one under Article 9 for special categories of data.

The Commission and the European Data Protection Board have announced joint guidelines on this relationship. They had not been published when this guide was last checked, and are expected in early 2027.

## How do NIS2 and DORA affect AI systems? {#nis2-dora}

Neither law regulates AI as such. They regulate the security of the organisation that runs it.

**NIS2** requires covered organisations to manage cybersecurity risk, including supply chain security, and to report significant incidents. An AI vendor is a supplier like any other: assess it, set security terms in the contract and include the tool in your incident plan. In Romania, covered organisations also register with the national cybersecurity authority, DNSC.

**DORA** does the same for financial entities, in more detail. AI tools are part of the ICT risk framework, and contracts with ICT providers need specific clauses. For financial entities, DORA applies instead of the corresponding NIS2 rules on risk management and incident reporting. Our guide to [AI in financial services](@finance) covers the sector.

## When does the Cyber Resilience Act matter? {#cra}

It matters if you make or sell products with digital elements, such as software to install, an app or a connected device. A pure online service is generally outside, unless it is a remote data processing component that a product needs to work.

A product can be covered by both the CRA and the AI Act. For high-risk AI systems that are also products with digital elements, meeting the CRA's essential cybersecurity requirements can count towards the AI Act's cybersecurity requirement in Article 15 (Article 12 CRA).

## Which incident deadlines can run at the same time? {#deadlines}

One event can start several clocks.

| Law | First deadline | Later steps |
|---|---|---|
| GDPR, Article 33 | 72 hours after becoming aware of a personal data breach, unless a risk to people is unlikely | Inform the people affected without undue delay if the risk is high (Article 34) |
| NIS2, Article 23 | Early warning within 24 hours of becoming aware of a significant incident | Notification within 72 hours, final report within one month |
| DORA | 4 hours after classifying the incident as major, and no later than 24 hours after becoming aware of it | Intermediate report within 72 hours, final report within one month |
| CRA, Article 14 | Early warning within 24 hours for an actively exploited vulnerability or a severe incident | Notification within 72 hours, then a final report |
| AI Act, Article 73 (providers of high-risk systems) | 15 days for a serious incident; 10 days for a death; 2 days for a widespread infringement or serious disruption of critical infrastructure | Investigation and corrective action |

A proposed reform of the GDPR, part of the EU's "digital omnibus", would extend the 72-hour limit. It had not been adopted when this guide was last checked, so 72 hours still applies.

## Example: a courier company's shift planner {#example}

::: Illustrative example. The company is fictional.

A courier company with 300 employees buys a cloud tool that assigns shifts based on each driver's past performance.

| Law | What it means here |
|---|---|
| AI Act | The company is the deployer. Allocating tasks based on individual behaviour falls under Annex III point 4(b). |
| GDPR | The company is the controller and the vendor usually its processor. A DPIA is likely to be needed. |
| NIS2 | Courier services are a covered sector, so the company checks its status under Romanian law and assesses the vendor as a supplier. |
| DORA | Not applicable, because the company is not a financial entity. |

If driver data leaks, the GDPR 72-hour clock can run alongside the NIS2 24-hour early warning.

:::

The CRA is mainly the vendor's concern here, and only if the tool includes a product with digital elements, such as a driver app. The company should ask. It must also inform drivers and their representatives before using the high-risk system, once those rules apply (Article 26(7) of the AI Act).

## Can one programme cover all five laws? {#one-programme}

Yes, for the shared parts.

| Shared control | Laws it supports |
|---|---|
| One inventory of systems, data and vendors | All five |
| One risk assessment method, with a section for each law | AI Act, GDPR, NIS2, DORA, CRA |
| One supplier review and contract annex | AI Act, GDPR, NIS2, DORA |
| One incident process with a table of deadlines | All five |
| One training plan | AI Act Article 4, NIS2, DORA |

Some documents cannot be merged away. The records of processing, the AI technical documentation and the DORA register of information have their own required content.

## What to do next {#next-steps}

1. For each AI system, answer the five questions in the first table.
2. Record your role under each law that applies.
3. Set the incident deadlines side by side, and name the person who starts each clock.
4. Combine the impact assessments where the law allows it.
5. Add AI, data and security terms to one vendor annex.
6. Review the result whenever a system changes or a new deadline approaches.

## Sources {#sources}

- [Regulation (EU) 2024/1689 (AI Act), consolidated version of 27 July 2026](%aia): Articles 2, 4, 15, 26, 27, 73 and 113, Annex III point 4
- [Regulation (EU) 2016/679 (GDPR)](%gdpr): Articles 6, 9, 33 to 35
- [Directive (EU) 2022/2555 (NIS2)](%nis2): Article 23 and Annex II
- [OUG 155/2024](%oug155) and [Law 124/2025](%law124) (in Romanian)
- [Regulation (EU) 2022/2554 (DORA)](%dora) and [Delegated Regulation (EU) 2025/301](%dorarts), Article 5
- [Regulation (EU) 2024/2847 (Cyber Resilience Act)](%cra): Articles 12, 14 and 71
