# Model and content boundaries

All displayed experiment results come from `src/model.js`, copied to `dist/model.js` during the build. The demonstrations do not load or train a large neural network and are not replications of paper benchmarks.

| Object | Classification | Boundary |
| --- | --- | --- |
| Regression update, loss, derivatives | Computed | Full-batch gradient descent on five fixed teaching observations; double precision; training halts if loss exceeds 1e8 or is non-finite. |
| Observations and starting parameters | Assumed | Chosen for teaching and a known stable/unstable counterexample. No measured data or historical results. |
| Regression replay | Illustrative playback | Re-displays stored before/after snapshots; never applies a second update. |
| Memory signal | Computed / simplified | Product of the same scalar local derivative across N steps; gated comparison uses a fixed 0.99 path. Omits learned gates, nonlinear units and all other gradient paths. A real LSTM can still forget and can still suffer optimization problems. |
| Attention | Computed / simplified | One scaled dot-product head over five tokens; hand-set 2D query/key vectors; no learned embeddings, value aggregation, positional encoding or output network. Causal masking is real. Temperature is a teaching control. |
| Convolution | Computed / simplified | Valid cross-correlation (the convention commonly called convolution in CNNs), stride one, one channel, 3×3 kernel, no padding or activation. |

History dates use first public paper/report where available, with ranges and approximate dates preserved. Original work, later popularization and current releases have separate records. The article distinguishes mathematical antecedents, publication records, implementations, and later adoption. Original priority arguments remain accessible in the preserved archive. New material is a curated extension, not an exhaustive or automatically updated census. Source checks: 16 November 2026. Frontier model claims are attributed to their producers; no cross-model benchmark ranking is asserted.

The revised site is a static reading edition. Historical portraits are served from the original source, with attribution in the article and footer. Continuous text is readable without JavaScript; optional experiments mount within their related chapters. The recent-research chapter is distinguished from the reorganized historical account.

The expanded history is audited against IDSIA-22-22 v3 (2025) in [SOURCE-COVERAGE.md](SOURCE-COVERAGE.md). The full original annotated bibliography is reproduced under its CC BY-NC-SA 4.0 license. Attribution disputes and future scenarios retain the source author’s perspective; they are not presented as independent findings.
