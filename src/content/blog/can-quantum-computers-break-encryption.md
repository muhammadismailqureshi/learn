---
title: 'Can Quantum Computers Break Encryption? What You Need to Know'
description: 'How quantum computers threaten today''s encryption, what "harvest now, decrypt later" means, and how post-quantum cryptography is preparing for it.'
pubDate: 2026-11-30
category: 'Technology'
---

One of the most common questions about quantum computing is whether it will break the encryption that protects online banking, messaging and websites. The honest answer is: **in the future, probably some of it, and the world is already preparing.** Here is what is actually at risk and what is being done.

## How today's encryption works

When you open a secure website, your browser uses public-key cryptography to set up a protected connection. Widely used systems such as **RSA** and **elliptic-curve cryptography** are safe because certain maths problems, like factoring a very large number, are practically impossible for ordinary computers to solve in a reasonable time.

## Shor's algorithm

In 1994, mathematician Peter Shor described a quantum algorithm that can factor large numbers and solve related problems efficiently. A large, reliable quantum computer running Shor's algorithm could break RSA and elliptic-curve cryptography.

The key words are **large** and **reliable**. Breaking real-world encryption is expected to need a quantum computer with enough error-corrected qubits, far beyond the small, noisy machines that exist today. Estimates of when this might happen vary, and nobody can give a firm date.

## What about other kinds of encryption?

- **Symmetric encryption** (such as AES, used to encrypt the data itself) is affected much less. Grover's algorithm gives a quantum computer only a modest speed-up when searching for keys. Using longer keys, such as AES-256, is considered a strong defence.
- **Hash functions** are similarly affected only modestly.
- **Public-key systems** (RSA, Diffie-Hellman, elliptic curves) are the ones at real risk.

## "Harvest now, decrypt later"

Even if a powerful quantum computer is years away, there is a risk today. An attacker can record encrypted traffic now and store it, then decrypt it later when quantum computers become available. This matters most for information that must stay secret for a long time, such as government, medical or legal records. It is the main reason organisations are acting early.

## Post-quantum cryptography

The solution does not require quantum hardware. **Post-quantum cryptography** (PQC) uses new maths problems that are believed to be hard for both ordinary and quantum computers, and it runs on normal devices.

In August 2024, the US National Institute of Standards and Technology (NIST) published its first finalised post-quantum standards:

- **ML-KEM** (FIPS 203) for establishing shared secret keys
- **ML-DSA** (FIPS 204) for digital signatures
- **SLH-DSA** (FIPS 205) for hash-based digital signatures

Major software, browsers and cloud providers have been adding support for these algorithms.

## What should you do?

**As an everyday user:**
- Keep your phone, browser and apps updated. Security updates will bring post-quantum protection automatically.
- Use reputable services that publish their security roadmaps.

**As a business or developer:**
- Make a list of where you use public-key cryptography, including websites, VPNs, certificates and stored data.
- Prioritise data that must stay confidential for many years.
- Choose software and libraries that support NIST's post-quantum standards, and plan to switch when your vendors offer it.

## Should you panic?

No. Breaking encryption is not something a quantum computer can do today, and the migration to safer algorithms is underway. The goal is to finish the upgrade before the risk becomes real, not after. To understand why quantum computers are hard to build in the first place, read [what quantum computing is](/learning/courses/quantum-computing-basics/what-is-quantum-computing/).

## Key takeaways

- Shor's algorithm could break RSA and elliptic-curve encryption on a large, error-corrected quantum computer.
- Symmetric encryption with long keys remains strong.
- "Harvest now, decrypt later" is the reason to prepare early.
- NIST has published post-quantum standards, and the transition has begun.
