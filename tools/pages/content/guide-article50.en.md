title: Article 50 AI Act: transparency rules in practice | SenecAI Compliance
description: When must you say a chatbot is AI, mark generated images or label a deepfake? Article 50 of the EU AI Act explained, with who is responsible and which dates apply.
h1: Article 50: AI transparency rules in practice
card: When you must disclose a chatbot, mark generated content or label a deepfake, and whether the duty falls on you or your vendor.
lead: Article 50 of the AI Act requires people to be told when they talk to an AI system, and requires AI-generated content to be marked or, in some cases, labelled. Some duties fall on the provider of the AI tool and others on the company using it. The rules have applied since 2 August 2026, and the last transition period, for marking generated content, ended on 2 December 2026.
published: 2026-12-26
updated: 2026-12-26
service: ai-act-service
checker: ai-act-checker
related: roles, biometrics
closing: SenecAI Compliance reviews chatbots and AI-generated content against Article 50, and helps implement notices, labels and vendor clauses.
---
## What are the four transparency duties? {#duties}

| Situation | Who must act | What they must do | Main exceptions |
|---|---|---|---|
| An AI system talks directly to people, Article 50(1) | Provider | Design it so that people are informed they are dealing with AI | It is obvious to a reasonably well-informed, observant and circumspect person |
| An AI system generates or manipulates audio, images, video or text, Article 50(2) | Provider | Mark the output in a machine-readable format so that it can be detected as artificial | Assistive standard editing, or no substantial change to the input |
| An emotion recognition or biometric categorisation system is used on people, Article 50(3) | Deployer | Inform the people exposed to it | Uses permitted by law to detect or investigate crime |
| A deepfake is shown, or AI text on matters of public interest is published, Article 50(4) | Deployer | Disclose that the content is AI-generated or manipulated | For text: human review or editorial control, with someone holding editorial responsibility |

In all four cases, the information must be clear, distinguishable and accessible, and must be given at the latest at the first interaction or exposure (Article 50(5)).

These duties apply regardless of risk level. A high-risk system can have to meet them as well.

## Does your chatbot need a notice? {#chatbots}

Almost always. The Commission's final guidelines of 20 July 2026 list customer support and e-commerce chatbots, voice assistants and AI agents among the systems covered.

The duty is on the provider, which is not always your software vendor. If you have a chatbot built on someone else's model and put it into service under your own name, you may be the provider yourself. Our guide on [providers and deployers](@roles) explains the test.

If you buy a chatbot, check that the notice exists and that your settings do not hide it. A sentence at the start of the conversation is usually enough, for example: "You are chatting with an AI assistant." Giving the bot a human name and photo makes a clear notice more important.

## When does an image or video need a label? {#deepfakes}

There are two different layers.

1. **Machine-readable marking** is the provider's job, for every generated image, video, audio file or text. People may not see it. If you only use the tool, do not strip it out.
2. **A visible label** is the deployer's job, but only for deepfakes.

A deepfake is AI-generated or manipulated image, audio or video content that resembles existing persons, objects, places, entities or events and would falsely appear authentic or truthful to a person (Article 3(60)). It does not have to show a person. The guidelines count consumer goods among the "objects".

Ask three questions about each image:

- Does it closely resemble something or someone that exists?
- Could a viewer believe it is a real photograph?
- Does the context make it plain that it is not?

An abstract illustration is not a deepfake. A realistic image of a real product in a room that never existed needs an assessment. The guidelines treat this as a case-by-case question, and intention to deceive is not required. If you are unsure, a short label such as "Image created with AI" is a low-cost answer.

The lighter regime for evidently artistic, creative, satirical or fictional works still requires disclosure, in a way that does not spoil the work.

## Does AI-written text need a label? {#text}

Only when it is published to inform the public on matters of public interest, and only if nobody has reviewed it and taken editorial responsibility.

The guidelines place product descriptions and advertising outside this rule, but they make an exception for claims about matters such as health, consumer safety or sustainability. They also say that a superficial grammar check does not count as human review. If you rely on the exception, keep a record of who reviewed the text.

## Who is responsible when an agency makes the content? {#agencies}

According to the guidelines, a company that only commissions an advert, without deciding or controlling how the agency uses AI, is not the deployer. The agency is. If your own team generates the content, or directs how AI is used, you are the deployer. Individual employees and freelancers working under your control are not separate deployers.

## Example: an online furniture shop {#example}

::: Illustrative example. The company is fictional.

An online furniture shop uses AI in four places.

| Use | Likely position |
|---|---|
| Support chatbot | Customers must be told it is AI. This is a provider duty, so the shop should secure it in the vendor contract. |
| AI-generated room photos | The image tool's provider must mark the output in machine-readable form. The shop checks whether the images could pass as real and need a deepfake label. |
| Grammar correction of product texts | Outside the marking duty |
| AI-written product descriptions | Normally outside the public-interest text rule |

:::

One caution about the last row: if a description claims that a sofa is flame-resistant or made from recycled material, a person should check it. The guidelines treat safety and sustainability claims differently, and consumer law prohibits misleading claims in any case.

## When do the rules apply? {#dates}

| Rule | Applies from |
|---|---|
| Article 50, general date | 2 August 2026 |
| Marking under Article 50(2), for systems first placed on the market from 2 August 2026 | 2 August 2026 |
| Marking under Article 50(2), for systems already on the market before 2 August 2026 | 2 December 2026 |

The later date was a transition period for existing systems only (Article 111(4)). It did not postpone the chatbot or deepfake duties.

Breaches can cost up to EUR 15 million or 3% of worldwide turnover, whichever is higher, and whichever is lower for SMEs (Article 99).

## Is there an official standard to follow? {#code}

The Commission published a voluntary Code of Practice on transparency of AI-generated content on 10 June 2026. It covers marking by providers and labelling by deployers. Signing is optional, but a company that does not follow it must be able to show that its own measures are equally adequate.

## What to do next {#next-steps}

1. List every chatbot, voice agent and tool that generates text, images, audio or video.
2. For each one, decide whether you are the provider or the deployer.
3. Open each chatbot as a customer would, and check that the notice appears before or at the first message.
4. Ask image, video and text vendors to confirm in writing how they mark output.
5. Write a one-page rule for your marketing team: what needs a label, what the label says and who decides.
6. Record who reviews AI-written articles on public matters.

## Sources {#sources}

- [Regulation (EU) 2024/1689 (AI Act), consolidated version of 27 July 2026](%aia): Articles 3(60), 50, 99, 111(4) and 113
- [Commission guidelines on transparency obligations](%t50) (final, 20 July 2026, not legally binding)
- [Code of Practice on transparency of AI-generated content](%code) (final, 10 June 2026, voluntary)
