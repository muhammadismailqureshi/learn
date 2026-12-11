---
title: 'AI Learns the Language of Biology: General Models Rival Protein Specialists'
description: 'ChatGPT and Claude are predicting and designing proteins without being trained for it, matching specialised tools. What the findings show, why they are debated, and the biosecurity questions they raise.'
pubDate: 2026-12-11
category: 'AI'
---

For years, the working assumption in computational biology was that protein design required specialist tools. AlphaFold predicts structures; protein language models such as Meta’s ESM-2 learn evolutionary patterns from sequence data; a separate ecosystem of models translates designs into lab-validated sequences. General-purpose chatbots, by contrast, were assumed to know nothing useful about the language of proteins.

Two blog posts in late 2026 challenged that assumption. General-purpose models, trained on text and code, turned out to have absorbed enough protein sequence data to rival the specialists — without anyone explicitly teaching them biology.

## Overview

The protein alphabet is deceptively simple: twenty standard amino acids, each with distinct chemical properties. The difficulty lies in how they link up and fold into three-dimensional shapes that determine what a protein does. Predicting a structure from a sequence, or designing a sequence that folds into a desired shape, has been the central problem of the field since AlphaFold2 made structural prediction routine in 2020.

Specialised models solved this by training on vast curated protein databases. General-purpose large language models were trained on something much broader: the open internet. The question researchers have now asked is whether that broader training incidentally captured enough protein data to matter.

## Main developments

### Claude predicts unseen protein sequences

In early November 2026, Xinming Tu at the AI biology company Phylo, working with Leo Chen at Harvard Medical School, assembled nearly **670 obscure proteins** from bacteria and archaea — microbial branches deliberately chosen because they had no solved structures, no close relatives in public databases, and fewer than three scientific papers mentioning their families.

The team fed multiple AI models the beginning of each protein sequence and asked them to predict the next amino acid, then repeated the test on scrambled versions. A model that had grasped real biological patterns should perform better on genuine proteins than on shuffled ones.

**Claude Fable 5.2 correctly predicted the next amino acid 54% of the time on real proteins, against 9% on shuffled sequences.** It beat several dedicated protein language models out of the box. When tested on 56 proteins first published in August 2026 — after the model’s assumed training cutoff — it still predicted their sequences, suggesting it had learned patterns shared across protein families rather than memorising individual examples.

### GPT-6 designs new proteins

OpenAI’s experiments went further, from prediction to design. Its GPT-6 models were asked to design **minibinders** — small proteins that attach to specific targets — against five proteins involved in cancer, nerve growth and inflammation.

Of 322 designs synthesised, roughly **11% bound to their intended targets** in laboratory tests. In a separate test, the AI redesigned minibinders to preserve their shape with the original sequences withheld; for binders targeting MDM2, a cancer-related protein, **85% retained binding activity**, often with substantially different sequences. That suggests the model was finding alternative solutions rather than reproducing what it had seen.

OpenAI described the work as “an early step toward programmable molecular design”. The team also noted that the models lagged far behind specialist tools at predicting final three-dimensional structure.

## Why this matters

### One model instead of many

The practical promise is simplicity. Instead of juggling a collection of specialised systems, a scientist might one day describe a desired biological function in ordinary language and have a single model propose proteins that fit. That is a different workflow from the current pipeline of separate structure-prediction, design and validation tools.

### Lower barrier to entry

Licensing frontier biological AI models often carries a substantial price tag, putting them out of reach for smaller research groups. General-purpose models are already widely accessible. If they can perform even part of the design work, the cost of entry to protein engineering falls.

### Unexpected capability

The findings are also a data point about what large language models learn incidentally. Neither Anthropic nor OpenAI set out to build a protein model. The capability appears to have emerged from exposure to protein sequence data in the training corpus — a reminder that benchmark performance does not capture everything a model has absorbed.

## Risks and challenges

### Generalisation versus remixing

The central scientific debate is whether the models are truly generalising beyond their training data or simply remixing what they have seen. The August 2026 test set is evidence for generalisation, but it is one experiment. Protein engineers are actively contesting the interpretation.

### Prediction is not design

Predicting amino acids in existing proteins is a long way from engineering new ones. And binding is only the first step: a molecule that grabs its target may not trigger the desired downstream response, let alone succeed clinically. The models are far from ready to run an autonomous design pipeline.

### Biosecurity

Unlike specialist tools, general-purpose models are already in everyone’s pocket. That accessibility is a benefit for legitimate research and a concern for misuse. The same capability that helps a small lab design a therapeutic could, in principle, be directed at harmful targets. Neither the Phylo team nor OpenAI has published a full biosecurity assessment alongside the technical results.

### Validation bottleneck

Even as AI design accelerates, laboratory validation remains slow and expensive. If model output outpaces the capacity to test it, the field accumulates plausible designs with unknown real-world behaviour.

## What good practice looks like

1. **Publish methods and data** so findings can be independently examined, as both teams did
2. **Test on post-cutoff data** to distinguish generalisation from memorisation
3. **Report negative results** — structure prediction lagging specialists is as informative as design succeeding
4. **Pair capability releases with biosecurity assessment**, not as an afterthought
5. **Keep humans in the validation loop**; binding is not efficacy
6. **Be explicit about what was and was not demonstrated** in public communication

## Tips for readers

- Treat “AI designs proteins” claims carefully: the gap between a binding molecule and a drug is enormous.
- Distinguish prediction of existing sequences from design of new ones; they are different achievements.
- Watch for biosecurity discussion alongside capability announcements. Its absence is itself information.
- The debate among protein engineers is the signal, not the headline. Generalisation versus remixing is unresolved.

## The future

If validated and built upon, the next phase could see general-purpose models used as front-end design tools, with specialist models handling structure verification and laboratory teams handling validation. That hybrid workflow is more plausible than a single model replacing the ecosystem.

The deeper question is what else general-purpose models have quietly learned. Protein sequences are one incidental capability. The same logic suggests others may exist, undiscovered because no one has thought to test for them — which is both the promise and the governance problem of very large training corpora.

## Frequently asked questions

### Were ChatGPT and Claude trained on proteins?

Not deliberately. The evidence suggests they absorbed protein sequence data present in their broad training corpora, which gave them an unexpected grasp of biological patterns.

### Can general AI models replace AlphaFold?

No. The models lagged far behind specialist tools at predicting final three-dimensional structure. Their value is in sequence prediction and early-stage design, not structural accuracy.

### Is this a biosecurity risk?

It is a recognised concern. General-purpose models are widely accessible, which makes misuse easier to attempt than with specialist systems. Both teams published their methods, but neither released a full biosecurity assessment.

### Did the AI actually create new proteins?

OpenAI’s models proposed designs, a fraction of which bound their targets in laboratory tests. That is a proof of concept, not a validated therapeutic.

## Key takeaways

- General-purpose models predicted protein sequences and designed binders without task-specific training.
- Claude beat several specialist protein models at next-amino-acid prediction, including on post-cutoff data.
- GPT-6 designs bound their targets in roughly 11% of lab tests, with 85% retention in one redesign task.
- The models remain far behind specialists at 3D structure prediction.
- Generalisation versus remixing, and biosecurity, are the open questions.

## Further reading

See Xinming Tu’s Phylo blog post on Claude and protein sequences, OpenAI’s technical paper on GPT-6 protein design capabilities, and Shelly Fan’s coverage in *Singularity Hub*.