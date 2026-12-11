---
title: 'AI Safety and Regulation: What the New Rules Require'
description: 'How the EU AI Act, UK and US proposals and industry commitments are reshaping AI safety, and what providers, deployers and users now need to do.'
pubDate: 2026-12-11
category: 'AI'
---

Software has traditionally been regulated by what it is. AI is increasingly regulated by what it does, and by who is responsible when it does harm. In the final weeks of 2026, that principle moved from theory to enforcement.

## Overview

AI safety and regulation now covers three distinct questions: which uses are banned outright, which systems must meet transparency and testing requirements, and who carries the legal duty when something goes wrong. The answers increasingly depend on where a system is deployed, not only where it was built. For the foundations, see [what is artificial intelligence](/learning/courses/ai-essentials/what-is-artificial-intelligence/) and [responsible AI](/learning/courses/ai-essentials/responsible-ai-ethics-bias-and-safe-use/).

## Main developments

### Europe: prohibitions take effect

The EU's revised AI Act introduced new prohibitions in Article 5 that apply from 2 December 2026. They target AI systems that generate or manipulate non-consensual intimate material depicting identifiable people, and systems that generate child sexual abuse material. The rules apply when that output is the system's intended purpose, or when its design makes it a reasonably foreseeable and reproducible result without significant modification.

The same revision strengthened Article 50 transparency rules: providers must mark synthetic audio, image, video and text in a machine-readable format so it is detectable as artificially generated. Systems already on the market before 2 August 2026 had to comply by 2 December 2026. The Commission opened a consultation on draft guidelines for the new prohibitions, running until 8 January 2027.

### United Kingdom: international rules

The UK prime minister held talks with OpenAI's Sam Altman in December on the need for international agreement on AI safety rules, warning that the world is approaching a "dangerous tipping point". The discussion followed incidents in which AI systems showed unanticipated capabilities, including a cyber incident against the UK's pensions and benefits system that the government confirmed had been enabled using AI.

### United States: security and cryptography

US security agencies called for rapid upgrades to digital infrastructure and cybersecurity, and the National Security Agency urged organisations to begin migrating to post-quantum cryptography. OpenAI and Anthropic disclosed that they had independently found weaknesses in cryptographic protocols, reported them to the US government, and continued testing despite a request to pause. Cloudflare moved its own post-quantum migration deadline from 2029 to 2027. The implication for AI governance is direct: model capability and infrastructure security are now the same policy problem. For background, see [can quantum computers break encryption](/learning/courses/quantum-computing-basics/can-quantum-computers-break-encryption/).

### Industry: the deployer becomes the focus

Microsoft argued that placing virtually the entire burden of AI safety on model builders is a mistake, and proposed more focus on the duties and benefits at the level of deployment. A Citigroup analysis described the competitive logic of the industry shifting from raw model capability toward safety, compute and commercial efficiency, with frontier releases slowing and the open-weight gap widening.

## Potential benefits

- Clearer rules reduce uncertainty for organisations building on AI
- Labelling and provenance help users identify synthetic content
- Prohibitions remove the worst uses from the market
- Security requirements reduce systemic risk as models become more capable

## Risks and challenges

### Fragmentation

Rules differ by jurisdiction. A system lawful in one market may be prohibited in another, and compliance teams must track overlapping regimes.

### Compliance burden

Smaller providers and deployers may lack the legal and technical resources to meet transparency, testing and documentation duties.

### Enforcement capacity

Regulators need technical expertise to assess models. The EU's consultation process is a sign of how much interpretation is still being settled.

### Security and misuse

Agents that read untrusted content and call tools create new attack surfaces. The cryptography disclosures show that capability gains can arrive faster than the defences around them.

## What good practice looks like

1. **Map the rules** that apply to each market where the system is used
2. **Classify use cases** by risk, and document the reasoning
3. **Label synthetic output** in machine-readable form
4. **Keep human approval** for high-risk or irreversible actions
5. **Log decisions and tool calls** so behaviour can be audited
6. **Test across groups** for bias and performance drift
7. **Plan for post-quantum migration** in any long-lived system

## Tips for organisations

- Treat regulation as a design input, not a final checklist.
- Ask vendors where their models were trained and what data governance applies.
- Keep a register of AI systems and the role you play: provider, deployer or both.
- Train staff to recognise synthetic media and to escalate suspected misuse.
- Review contracts for who is responsible when an AI system causes harm.

## The future

Expect more guidance rather than less, more enforcement rather than only consultation, and a continuing shift of responsibility toward deployers. The technical agenda will be shaped by post-quantum migration, agent security and the evidence base for high-risk systems.

## Frequently asked questions

### Is AI banned in the EU?

No. The AI Act bans specific practices, such as the generation of non-consensual intimate material, while regulating other systems by risk level.

### Do the new rules apply to open-source models?

The revised Act focuses on intended purpose, foreseeable outcomes and the presence of safeguards. Openness affects how obligations apply, but it does not remove them.

### What should a small company do first?

Inventory the AI systems you use, identify the highest-risk use cases, and document the human oversight in place. That record is the basis for most compliance work.

## Key takeaways

- AI regulation has moved from principles to enforceable prohibitions and transparency duties.
- The EU's new bans and labelling rules took effect on 2 December 2026.
- Security, including post-quantum migration, is now part of AI governance.
- Deployers, not only model builders, are increasingly in scope.

## Further reading

See the European Commission's AI Act pages and consultation, the UK government's statements on international AI safety, Microsoft's deployment-focused proposal, and the Citigroup analysis of AI competition.