---
title: "Synthetic data: AI increasingly trained on data it generated itself"
seoTitle: "Synthetic data: AI trained on data it generated itself"
seoDescription: "The web's supply of human-written text no longer satisfies the biggest models' appetite for data."
description: The web's supply of human-written text no longer satisfies the biggest models' appetite for data. The industry's answer is to generate the missing data with AI itself — a convenient fix that carries a risk rarely discussed.
pubDatetime: 2026-08-06T08:00:00Z
sources:
  - title: "AI models collapse when trained on recursively generated data"
    publisher: "Nature"
    url: "https://www.nature.com/articles/s41586-024-07566-y"
  - title: "Will we run out of data? Limits of LLM scaling based on human-generated data"
    publisher: "arXiv"
    url: "https://arxiv.org/abs/2211.04325"
  - title: "Is Model Collapse Inevitable? Breaking the Curse of Recursion by Accumulating Real and Synthetic Data"
    publisher: "arXiv"
    url: "https://arxiv.org/abs/2404.01413"
  - title: "Synthetic Data"
    publisher: "European Data Protection Supervisor"
    url: "https://www.edps.europa.eu/data-protection/technology-monitoring/techsonar/synthetic-data_en"
tags:
  - synthetic-data
  - machine-learning
  - privacy
draft: false
related:
  - world-model-ai-simulazione-2026
  - modelli-ai-on-device-2026
  - ai-act-obblighi-alto-rischio-2026
---

For years the recipe for a better model was simple: more data, pulled from the public web, written by actual people. The problem is that source isn't infinite, and for the largest models it's approaching its limits — not so much in raw volume as in data of sufficient quality on specific tasks, from verifiable mathematical reasoning to correct, well-documented code. The industry's answer has been to generate what's missing itself: use one model to produce examples, verify them where possible, and use them to train another. In just a few years, synthetic data has gone from a niche shortcut to a central component of many training pipelines.

<figure>
  <img
    src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80"
    alt="Columns of green code-style characters scrolling on a black background"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    No longer just text scraped from the web: increasingly, text generated specifically to teach another model.
  </figcaption>
</figure>

## Why it's more than a shortcut

The simplest use is filling a gap: if examples of a certain kind of reasoning or an uncommon programming language are scarce, generating them with a capable model is faster than waiting for someone to write and publish them online. But the more interesting use goes beyond patching holes.

- **Data that's verifiable by construction.** In domains like math or programming, a model can generate a problem together with its correct solution, automatically checked by running the code or verifying the proof. That's a quality hard to guarantee on data scraped from the web, where error is as common as correctness.
- **Coverage of rare cases.** Situations that rarely occur in reality — an unusual user interaction, a rare system failure — can be generated in sufficient quantity for training, something impossible if you wait for them to happen naturally often enough.
- **More privacy, but it has to be checked.** A synthetic dataset that reproduces the statistical properties of sensitive data — medical records, financial transactions — without containing any real record lets teams train and share models with a lower risk of exposing the people behind the original data. It isn't an automatic guarantee: some studies have managed to tell who was in the source data, and the European Data Protection Supervisor asks for a case-by-case assessment.

## The risk that grows quietly

The most discussed problem in the literature is model collapse: training a model predominantly on the output of another model, generation after generation, tends to amplify errors and narrow variety — like photocopying a photocopy, where each pass loses a bit of detail relative to the original. A model trained on low-quality synthetic data doesn't learn to become more capable, it learns to resemble itself more and more.

There's also a less technical but equally concrete problem: synthetic data inherits the biases of the model that generated it, often in amplified form. If the source model has a blind spot on a certain kind of reasoning or a certain group of people, that blind spot doesn't disappear in the synthetic data — it multiplies, because every generated example reflects it.

## What it takes to do this well

1. **Automatic verification wherever possible.** The domains where synthetic data works best are the ones where an output can be checked objectively — a test that passes, a proof that holds — not the ones where correctness is a matter of judgment.
2. **Blend, don't replace.** The most solid pipelines don't throw away real data in favor of synthetic data, they combine them, using synthetic data to fill specific gaps rather than as the primary base.
3. **Track provenance.** Knowing what fraction of a dataset is synthetic, and generated by which model, is becoming as important as knowing where web-scraped data came from — information that, in many cases today, simply isn't recorded.
4. **Deliberate diversity.** A model left free to generate examples tends to repeat the same surface patterns; it takes an explicit push toward variety, not just quantity.

> **Tip:** if you're evaluating a model or dataset and you're told a significant share of the data is "synthetic," the useful question isn't how much, but how it was verified. The difference between controlled synthetic data and synthetic data that's simply generated is, today, the difference between real improvement and noise that looks like progress.

## What to expect from here

Synthetic data isn't a passing trend: for certain tasks it's already the only practical source at sufficient scale. But its usefulness depends entirely on how much rigor goes into generating and verifying it — used carefully, it fills real gaps; used as a shortcut to avoid the work of data collection, it risks teaching models to become increasingly blurred versions of themselves.
