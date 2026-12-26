title: AI in financial services: AI Act requirements | SenecAI Compliance
description: Credit scoring and life or health insurance pricing are high-risk under the EU AI Act. See what falls outside, who must do an impact assessment, and how DORA and GDPR fit in.
h1: AI in financial services: what the AI Act requires
card: Which banking, lending and insurance tools are high-risk, what falls outside, and which duties are specific to the sector.
lead: The AI Act makes two financial uses high-risk: assessing the creditworthiness of individuals, and assessing risk or setting prices for individuals in life and health insurance. Fraud detection is expressly excluded from the credit category. Most other tools, such as car insurance pricing or chatbots, face lighter rules or none under the AI Act.
published: 2026-12-26
updated: 2026-12-26
service: ai-act-service
checker: ai-act-checker
related: roles, rulebook
closing: SenecAI Compliance advises banks, insurers and fintechs on where their AI tools fall under the AI Act, and helps implement the required controls and documentation.
---
## Which financial AI tools are high-risk? {#scope}

Annex III, point 5 names two uses:

- **Point 5(b):** AI systems intended to evaluate the creditworthiness of individuals or establish their credit score, except those used to detect financial fraud.
- **Point 5(c):** AI systems intended for risk assessment and pricing in relation to individuals in life and health insurance.

Both concern natural persons. A tool that assesses only companies is outside these points. Take care with sole traders, because they are natural persons too.

Employment tools are a separate category. A bank that ranks job applicants with AI falls under point 4, whatever its sector. See our guide to [AI in recruitment](@recruitment).

## What is in and what is out? {#decision-table}

| Tool | Likely position | Basis |
|---|---|---|
| Scores consumers who apply for a loan | High-risk | Point 5(b) |
| Detects card fraud | Outside point 5(b) | Express exception |
| Scores companies for trade credit | Outside point 5(b) | Not about natural persons |
| Calculates only the interest rate, using a score produced elsewhere | Outside point 5(b) | Draft guidelines |
| Assesses creditworthiness and sets the price in one system | High-risk | Draft guidelines |
| Prices life or health insurance for an individual | High-risk | Point 5(c) |
| Prices car or home insurance | Outside point 5(c) | Draft guidelines |
| Checks whether an insurance claim is valid | Outside point 5(c) | Draft guidelines |
| Calculates capital requirements for a loan portfolio only | Outside point 5(b) | Recital 58 and draft guidelines |
| Customer service chatbot | Transparency duty | Article 50(1) |

::: Draft guidance

Several rows rest on the Commission's draft guidelines on high-risk classification of 19 May 2026. They had not been adopted in final form when this guide was last checked. The draft also suggests that credit for non-essential purposes, such as leisure loans or premium credit cards, may fall outside point 5(b), and that the provider has to demonstrate this. Record which of your conclusions depend on the draft, and review them when the final text appears.

:::

"Outside the high-risk category" does not mean unregulated. Pricing and claims tools remain subject to the GDPR, insurance and consumer law, and rules against discrimination.

## What must a bank or insurer do? {#obligations}

If you buy the tool, you are normally the deployer, and Article 26 applies: follow the instructions, assign trained oversight, monitor the system, keep logs and inform people about decisions. If you build it for your own use, you are also the provider. See [provider or deployer under the AI Act](@roles).

Three points are specific to the sector.

**1. A fundamental rights impact assessment.** Under Article 27, every deployer of a system covered by point 5(b) or 5(c) must carry one out before first use, including private companies. It describes the process, the period and frequency of use, the people affected, the risks, human oversight and what happens if a risk materialises. The results go to the market surveillance authority. Where a data protection impact assessment already covers a point, you can refer to it.

A draft template was published in December 2026, with comments open until 15 January 2027.

**2. Credit for existing governance.** Financial institutions subject to internal governance rules under EU financial services law can meet several AI Act duties through those rules. This covers most of the quality management system (Article 17(4)) and the monitoring and log duties of deployers (Article 26(5) and (6)). It does not remove the duties. Map them to your existing framework and fill the gaps.

**3. Your financial supervisor may also be your AI supervisor.** For high-risk systems used by regulated financial institutions in direct connection with financial services, the AI Act gives market surveillance to the financial supervisory authority, unless the member state decides otherwise (Article 74(6)).

## How do the other rules fit in? {#other-laws}

| Law | What it adds |
|---|---|
| GDPR | Article 22 limits solely automated decisions. In SCHUFA (C-634/21), the Court of Justice held that a credit score can itself be such a decision when the lender draws strongly on it. A data protection impact assessment is likely to be needed. |
| Consumer Credit Directive (EU) 2023/2225 | Member states had to apply its rules from 20 November 2026. When a creditworthiness assessment uses automated processing, the consumer can ask for human intervention, an explanation and a review (Article 18(8)). Special categories of data and social network data may not be used (Article 18(3)). Check the national law that implements it. |
| DORA | Applies to financial entities since 17 January 2025. AI tools that support your services fall under ICT risk management, and AI vendors under ICT third-party rules. |

Under the AI Act, a person affected by a decision based on a high-risk Annex III system can ask the deployer for a clear explanation of the system's role (Article 86). Design one explanation process that serves all three regimes.

## Example: an insurer with four tools {#example}

::: Illustrative example. The company is fictional.

An insurer uses four AI tools.

| Tool | Likely position |
|---|---|
| Prices life insurance using age, health and lifestyle data | High-risk, Annex III point 5(c) |
| Prices car insurance | Outside point 5(c) |
| Checks whether claims are valid | Outside point 5(c) |
| Answers customers through a chatbot | Article 50 transparency |

If a vendor supplies the life insurance model, the vendor is the provider and the insurer is the deployer. The insurer must carry out a fundamental rights impact assessment before first use, once the high-risk rules apply.

:::

Health data adds a GDPR condition: the insurer needs a valid ground under Article 9(2) to use it at all. That question comes before the AI Act analysis, because the model cannot be used without it.

## When do the rules apply? {#dates}

| Rule | Applies from |
|---|---|
| DORA | 17 January 2025 |
| AI literacy and prohibited practices | 2 February 2025 |
| Transparency, including chatbots | 2 August 2026 |
| National rules implementing the Consumer Credit Directive | 20 November 2026 |
| High-risk rules for credit and insurance (Annex III) | 2 December 2027 |

Systems placed on the market or put into service before 2 December 2027 are covered only if their design changes significantly afterwards (Article 111(2)). Models that are retrained or redesigned regularly should be assumed to come into scope.

## What to do next {#next-steps}

1. Build one inventory of models and AI tools, including vendor tools and spreadsheets with embedded scoring.
2. Classify each one, and note where the result depends on draft guidelines.
3. For each point 5(b) or 5(c) system, establish who is the provider.
4. Map AI Act duties to your existing risk, model governance and DORA controls.
5. Prepare the fundamental rights impact assessment together with the data protection one.
6. Write the customer explanation and human review process now, because consumer credit and data protection rules already call for it.

## Sources {#sources}

- [Regulation (EU) 2024/1689 (AI Act), consolidated version of 27 July 2026](%aia): Articles 17, 26, 27, 50, 74, 86, 111 and 113, Annex III point 5, recital 58
- [Draft Commission guidelines on high-risk classification](%hr) (draft of 19 May 2026)
- [Directive (EU) 2023/2225 on consumer credit](%ccd): Articles 18 and 48
- [Regulation (EU) 2022/2554 (DORA)](%dora)
- [Regulation (EU) 2016/679 (GDPR)](%gdpr): Articles 9, 22 and 35
- [Court of Justice, C-634/21 SCHUFA Holding (Scoring), 7 December 2023](%schufa)
