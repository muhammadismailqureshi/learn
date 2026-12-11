---
title: 'Quantum Computing’s Commercial Turn: Google’s MIT Deployment and the Race to Useful Machines'
description: 'Google is installing its first commercial quantum computer at MIT, IBM is projecting billions in quantum revenue, and error-correction research is hitting milestones. What the shift from lab to instrument means.'
pubDate: 2026-12-11
category: 'Technology'
---

For two decades, quantum computing has been described as a technology that will matter in ten years. In December 2026, that timeline began to compress. Google announced its first commercial on-premises quantum computer, to be installed at MIT. IBM projected that its quantum business could reach $30 billion in annual revenue within a decade. And researchers in China demonstrated a complete set of fault-tolerant logical operations on a superconducting chip — the kind of result that turns a laboratory curiosity into an engineering roadmap.

## Overview

Quantum computing uses the properties of quantum mechanics — superposition and entanglement — to perform certain calculations that are impractical for classical machines. The field has been held back less by theory than by error: quantum bits are fragile, and the noise in real hardware has limited what can be computed reliably.

2026 has been the year that the industry began to talk less about qubit counts and more about **error correction, deployment and revenue**. The Google–MIT agreement is significant not because it is the fastest machine ever built, but because it is the first time a major quantum system will be installed as a **shared scientific instrument** on a university campus, rather than accessed remotely through a cloud API. For the technical background, see [what is quantum computing](/learning/courses/quantum-computing-basics/what-is-quantum-computing/) and [qubits, superposition and entanglement explained](/learning/courses/quantum-computing-basics/qubits-superposition-entanglement-explained/).

## Main developments

### Google’s first commercial on-premises deployment

Google Quantum AI will build, deploy and operate a superconducting quantum computer at MIT’s new Quantum Systems Laboratory in Cambridge, Massachusetts. The agreement is multi-year and commercial: MIT is purchasing dedicated access to the system, and Google will handle installation, operation and maintenance. Installation is scheduled to begin in 2027, with the facility expected to come online around 2028.

The system will use Google’s newest available superconducting processor, with scope for future hardware upgrades. It will be available to MIT researchers, approved partner institutions and authorised third-party users. The work will focus on quantum error correction, new algorithms, and problems in chemistry, materials science and biology that are beyond the reach of classical supercomputers.

“Quantum computing is not something happening in a distant or hypothetical future. For Google Quantum AI, it is becoming a measurable reality now,” said James Manyika, Google’s senior vice president for Research, Labs, Technology and Society.

### IBM’s revenue projection

On its 2026 Quantum Day, IBM projected that its quantum business could reach close to **$5 billion in annual bookings by 2030**, and scale to a potential **$30 billion in annual revenue within ten years**. That is a forecast, not a contract, but it signals that the company now expects quantum to become a commercial line of business rather than a research programme with a distant payoff.

### Error correction moves from storage to computation

The technical story behind those commercial claims is error correction. A team at the University of Science and Technology of China, working with Tsinghua University, used the 107-qubit superconducting processor “Zuchongzhi 3.2” to demonstrate a reusable set of fault-tolerant logical operations on a surface code. The results were published in *Science*.

The significance is that the experiment moved beyond protecting a logical qubit from noise — “storing” quantum information — to performing a full set of logical Clifford gates on it: preparation, measurement, logical CNOT, Hadamard and phase gates. Surface codes are the most mature error-correction scheme, but they had previously constrained which logical gates could be implemented directly. The team’s approach compiles the operations into modular instructions that can be executed on a fixed chip layout, which is the kind of engineering blueprint a general-purpose fault-tolerant machine will need.

### National programmes and investment

The UK government announced £140 million for eleven companies building and testing quantum computers, as the first step in a programme that could include up to £1 billion for public procurement of large-scale systems beyond 2030. The stated goal is to move quantum out of the laboratory and into drug discovery, advanced materials and other economically significant applications.

## Potential benefits

- **Chemistry and materials:** simulating molecular behaviour that is intractable for classical computers, with potential applications in drug discovery, catalysts and battery materials
- **Optimisation:** solving scheduling, logistics and financial modelling problems that grow exponentially for classical hardware
- **Cryptography:** the same capability that threatens current encryption also drives the push toward post-quantum security, which is already reshaping infrastructure planning. See [can quantum computers break encryption](/learning/courses/quantum-computing-basics/can-quantum-computers-break-encryption/)
- **Scientific training:** on-campus systems give students and researchers hands-on access to hardware, rather than treating quantum as a remote abstraction

## Risks and challenges

### The gap between milestone and utility

Demonstrating logical gates is not the same as demonstrating **quantum advantage** on a commercially useful problem. The industry still has to show that error-corrected machines can outperform classical computers on tasks that matter outside a physics paper.

### Cost and access

On-premises systems are expensive to build, cool and maintain. The Google–MIT model — a commercial agreement with a well-resourced institution — may not translate to smaller universities or companies in developing economies. Cloud access was supposed to democratise quantum; dedicated hardware could concentrate it.

### Hype and timelines

Quantum has a long history of optimistic deadlines. The commercial framing from IBM and Google is a signal of confidence, but revenue projections are not the same as deployed, useful machines. The risk is that a genuine technical milestone is read as a finished product.

### Talent and supply chain

Building and operating a superconducting quantum system requires specialised cryogenics, fabrication and control engineering. The number of people who can do this work is small, and the supply chain for components is concentrated.

### Security transition

Progress in quantum computing accelerates the urgency of migrating to post-quantum cryptography. That is a benefit in the long run, but it is also a cost and a coordination problem for every organisation with long-lived systems.

## What good practice looks like

1. **Define the problem before the hardware.** Quantum projects should start from a computational bottleneck, not from a desire to use quantum.
2. **Benchmark against classical alternatives.** A quantum result is only meaningful relative to the best classical method available.
3. **Invest in error correction, not just qubit count.** Logical qubits and gate fidelity matter more than raw physical qubits.
4. **Plan for hybrid workflows.** Near-term systems will work alongside classical computers, not replace them.
5. **Treat post-quantum migration as urgent.** Long-lived systems deployed today may need to resist quantum attacks before they are retired.
6. **Build the workforce.** On-campus systems like MIT’s are as much about training as about research.

## Tips for organisations

- Ask vendors for **logical qubit** specifications and error rates, not just physical qubit counts.
- Run a classical baseline before committing to a quantum pilot.
- Separate near-term experiments from long-term infrastructure bets.
- Start post-quantum cryptography planning now, especially for systems with a lifespan beyond 2030.
- Watch error-correction results, not announcement dates.

## The future

The next phase will be defined by three questions. Can error-corrected machines scale to hundreds or thousands of logical qubits? Can they solve a problem that classical machines cannot? And can access be broadened beyond a handful of well-funded institutions?

The Google–MIT deployment and the Chinese error-correction result suggest that the technical trajectory is real. The commercial trajectory is less certain. The industry has moved from “is this possible?” to “who gets to use it, and for what?” — which is a more interesting question, and a harder one.

## Frequently asked questions

### Is Google’s quantum computer at MIT available to the public?

No. It is a dedicated system for MIT researchers, approved partners and authorised third-party users under a commercial agreement. General access will remain through cloud platforms.

### What is the difference between a physical and a logical qubit?

A physical qubit is the raw hardware element, and it is noisy. A logical qubit is encoded across many physical qubits with error correction, so it can store and process information reliably. Useful quantum computing depends on logical qubits.

### Does this mean quantum computers will replace classical computers?

No. Quantum computers are expected to be specialised accelerators for particular classes of problem, used alongside classical systems.

### Is quantum computing a threat to encryption today?

Not immediately, but the timeline is uncertain. The practical response — migrating to post-quantum cryptography — is already under way in government and industry.

## Key takeaways

- Google will install its first commercial on-premises quantum computer at MIT, with installation starting in 2027 and operation expected around 2028.
- IBM projects up to $30 billion in annual quantum revenue within a decade.
- Chinese researchers demonstrated a full set of fault-tolerant logical operations on a superconducting chip, published in *Science*.
- The field is shifting from qubit counts to error correction, deployment and commercial models.
- The remaining challenges are utility, access and cost, not just technical feasibility.

## Further reading

See Google’s announcement of the MIT Quantum Systems Laboratory deployment, MIT’s facility announcement, IBM’s 2026 Quantum Day projections, the *Science* paper from the USTC team on surface-code logical operations, and the UK government’s quantum investment programme.