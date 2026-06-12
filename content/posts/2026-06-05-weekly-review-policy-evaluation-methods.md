---
title: "Weekly Review: Methods for Policy Evaluation"
date: "2026-06-05"
frequency: "weekly"
excerpt: "A roundtable of approaches I've been using this week to evaluate program impact, with notes on tradeoffs."
tags: ["econometrics", "policy", "methods"]
---

This week I spent most of my consulting time helping a client design an evaluation framework for a workforce training program. Here's a summary of the approaches we considered.

## Difference-in-Differences

Still the workhorse for many program evaluations. Works well when:

1. There is a clear pre/post period for both treatment and control groups.
2. The parallel trends assumption is plausible and can be tested with pre-period data.
3. Treatment timing is not staggered in a way that introduces bias (see recent literature on staggered DiD).

## Synthetic Control

Useful when there is a single treated unit (e.g., one state or region) and many potential donor units. We used this approach to construct a counterfactual for a state-level minimum wage change.

## Regression Discontinuity

When eligibility for a program is determined by a clear threshold (e.g., income cutoff, test score), RDD can provide credible causal estimates near the cutoff — though external validity is limited to that local population.

## Takeaways

> The right method depends less on statistical sophistication and more on the institutional details of how the program was rolled out.

Next week, I'll write up a longer essay on how to communicate these results to non-technical stakeholders.
