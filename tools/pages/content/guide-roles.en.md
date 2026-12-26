title: Provider or deployer under the AI Act? | SenecAI Compliance
description: Do you provide or only deploy an AI system? How the AI Act defines each role, the three ways a user becomes a provider under Article 25, and the duties that follow.
h1: Provider or deployer under the AI Act?
card: How to tell which role you have for each AI system, and the three ways a user becomes a provider.
lead: You are a provider if you develop an AI system, or have one developed, and put it on the market or into service under your own name. You are a deployer if you use an AI system under your authority in a professional activity. A deployer of a high-risk system can become its provider by rebranding it, changing it substantially or giving it a new high-risk purpose.
published: 2026-12-26
updated: 2026-12-26
service: ai-act-service
checker: ai-act-checker
related: recruitment, finance
closing: SenecAI Compliance helps you establish your role for each AI system, then implement the obligations and contract terms that follow.
---
## What is the difference? {#difference}

| | Provider | Deployer |
|---|---|---|
| Definition | Develops an AI system or general-purpose model, or has one developed, and places it on the market or puts it into service under its own name or trademark (Article 3(3)) | Uses an AI system under its authority, except for personal, non-professional use (Article 3(4)) |
| Typical example | A software company that sells a credit-scoring tool | A lender that uses the tool |
| Weight of duties | Heavier: design, documentation, conformity assessment and monitoring | Lighter: use as instructed, oversight, monitoring and information |

Three details are often missed:

- **Payment is irrelevant.** A free tool has a provider too.
- **Internal tools count.** "Putting into service" includes supply for your own use. A company that builds an AI system and uses it only internally is its provider and its deployer.
- **The role belongs to the system, not the company.** You can be a deployer for one tool and a provider for another.

## Which role do you have? {#decision-table}

| Your situation | Likely role |
|---|---|
| Staff use a general-purpose assistant for everyday work | Deployer |
| You buy a specialised tool and use it as the instructions say | Deployer |
| You build an AI feature on another company's model and sell it under your brand | Provider of the AI system; the other company provides the model |
| You build an AI tool for internal use only | Provider and deployer |
| You put your brand on someone else's high-risk system | Provider, subject to your contract |
| You change a high-risk system substantially | Provider of the changed system |
| You use a general-purpose tool for a high-risk purpose it was not intended for | Provider of a high-risk system |
| You resell a system without changing it | Distributor, or importer if you bring it into the EU from a non-EU provider |

## When does a deployer become a provider? {#article-25}

Article 25(1) lists three situations. All concern high-risk systems.

1. **Rebranding.** You put your name or trademark on a high-risk system that is already on the market. The parties can allocate the obligations differently by contract.
2. **Substantial modification.** You change the system in a way its provider did not foresee in the original conformity assessment, and the change affects compliance or alters the intended purpose. The system must remain high-risk.
3. **New purpose.** You change the intended purpose of a system that was not high-risk, including a general-purpose one, so that it becomes high-risk.

The third is the easiest to trigger by accident. No code has to change: setting up a general assistant to rank job applicants can be enough.

When this happens, the original provider is no longer the provider of that specific system. It must still cooperate and share the necessary information and technical access. That duty falls away if it had clearly specified that its system must not be turned into a high-risk system (Article 25(2)). Many general-purpose tools have terms of this kind, so read them before you configure anything for HR, credit or insurance.

## What does each role have to do? {#obligations}

**Providers of high-risk systems** must set up risk management, data governance, technical documentation, logging, transparency to deployers, human oversight, accuracy, robustness and cybersecurity. They need a quality management system, a conformity assessment, an EU declaration of conformity, CE marking and registration. They must monitor the system after sale and report serious incidents (Articles 8 to 17, 43, 47 to 49, 72 and 73).

**Deployers of high-risk systems** must, under Article 26:

- use the system according to its instructions;
- assign human oversight to competent, trained people;
- make sure the input data they control is relevant and representative;
- monitor the system and tell the provider about risks and serious incidents;
- keep the logs for at least six months;
- inform workers and their representatives before using it at work;
- inform people when the system makes or helps make decisions about them.

**Both** must take measures to support AI literacy among staff (Article 4). For systems that are not high-risk, the [transparency duties in Article 50](@article50) are also split between provider and deployer.

## What should the contract say? {#contracts}

Article 25(4) requires a written agreement between the provider of a high-risk system and the suppliers of the tools, components or services built into it. For everyone else, these points prevent most disputes:

- the intended purpose, and the uses that are excluded;
- who is the provider, and what happens if you rebrand or modify the system;
- which documents you receive: instructions, conformity declaration and classification reasoning;
- who keeps logs, for how long, and how you get them;
- how incidents are reported, and how fast;
- notice before the vendor changes the model or its purpose.

## Example: one assistant, three roles {#example}

::: Illustrative example. The company is fictional.

A 40-person accounting firm uses a general-purpose AI assistant.

| What the firm does | Likely role |
|---|---|
| Staff use it to draft client emails | Deployer |
| HR sets it up to rank job applicants | Provider of a high-risk system, because the firm changed its intended purpose (Article 25) |
| The firm puts its own brand on a vendor's high-risk screening tool | Provider, subject to any contract allocating the obligations |

:::

The first use needs little more than internal rules and training. The second would make a 40-person firm responsible for technical documentation and a conformity assessment. Buying a tool built for recruitment, and staying a deployer, is usually the simpler choice.

## When do the rules apply? {#dates}

| Rule | Applies from |
|---|---|
| AI literacy and prohibited practices | 2 February 2025 |
| Rules for general-purpose AI models | 2 August 2025 |
| Transparency, Article 50 | 2 August 2026 |
| High-risk systems in Annex III, including Articles 25 and 26 | 2 December 2027 |
| High-risk systems in products under Annex I | 2 August 2028 |

Two new prohibitions added in 2026 have applied since 2 December 2026 (Article 5(1)(ba) and (bb)). High-risk dates were postponed by Regulation (EU) 2026/1744.

A provider or deployer that breaches its high-risk duties risks a fine of up to EUR 15 million or 3% of worldwide turnover. SMEs face the lower of the two amounts (Article 99).

## What to do next {#next-steps}

1. List your AI systems, including AI features inside software you already pay for.
2. Record for each one who made it, whose name is on it and what you use it for.
3. Compare your actual use with the intended purpose in the vendor's documentation.
4. Flag any use in hiring, credit, insurance, education or biometrics for closer review.
5. Decide whether to accept the provider role, change the use or buy a specialised tool.
6. Add the contract points above at the next renewal.

## Sources {#sources}

- [Regulation (EU) 2024/1689 (AI Act), consolidated version of 27 July 2026](%aia): Articles 2 to 4, 6, 8 to 17, 25, 26, 43, 47 to 50, 72, 73, 99, 111 and 113
- [Regulation (EU) 2026/1744 amending the AI Act](%omnibus)
