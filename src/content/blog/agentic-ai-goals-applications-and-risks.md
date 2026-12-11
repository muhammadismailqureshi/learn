---
title: 'Agentic AI: How Systems That Pursue Goals Are Changing Work'
description: 'How agentic AI systems break tasks into steps, call tools and act with limited oversight, where they are being deployed, and the cost, accountability and security issues involved.'
pubDate: 2026-12-11
category: 'AI'
---

Software has traditionally waited for instructions. Agentic AI systems are different: they are given a goal and work through the steps themselves, calling tools, reading live data and adjusting when something fails. The shift changes what these systems can do, and what their operators must take responsibility for.

## Overview

Agentic AI refers to systems that pursue an objective through a sequence of actions rather than producing a single response. They are typically built on [large language models](/learning/courses/ai-essentials/large-language-models-and-generative-ai/) and given access to tools, memory and permissions. Instead of answering a question, an agent plans, acts, observes the result and continues until the task is complete or it stops for human approval.

This is a meaningful step beyond the prompt-and-response pattern. For the foundations, see [what is artificial intelligence](/learning/courses/ai-essentials/what-is-artificial-intelligence/) and [how machine learning works](/learning/courses/ai-essentials/how-machine-learning-works/).

## How agents differ from chatbots

A chatbot produces an output. An agent produces a **path**. The practical difference shows up in ordinary tasks. Asked to plan a trip, a chatbot suggests an itinerary. An agent can check calendars, compare prices, and — if authorised — complete the booking.

That capability is why agentic systems are spreading quickly into software development, enterprise workflows, customer service and public services, and why their risks are different in kind. A chatbot that gets something wrong gives a bad answer. An agent that gets something wrong takes a bad action, sometimes many times, sometimes overnight.

## Main applications

### Software development

Agents can read a codebase, propose changes, run tests, open pull requests and iterate on failures. They are most effective on well-scoped tasks with clear success criteria.

### Enterprise workflows

Multi-step processes such as invoice handling, procurement, compliance checks and data reconciliation are natural targets. Agents read documents, call internal APIs, and update records within defined permissions.

### Customer service

Agents can resolve routine requests end to end — updating an address, processing a return, rescheduling an appointment — rather than handing the user a link.

### Public services

Some governments are using agents to anticipate needs and initiate services proactively, rather than waiting for citizens to submit applications. The design goal in these programmes is fewer forms, not faster form processing.

### Research and analysis

Agents can gather sources, run analyses, and produce structured drafts. Outputs still need review, but the time spent on mechanical work falls.

## Potential benefits

- Time saved on multi-step tasks that previously needed a person at each step
- Consistency in routine processes
- Continuous operation outside working hours
- Faster handling of routine cases, freeing people for judgement-heavy work

## Risks and challenges

### Cost and unclear value

Agents can be expensive to run at scale, and their value is often harder to measure than a single chatbot interaction. Analyst estimates suggest a large share of agentic projects will be cancelled before delivering their intended benefit, usually because the case was never clearly defined.

### Accountability and oversight

When a system takes a sequence of actions, it becomes harder to attribute a bad outcome to a specific step or person. Clear decision boundaries — which actions require human approval, which are logged, which are reversible — are essential.

### Security

Agents that read untrusted content and call tools are exposed to **prompt injection** and misuse of the tools they have been given. Least-privilege permissions and sandboxing matter more here than in almost any other AI deployment.

### Observability

Traditional monitoring tools were not built to detect plausible but incorrect behaviour. Agents need logging of every tool call, input and decision, and they need to fail in ways that are visible.

### Over-trust

Users may accept an agent's actions without checking them, especially when the output looks confident. Human oversight only works if the human is genuinely in a position to review.

## What good practice looks like

1. **Clear scope** with measurable benefit, before deployment
2. **Least-privilege permissions** for every tool the agent can use
3. **Human approval** for high-risk or irreversible actions
4. **Observability and audit logs** covering every step
5. **Independent evaluation** and ongoing monitoring after deployment
6. **Reversibility** — the ability to undo, not just to block
7. **Transparency** with users when an agent is acting on their behalf

## Tips for teams getting started

- Start with narrow, reversible tasks where success is easy to verify.
- Measure cost per completed task, not cost per model call.
- Log every tool call before granting write access.
- Design for how the agent fails, not just how it succeeds.
- Keep a person in the loop wherever the cost of a mistake is high.

## The future

Likely developments include better tool use, more capable open-weight models, stronger regulation of high-risk deployments, and emerging protocols for agents to cooperate with each other. The limiting factor for most organisations is unlikely to be capability; it will be governance.

## Frequently asked questions

### What is the difference between an AI chatbot and an AI agent?

A chatbot generates a response. An agent takes actions toward a goal — calling tools, reading data, and continuing until the task is done or it stops for review.

### Are AI agents safe to use in business?

They can be, within defined permissions, audit logs and human approval for high-risk actions. Without those controls, the risks of cost, security and accountability are considerable.

### Will AI agents replace jobs?

They are more likely to change tasks within roles than to replace whole roles. The work of specifying, supervising and correcting agents becomes more important, not less.

## Key takeaways

- Agentic AI systems pursue goals through sequences of actions, not just answers.
- Benefits include time savings and consistency, but cost, accountability and security must be managed.
- Governance, not capability, is the limiting factor for most deployments.

## Further reading

See resources from the OECD on competition and agentic AI, Gartner's 2026 Hype Cycle for Artificial Intelligence, and the Menlo Ventures 2026 State of Enterprise AI report.