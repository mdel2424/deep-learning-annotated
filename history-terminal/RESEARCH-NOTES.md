# Research and editorial notes

Evidence cutoff: **16 November 2026**. Final layout and asset verification: **17 November 2026**.

This is a field-centered, independently researched continuation. It uses the dated, annotated format and credit-assignment framework of the [2015 survey](https://arxiv.org/abs/1404.7828), alongside the historical material in the [2022–2025 annotated history](https://people.idsia.ch/~juergen/deep-learning-history.html). It does not attribute the new selections or conclusions to the original author.

The main text follows mechanisms and evidence rather than commentary about an author. Names identify actual contributions; source attribution and disputed priority narratives remain accessible through citations and the preserved bibliography. Long-range hypotheses are labeled separately from empirical research.

The edition has 13 chapters, 56 subsections, 76 selected milestones, 66 selected reference sources, and the 705-record original annotated bibliography. First-public-report dates are distinguished from later conference, journal, or revised versions. Model cards are identified as producer reports. This is a selected history, not an exhaustive bibliography of all research through the cutoff.

## The 2015 framework and its continuation

| Thread | Restored foundation and researched continuation |
| --- | --- |
| Credit assignment | Event graphs, path depth, dynamic programming, and shared subproblems; adaptive optimizers, regularization, normalization, and residual paths. |
| Representation learning | Autoencoders, compression, pretraining, memory, and distillation; contrastive learning, masked prediction, multimodal transfer, and retrieval. |
| Sequence computation | Recurrent state and fast weights; soft attention, Transformers, sparse experts, selective state spaces, and memory-efficient execution. |
| Generative modeling | Variational and adversarial learning; denoising diffusion, latent spaces, flow matching, diffusion Transformers, and fast sampling. |
| Acting and search | Value learning, world models, subgoals, direct and compressed neural search; learned latent planning, meta-learning, tool use, and empirically evaluated code modification. |
| Neuroscience and systems | Biological modeling, spikes, sparse signaling, and compute costs; surrogate gradients, quantization, low-rank adaptation, and IO-aware attention. |
| Applications and evaluation | Visual recognition and sequence tasks; molecular structure/design, robot policies, formal proof, program search, and repository-level evaluation. |

## Primary sources for the added sections

Each section below links to the papers used in its synthesis. Detailed annotations are also rendered in the site’s reference list.

### 2015 framework: Events, paths, and the meaning of depth

- [Deep Learning in Neural Networks: An Overview](https://arxiv.org/abs/1404.7828) — Jürgen Schmidhuber, 2014–2015. Preprint revised October 2014; journal publication January 2015. Organizes learning by credit-assignment depth, supervision, and direct or compressed search.

### Recurring themes: Dynamic programming, representations, and compression

- [Deep Learning in Neural Networks: An Overview](https://arxiv.org/abs/1404.7828) — Jürgen Schmidhuber, 2014–2015. Preprint revised October 2014; journal publication January 2015. Organizes learning by credit-assignment depth, supervision, and direct or compressed search.

### 2016–: Learning on irregular domains

- [Convolutional Neural Networks on Graphs with Fast Localized Spectral Filtering](https://arxiv.org/abs/1606.09375) — Michaël Defferrard, Xavier Bresson & Pierre Vandergheynst, 2016. Localized spectral filters extend convolution to irregular graph domains.
- [Annotated History of Modern AI and Deep Learning](https://people.idsia.ch/~juergen/deep-learning-history.html) — Jürgen Schmidhuber, 2022–2025. Historical source and original annotated bibliography. Priority interpretations should be checked against the cited publication records.

### 2014–2019: Adaptive updates and decoupled weight decay

- [Deep Learning in Neural Networks: An Overview](https://arxiv.org/abs/1404.7828) — Jürgen Schmidhuber, 2014–2015. Preprint revised October 2014; journal publication January 2015. Organizes learning by credit-assignment depth, supervision, and direct or compressed search.
- [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980) — Diederik P. Kingma & Jimmy Ba, 2014–2015. Adaptive first- and second-moment estimates; December 2014 preprint, ICLR 2015.
- [Decoupled Weight Decay Regularization](https://arxiv.org/abs/1711.05101) — Ilya Loshchilov & Frank Hutter, 2017–2019. Separates weight decay from adaptive gradient updates; preprint 2017, ICLR 2019.
- [Improving neural networks by preventing co-adaptation of feature detectors](https://arxiv.org/abs/1207.0580) — Geoffrey E. Hinton et al., 2012. Randomly omitted feature detectors reduce overfitting in the reported experiments.

### 2015–2016: Normalizing activations for deeper learning

- [Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift](https://arxiv.org/abs/1502.03167) — Sergey Ioffe & Christian Szegedy, 2015. Mini-batch activation normalization. The proposed motivation and the observed training effect are different claims.
- [Layer Normalization](https://arxiv.org/abs/1607.06450) — Jimmy Lei Ba, Jamie Ryan Kiros & Geoffrey E. Hinton, 2016. Computes normalization statistics within one training case rather than across a mini-batch.

### 1987–2022: Autoencoders, contrastive objectives, and masked prediction

- [Deep Learning in Neural Networks: An Overview](https://arxiv.org/abs/1404.7828) — Jürgen Schmidhuber, 2014–2015. Preprint revised October 2014; journal publication January 2015. Organizes learning by credit-assignment depth, supervision, and direct or compressed search.
- [A Simple Framework for Contrastive Learning of Visual Representations](https://arxiv.org/abs/2002.05709) — Ting Chen, Simon Kornblith, Mohammad Norouzi & Geoffrey Hinton, 2020. Contrastive image representations; augmentation and projection-head design are central experimental factors.
- [Masked Autoencoders Are Scalable Vision Learners](https://arxiv.org/abs/2111.06377) — Kaiming He et al., 2021–2022. Reconstructs masked image patches with an asymmetric encoder–decoder; preprint 2021, CVPR 2022.
- [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805) — Jacob Devlin et al., 2018.

### 2020–2021: Image patches, language supervision, and transfer

- [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929) — Alexey Dosovitskiy et al., 2020–2021. Patch-based visual Transformer; preprint 2020, ICLR 2021. Data scale is part of the reported result.
- [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020) — Alec Radford et al., 2021.
- [Masked Autoencoders Are Scalable Vision Learners](https://arxiv.org/abs/2111.06377) — Kaiming He et al., 2021–2022. Reconstructs masked image patches with an asymmetric encoder–decoder; preprint 2021, CVPR 2022.

### 2016–2017: Recurrent adaptation and learned initialization

- [RL²: Fast Reinforcement Learning via Slow Reinforcement Learning](https://arxiv.org/abs/1611.02779) — Yan Duan et al., 2016. Slow training of a recurrent policy produces adaptation in hidden state across episodes.
- [Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks](https://arxiv.org/abs/1703.03400) — Chelsea Finn, Pieter Abbeel & Sergey Levine, 2017. Meta-learns an initialization that supports effective adaptation through a few gradient steps.

### 2017–2023: Sparse experts and selective state

- [Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538) — Noam Shazeer et al., 2017. Learned sparse routing increases parameter capacity without activating every expert for every example.
- [Mamba: Linear-Time Sequence Modeling with Selective State Spaces](https://arxiv.org/abs/2312.00752) — Albert Gu & Tri Dao, 2023.

### 2020–2023: Retrieval, low-rank adaptation, and accessible weights

- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) — Patrick Lewis et al., 2020. Combines parametric generation with retrieved non-parametric memory.
- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) — Edward J. Hu et al., 2021–2022. Freezes the base model and learns low-rank weight updates; preprint 2021, ICLR 2022.
- [QLoRA: Efficient Finetuning of Quantized LLMs](https://arxiv.org/abs/2305.14314) — Tim Dettmers, Artidoro Pagnoni, Ari Holtzman & Luke Zettlemoyer, 2023. Combines a frozen quantized base with trainable low-rank adapters.
- [LLaMA: Open and Efficient Foundation Language Models](https://arxiv.org/abs/2302.13971) — Hugo Touvron et al., 2023. Public-data language pretraining and model availability for research; access to weights and unrestricted open-source licensing are distinct.

### 2020–2022: Scaling laws, in-context learning, and compute allocation

- [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) — Jared Kaplan et al., 2020.
- [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) — Tom Brown et al., 2020.
- [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) — Jordan Hoffmann et al., 2022.

### 2013–2016: Variational autoencoders and adversarial synthesis

- [Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114) — Diederik P. Kingma & Max Welling, 2013–2014. December 2013 preprint; ICLR 2014. Variational learning with reparameterized continuous latent variables.
- [Generative Adversarial Networks](https://arxiv.org/abs/1406.2661) — Ian Goodfellow et al., 2014.
- [Unsupervised Representation Learning with Deep Convolutional Generative Adversarial Networks](https://arxiv.org/abs/1511.06434) — Alec Radford, Luke Metz & Soumith Chintala, 2015–2016. November 2015 preprint; ICLR 2016. Convolutional constraints and reusable adversarially learned representations.

### 2020–2022: Denoising diffusion and compressed image spaces

- [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239) — Jonathan Ho, Ajay Jain & Pieter Abbeel, 2020.
- [High-Resolution Image Synthesis with Latent Diffusion Models](https://arxiv.org/abs/2112.10752) — Robin Rombach et al., 2021–2022.

### 2022–2023: Flow matching, diffusion Transformers, and fast sampling

- [Flow Matching for Generative Modeling](https://arxiv.org/abs/2210.02747) — Yaron Lipman et al., 2022–2023. Learns vector fields along chosen probability paths; preprint 2022, ICLR 2023.
- [Scalable Diffusion Models with Transformers](https://arxiv.org/abs/2212.09748) — William Peebles & Saining Xie, 2022–2023. Replaces the usual diffusion U-Net with a Transformer over latent patches; preprint 2022, ICCV 2023.
- [Consistency Models](https://arxiv.org/abs/2303.01469) — Yang Song, Prafulla Dhariwal, Mark Chen & Ilya Sutskever, 2023. One- or few-step generation, trained by distillation or directly as a generative model.

### 2016–2024: From game search to imagined latent trajectories

- [Mastering the game of Go with deep neural networks and tree search](https://www.nature.com/articles/nature16961) — David Silver et al., 2016.
- [Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model](https://arxiv.org/abs/1911.08265) — Julian Schrittwieser et al., 2019–2020. Learns latent dynamics relevant to reward, policy, and value, then uses them in search.
- [Mastering Diverse Domains through World Models](https://arxiv.org/abs/2301.04104) — Danijar Hafner, Jurgis Pasukonis, Jimmy Ba & Timothy Lillicrap, 2023–2024. DreamerV3 learns behavior through imagined latent trajectories across diverse control domains; dates refer to the preprint versions.

### 1990s–2026: Direct search, compressed policies, and evolving agents

- [Deep Learning in Neural Networks: An Overview](https://arxiv.org/abs/1404.7828) — Jürgen Schmidhuber, 2014–2015. Preprint revised October 2014; journal publication January 2015. Organizes learning by credit-assignment depth, supervision, and direct or compressed search.
- [Evolution Strategies as a Scalable Alternative to Reinforcement Learning](https://arxiv.org/abs/1703.03864) — Tim Salimans et al., 2017. Black-box neural policy search; experiments examine scaling across parallel CPU workers.
- [Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954) — Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange & Jeff Clune, 2025–2026. Empirical code-modifying agent search with an archive; preprint May 2025, revised March 2026. Unlike a Gödel Machine, it does not prove each modification beneficial.

### 2022–2023: Reasoning, retrieval, and actions in an environment

- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — Shunyu Yao et al., 2022–2023. Interleaves reasoning traces and environment actions; preprint 2022, ICLR 2023.
- [Toolformer: Language Models Can Teach Themselves to Use Tools](https://arxiv.org/abs/2302.04761) — Timo Schick et al., 2023.

### 2021–2024: Protein structure, molecular interactions, and design

- [Highly accurate protein structure prediction with AlphaFold](https://www.nature.com/articles/s41586-021-03819-2) — John Jumper et al., 2021.
- [Accurate structure prediction of biomolecular interactions with AlphaFold 3](https://doi.org/10.1038/s41586-024-07487-w) — Josh Abramson et al., 2024. Diffusion-based prediction of complexes containing proteins, nucleic acids, ligands, and other molecular components.
- [De novo design of protein structure and function with RFdiffusion](https://doi.org/10.1038/s41586-023-06415-8) — Joseph L. Watson et al., 2023. Diffusion-based protein design, with computational and experimental evaluation of selected designs.

### 2024–2026: Vision-language-action models and robot adaptation

- [OpenVLA: An Open-Source Vision-Language-Action Model](https://arxiv.org/abs/2406.09246) — Moo Jin Kim et al., 2024. Combines pretrained visual/language components with robot demonstration data and adaptation.
- [π₀: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164) — Kevin Black et al., 2024–2026. Flow-matching action generation conditioned on a vision-language model; original preprint October 2024, revision January 2026.

### 2022–2023: Memory movement becomes an algorithmic constraint

- [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://arxiv.org/abs/2205.14135) — Tri Dao et al., 2022. Exact tiled attention reduces transfers between GPU memory levels; it does not change dense attention into a linear-time operation.
- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) — Edward J. Hu et al., 2021–2022. Freezes the base model and learns low-rank weight updates; preprint 2021, ICLR 2022.
- [QLoRA: Efficient Finetuning of Quantized LLMs](https://arxiv.org/abs/2305.14314) — Tim Dettmers, Artidoro Pagnoni, Ari Holtzman & Luke Zettlemoyer, 2023. Combines a frozen quantized base with trainable low-rank adapters.

### 2015–2019: Neuroscience, spikes, and energy-aware learning

- [Deep Learning in Neural Networks: An Overview](https://arxiv.org/abs/1404.7828) — Jürgen Schmidhuber, 2014–2015. Preprint revised October 2014; journal publication January 2015. Organizes learning by credit-assignment depth, supervision, and direct or compressed search.
- [Surrogate Gradient Learning in Spiking Neural Networks](https://arxiv.org/abs/1901.09948) — Emre O. Neftci, Hesham Mostafa & Friedemann Zenke, 2019. Explains gradient approximations for the discontinuous firing mechanism of spiking networks.

### 2022–2023: Instructions, preferences, and post-training

- [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155) — Long Ouyang et al., 2022.
- [Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://arxiv.org/abs/2305.18290) — Rafael Rafailov et al., 2023. Preference-based policy optimization through a classification-style loss rather than an explicit reward-model/RL loop.

### 2024–2025: Inference-time computation and checkable outcomes

- [OpenAI o1 System Card](https://arxiv.org/abs/2412.16720) — OpenAI, 2024.
- [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948) — DeepSeek-AI et al., 2025.
- [Olympiad-level formal mathematical reasoning with reinforcement learning](https://doi.org/10.1038/s41586-025-09833-y) — AlphaProof team / Google DeepMind, 2024–2025. 2024 formal-reasoning system; methodology published in Nature in 2025. Formalization and proof checking are part of the pipeline.
- [AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) — Google DeepMind / AlphaEvolve team, 2025.

### 2023–November 2026: From benchmark answers to sustained work

- [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) — Carlos E. Jimenez et al., 2023–2024. Repository-level issue resolution evaluated against tests; preprint 2023, ICLR 2024.
- [Gemini 4 Carbon — Model Card](https://deepmind.google/models/model-cards/gemini-4-carbon/) — Google DeepMind, 2026. Producer-reported capabilities and limitations. The record documents a release, not an independently verified ranking.
- [Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954) — Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange & Jeff Clune, 2025–2026. Empirical code-modifying agent search with an archive; preprint May 2025, revised March 2026. Unlike a Gödel Machine, it does not prove each modification beneficial.
- [π₀: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164) — Kevin Black et al., 2024–2026. Flow-matching action generation conditioned on a vision-language model; original preprint October 2024, revision January 2026.

## Scope and verification

Research notes summarize evidence available by the stated cutoff. They do not invent missing experiments, forecast outcomes as facts, or infer private authorial preferences. Primary papers support mechanism descriptions; reported performance remains tied to its evaluation setting. Coverage tests check source mappings and preservation of the bibliography, not semantic truth. Browser and deployment checks are recorded in [QA.md](QA.md).
