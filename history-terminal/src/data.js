(function(){
'use strict';
const sources={
  "history": {
    "title": "Annotated History of Modern AI and Deep Learning",
    "authors": "Jürgen Schmidhuber",
    "year": "2022–2025",
    "url": "https://people.idsia.ch/~juergen/deep-learning-history.html",
    "type": "Historical account",
    "note": "Historical source and original annotated bibliography. Priority interpretations should be checked against the cited publication records."
  },
  "backprop": {
    "title": "Learning representations by back-propagating errors",
    "authors": "David E. Rumelhart, Geoffrey E. Hinton & Ronald J. Williams",
    "year": "1986",
    "url": "https://www.nature.com/articles/323533a0",
    "type": "Paper"
  },
  "fast": {
    "title": "Neural nets learn to program neural nets with fast weights",
    "authors": "Jürgen Schmidhuber",
    "year": "1991",
    "url": "https://people.idsia.ch/~juergen/fast-weight-programmer-1991-transformer.html",
    "type": "Author’s archive"
  },
  "lstm": {
    "title": "Long Short-Term Memory",
    "authors": "Sepp Hochreiter & Jürgen Schmidhuber",
    "year": "1997",
    "url": "https://doi.org/10.1162/neco.1997.9.8.1735",
    "type": "Paper"
  },
  "ctc": {
    "title": "Connectionist Temporal Classification",
    "authors": "Alex Graves, Santiago Fernández, Faustino Gomez & Jürgen Schmidhuber",
    "year": "2006",
    "url": "https://www.cs.toronto.edu/~graves/icml_2006.pdf",
    "type": "Paper"
  },
  "dbn": {
    "title": "A fast learning algorithm for deep belief nets",
    "authors": "Geoffrey Hinton, Simon Osindero & Yee-Whye Teh",
    "year": "2006",
    "url": "https://doi.org/10.1162/neco.2006.18.7.1527",
    "type": "Paper"
  },
  "gpu": {
    "title": "High-Performance Neural Networks for Visual Object Classification",
    "authors": "Dan Cireşan et al.",
    "year": "2011",
    "url": "https://arxiv.org/abs/1102.0183",
    "type": "Paper"
  },
  "alex": {
    "title": "ImageNet Classification with Deep Convolutional Neural Networks",
    "authors": "Alex Krizhevsky, Ilya Sutskever & Geoffrey Hinton",
    "year": "2012",
    "url": "https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html",
    "type": "Paper"
  },
  "dqn": {
    "title": "Playing Atari with Deep Reinforcement Learning",
    "authors": "Volodymyr Mnih et al.",
    "year": "2013",
    "url": "https://arxiv.org/abs/1312.5602",
    "type": "Paper"
  },
  "gan": {
    "title": "Generative Adversarial Networks",
    "authors": "Ian Goodfellow et al.",
    "year": "2014",
    "url": "https://arxiv.org/abs/1406.2661",
    "type": "Paper"
  },
  "align": {
    "title": "Neural Machine Translation by Jointly Learning to Align and Translate",
    "authors": "Dzmitry Bahdanau, Kyunghyun Cho & Yoshua Bengio",
    "year": "2014",
    "url": "https://arxiv.org/abs/1409.0473",
    "type": "Paper"
  },
  "highway": {
    "title": "Highway Networks",
    "authors": "Rupesh Kumar Srivastava, Klaus Greff & Jürgen Schmidhuber",
    "year": "2015",
    "url": "https://arxiv.org/abs/1505.00387",
    "type": "Paper"
  },
  "resnet": {
    "title": "Deep Residual Learning for Image Recognition",
    "authors": "Kaiming He, Xiangyu Zhang, Shaoqing Ren & Jian Sun",
    "year": "2015",
    "url": "https://arxiv.org/abs/1512.03385",
    "type": "Paper"
  },
  "go": {
    "title": "Mastering the game of Go with deep neural networks and tree search",
    "authors": "David Silver et al.",
    "year": "2016",
    "url": "https://www.nature.com/articles/nature16961",
    "type": "Paper"
  },
  "transformer": {
    "title": "Attention Is All You Need",
    "authors": "Ashish Vaswani et al.",
    "year": "2017",
    "url": "https://arxiv.org/abs/1706.03762",
    "type": "Paper"
  },
  "bert": {
    "title": "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
    "authors": "Jacob Devlin et al.",
    "year": "2018",
    "url": "https://arxiv.org/abs/1810.04805",
    "type": "Paper"
  },
  "scale": {
    "title": "Scaling Laws for Neural Language Models",
    "authors": "Jared Kaplan et al.",
    "year": "2020",
    "url": "https://arxiv.org/abs/2001.08361",
    "type": "Paper"
  },
  "gpt3": {
    "title": "Language Models are Few-Shot Learners",
    "authors": "Tom Brown et al.",
    "year": "2020",
    "url": "https://arxiv.org/abs/2005.14165",
    "type": "Paper"
  },
  "ddpm": {
    "title": "Denoising Diffusion Probabilistic Models",
    "authors": "Jonathan Ho, Ajay Jain & Pieter Abbeel",
    "year": "2020",
    "url": "https://arxiv.org/abs/2006.11239",
    "type": "Paper"
  },
  "clip": {
    "title": "Learning Transferable Visual Models From Natural Language Supervision",
    "authors": "Alec Radford et al.",
    "year": "2021",
    "url": "https://arxiv.org/abs/2103.00020",
    "type": "Paper"
  },
  "fold": {
    "title": "Highly accurate protein structure prediction with AlphaFold",
    "authors": "John Jumper et al.",
    "year": "2021",
    "url": "https://www.nature.com/articles/s41586-021-03819-2",
    "type": "Paper"
  },
  "latent": {
    "title": "High-Resolution Image Synthesis with Latent Diffusion Models",
    "authors": "Robin Rombach et al.",
    "year": "2021–2022",
    "url": "https://arxiv.org/abs/2112.10752",
    "type": "Paper"
  },
  "chinchilla": {
    "title": "Training Compute-Optimal Large Language Models",
    "authors": "Jordan Hoffmann et al.",
    "year": "2022",
    "url": "https://arxiv.org/abs/2203.15556",
    "type": "Paper"
  },
  "instruct": {
    "title": "Training language models to follow instructions with human feedback",
    "authors": "Long Ouyang et al.",
    "year": "2022",
    "url": "https://arxiv.org/abs/2203.02155",
    "type": "Paper"
  },
  "tools": {
    "title": "Toolformer: Language Models Can Teach Themselves to Use Tools",
    "authors": "Timo Schick et al.",
    "year": "2023",
    "url": "https://arxiv.org/abs/2302.04761",
    "type": "Paper"
  },
  "mamba": {
    "title": "Mamba: Linear-Time Sequence Modeling with Selective State Spaces",
    "authors": "Albert Gu & Tri Dao",
    "year": "2023",
    "url": "https://arxiv.org/abs/2312.00752",
    "type": "Paper"
  },
  "o1": {
    "title": "OpenAI o1 System Card",
    "authors": "OpenAI",
    "year": "2024",
    "url": "https://arxiv.org/abs/2412.16720",
    "type": "Technical report"
  },
  "r1": {
    "title": "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
    "authors": "DeepSeek-AI et al.",
    "year": "2025",
    "url": "https://arxiv.org/abs/2501.12948",
    "type": "Paper"
  },
  "evolve": {
    "title": "AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms",
    "authors": "Google DeepMind / AlphaEvolve team",
    "year": "2025",
    "url": "https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/",
    "type": "Research release"
  },
  "carbon": {
    "title": "Gemini 4 Carbon — Model Card",
    "authors": "Google DeepMind",
    "year": "2026",
    "url": "https://deepmind.google/models/model-cards/gemini-4-carbon/",
    "type": "Model card",
    "note": "Producer-reported capabilities and limitations. The record documents a release, not an independently verified ranking."
  },
  "survey2015": {
    "title": "Deep Learning in Neural Networks: An Overview",
    "authors": "Jürgen Schmidhuber",
    "year": "2014–2015",
    "url": "https://arxiv.org/abs/1404.7828",
    "type": "Paper",
    "note": "Preprint revised October 2014; journal publication January 2015. Organizes learning by credit-assignment depth, supervision, and direct or compressed search.",
    "checked": "2026-11-16"
  },
  "adam": {
    "title": "Adam: A Method for Stochastic Optimization",
    "authors": "Diederik P. Kingma & Jimmy Ba",
    "year": "2014–2015",
    "url": "https://arxiv.org/abs/1412.6980",
    "type": "Paper",
    "note": "Adaptive first- and second-moment estimates; December 2014 preprint, ICLR 2015.",
    "checked": "2026-11-16"
  },
  "adamw": {
    "title": "Decoupled Weight Decay Regularization",
    "authors": "Ilya Loshchilov & Frank Hutter",
    "year": "2017–2019",
    "url": "https://arxiv.org/abs/1711.05101",
    "type": "Paper",
    "note": "Separates weight decay from adaptive gradient updates; preprint 2017, ICLR 2019.",
    "checked": "2026-11-16"
  },
  "batchnorm": {
    "title": "Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift",
    "authors": "Sergey Ioffe & Christian Szegedy",
    "year": "2015",
    "url": "https://arxiv.org/abs/1502.03167",
    "type": "Paper",
    "note": "Mini-batch activation normalization. The proposed motivation and the observed training effect are different claims.",
    "checked": "2026-11-16"
  },
  "layernorm": {
    "title": "Layer Normalization",
    "authors": "Jimmy Lei Ba, Jamie Ryan Kiros & Geoffrey E. Hinton",
    "year": "2016",
    "url": "https://arxiv.org/abs/1607.06450",
    "type": "Paper",
    "note": "Computes normalization statistics within one training case rather than across a mini-batch.",
    "checked": "2026-11-16"
  },
  "dropout": {
    "title": "Improving neural networks by preventing co-adaptation of feature detectors",
    "authors": "Geoffrey E. Hinton et al.",
    "year": "2012",
    "url": "https://arxiv.org/abs/1207.0580",
    "type": "Paper",
    "note": "Randomly omitted feature detectors reduce overfitting in the reported experiments.",
    "checked": "2026-11-16"
  },
  "graphconv": {
    "title": "Convolutional Neural Networks on Graphs with Fast Localized Spectral Filtering",
    "authors": "Michaël Defferrard, Xavier Bresson & Pierre Vandergheynst",
    "year": "2016",
    "url": "https://arxiv.org/abs/1606.09375",
    "type": "Paper",
    "note": "Localized spectral filters extend convolution to irregular graph domains.",
    "checked": "2026-11-16"
  },
  "simclr": {
    "title": "A Simple Framework for Contrastive Learning of Visual Representations",
    "authors": "Ting Chen, Simon Kornblith, Mohammad Norouzi & Geoffrey Hinton",
    "year": "2020",
    "url": "https://arxiv.org/abs/2002.05709",
    "type": "Paper",
    "note": "Contrastive image representations; augmentation and projection-head design are central experimental factors.",
    "checked": "2026-11-16"
  },
  "mae": {
    "title": "Masked Autoencoders Are Scalable Vision Learners",
    "authors": "Kaiming He et al.",
    "year": "2021–2022",
    "url": "https://arxiv.org/abs/2111.06377",
    "type": "Paper",
    "note": "Reconstructs masked image patches with an asymmetric encoder–decoder; preprint 2021, CVPR 2022.",
    "checked": "2026-11-16"
  },
  "vit": {
    "title": "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale",
    "authors": "Alexey Dosovitskiy et al.",
    "year": "2020–2021",
    "url": "https://arxiv.org/abs/2010.11929",
    "type": "Paper",
    "note": "Patch-based visual Transformer; preprint 2020, ICLR 2021. Data scale is part of the reported result.",
    "checked": "2026-11-16"
  },
  "moe": {
    "title": "Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer",
    "authors": "Noam Shazeer et al.",
    "year": "2017",
    "url": "https://arxiv.org/abs/1701.06538",
    "type": "Paper",
    "note": "Learned sparse routing increases parameter capacity without activating every expert for every example.",
    "checked": "2026-11-16"
  },
  "flash": {
    "title": "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness",
    "authors": "Tri Dao et al.",
    "year": "2022",
    "url": "https://arxiv.org/abs/2205.14135",
    "type": "Paper",
    "note": "Exact tiled attention reduces transfers between GPU memory levels; it does not change dense attention into a linear-time operation.",
    "checked": "2026-11-16"
  },
  "lora": {
    "title": "LoRA: Low-Rank Adaptation of Large Language Models",
    "authors": "Edward J. Hu et al.",
    "year": "2021–2022",
    "url": "https://arxiv.org/abs/2106.09685",
    "type": "Paper",
    "note": "Freezes the base model and learns low-rank weight updates; preprint 2021, ICLR 2022.",
    "checked": "2026-11-16"
  },
  "qlora": {
    "title": "QLoRA: Efficient Finetuning of Quantized LLMs",
    "authors": "Tim Dettmers, Artidoro Pagnoni, Ari Holtzman & Luke Zettlemoyer",
    "year": "2023",
    "url": "https://arxiv.org/abs/2305.14314",
    "type": "Paper",
    "note": "Combines a frozen quantized base with trainable low-rank adapters.",
    "checked": "2026-11-16"
  },
  "llama": {
    "title": "LLaMA: Open and Efficient Foundation Language Models",
    "authors": "Hugo Touvron et al.",
    "year": "2023",
    "url": "https://arxiv.org/abs/2302.13971",
    "type": "Paper",
    "note": "Public-data language pretraining and model availability for research; access to weights and unrestricted open-source licensing are distinct.",
    "checked": "2026-11-16"
  },
  "maml": {
    "title": "Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks",
    "authors": "Chelsea Finn, Pieter Abbeel & Sergey Levine",
    "year": "2017",
    "url": "https://arxiv.org/abs/1703.03400",
    "type": "Paper",
    "note": "Meta-learns an initialization that supports effective adaptation through a few gradient steps."
  },
  "rl2": {
    "title": "RL²: Fast Reinforcement Learning via Slow Reinforcement Learning",
    "authors": "Yan Duan et al.",
    "year": "2016",
    "url": "https://arxiv.org/abs/1611.02779",
    "type": "Paper",
    "note": "Slow training of a recurrent policy produces adaptation in hidden state across episodes."
  },
  "es": {
    "title": "Evolution Strategies as a Scalable Alternative to Reinforcement Learning",
    "authors": "Tim Salimans et al.",
    "year": "2017",
    "url": "https://arxiv.org/abs/1703.03864",
    "type": "Paper",
    "note": "Black-box neural policy search; experiments examine scaling across parallel CPU workers."
  },
  "vae": {
    "title": "Auto-Encoding Variational Bayes",
    "authors": "Diederik P. Kingma & Max Welling",
    "year": "2013–2014",
    "url": "https://arxiv.org/abs/1312.6114",
    "type": "Paper",
    "note": "December 2013 preprint; ICLR 2014. Variational learning with reparameterized continuous latent variables."
  },
  "dcgan": {
    "title": "Unsupervised Representation Learning with Deep Convolutional Generative Adversarial Networks",
    "authors": "Alec Radford, Luke Metz & Soumith Chintala",
    "year": "2015–2016",
    "url": "https://arxiv.org/abs/1511.06434",
    "type": "Paper",
    "note": "November 2015 preprint; ICLR 2016. Convolutional constraints and reusable adversarially learned representations."
  },
  "flow": {
    "title": "Flow Matching for Generative Modeling",
    "authors": "Yaron Lipman et al.",
    "year": "2022–2023",
    "url": "https://arxiv.org/abs/2210.02747",
    "type": "Paper",
    "note": "Learns vector fields along chosen probability paths; preprint 2022, ICLR 2023.",
    "checked": "2026-11-16"
  },
  "dit": {
    "title": "Scalable Diffusion Models with Transformers",
    "authors": "William Peebles & Saining Xie",
    "year": "2022–2023",
    "url": "https://arxiv.org/abs/2212.09748",
    "type": "Paper",
    "note": "Replaces the usual diffusion U-Net with a Transformer over latent patches; preprint 2022, ICCV 2023.",
    "checked": "2026-11-16"
  },
  "consistency": {
    "title": "Consistency Models",
    "authors": "Yang Song, Prafulla Dhariwal, Mark Chen & Ilya Sutskever",
    "year": "2023",
    "url": "https://arxiv.org/abs/2303.01469",
    "type": "Paper",
    "note": "One- or few-step generation, trained by distillation or directly as a generative model.",
    "checked": "2026-11-16"
  },
  "rag": {
    "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    "authors": "Patrick Lewis et al.",
    "year": "2020",
    "url": "https://arxiv.org/abs/2005.11401",
    "type": "Paper",
    "note": "Combines parametric generation with retrieved non-parametric memory.",
    "checked": "2026-11-16"
  },
  "react": {
    "title": "ReAct: Synergizing Reasoning and Acting in Language Models",
    "authors": "Shunyu Yao et al.",
    "year": "2022–2023",
    "url": "https://arxiv.org/abs/2210.03629",
    "type": "Paper",
    "note": "Interleaves reasoning traces and environment actions; preprint 2022, ICLR 2023.",
    "checked": "2026-11-16"
  },
  "swebench": {
    "title": "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?",
    "authors": "Carlos E. Jimenez et al.",
    "year": "2023–2024",
    "url": "https://arxiv.org/abs/2310.06770",
    "type": "Paper",
    "note": "Repository-level issue resolution evaluated against tests; preprint 2023, ICLR 2024.",
    "checked": "2026-11-16"
  },
  "dpo": {
    "title": "Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
    "authors": "Rafael Rafailov et al.",
    "year": "2023",
    "url": "https://arxiv.org/abs/2305.18290",
    "type": "Paper",
    "note": "Preference-based policy optimization through a classification-style loss rather than an explicit reward-model/RL loop.",
    "checked": "2026-11-16"
  },
  "muzero": {
    "title": "Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model",
    "authors": "Julian Schrittwieser et al.",
    "year": "2019–2020",
    "url": "https://arxiv.org/abs/1911.08265",
    "type": "Paper",
    "note": "Learns latent dynamics relevant to reward, policy, and value, then uses them in search.",
    "checked": "2026-11-16"
  },
  "dreamer": {
    "title": "Mastering Diverse Domains through World Models",
    "authors": "Danijar Hafner, Jurgis Pasukonis, Jimmy Ba & Timothy Lillicrap",
    "year": "2023–2024",
    "url": "https://arxiv.org/abs/2301.04104",
    "type": "Paper",
    "note": "DreamerV3 learns behavior through imagined latent trajectories across diverse control domains; dates refer to the preprint versions.",
    "checked": "2026-11-16"
  },
  "fold3": {
    "title": "Accurate structure prediction of biomolecular interactions with AlphaFold 3",
    "authors": "Josh Abramson et al.",
    "year": "2024",
    "url": "https://doi.org/10.1038/s41586-024-07487-w",
    "type": "Paper",
    "note": "Diffusion-based prediction of complexes containing proteins, nucleic acids, ligands, and other molecular components.",
    "checked": "2026-11-16"
  },
  "rfdiffusion": {
    "title": "De novo design of protein structure and function with RFdiffusion",
    "authors": "Joseph L. Watson et al.",
    "year": "2023",
    "url": "https://doi.org/10.1038/s41586-023-06415-8",
    "type": "Paper",
    "note": "Diffusion-based protein design, with computational and experimental evaluation of selected designs.",
    "checked": "2026-11-16"
  },
  "openvla": {
    "title": "OpenVLA: An Open-Source Vision-Language-Action Model",
    "authors": "Moo Jin Kim et al.",
    "year": "2024",
    "url": "https://arxiv.org/abs/2406.09246",
    "type": "Paper",
    "note": "Combines pretrained visual/language components with robot demonstration data and adaptation.",
    "checked": "2026-11-16"
  },
  "pi0": {
    "title": "π₀: A Vision-Language-Action Flow Model for General Robot Control",
    "authors": "Kevin Black et al.",
    "year": "2024–2026",
    "url": "https://arxiv.org/abs/2410.24164",
    "type": "Paper",
    "note": "Flow-matching action generation conditioned on a vision-language model; original preprint October 2024, revision January 2026.",
    "checked": "2026-11-16"
  },
  "spiking": {
    "title": "Surrogate Gradient Learning in Spiking Neural Networks",
    "authors": "Emre O. Neftci, Hesham Mostafa & Friedemann Zenke",
    "year": "2019",
    "url": "https://arxiv.org/abs/1901.09948",
    "type": "Paper",
    "note": "Explains gradient approximations for the discontinuous firing mechanism of spiking networks.",
    "checked": "2026-11-16"
  },
  "alphaproof": {
    "title": "Olympiad-level formal mathematical reasoning with reinforcement learning",
    "authors": "AlphaProof team / Google DeepMind",
    "year": "2024–2025",
    "url": "https://doi.org/10.1038/s41586-025-09833-y",
    "type": "Paper",
    "note": "2024 formal-reasoning system; methodology published in Nature in 2025. Formalization and proof checking are part of the pipeline.",
    "checked": "2026-11-16"
  },
  "dgm": {
    "title": "Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents",
    "authors": "Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange & Jeff Clune",
    "year": "2025–2026",
    "url": "https://arxiv.org/abs/2505.22954",
    "type": "Paper",
    "note": "Empirical code-modifying agent search with an archive; preprint May 2025, revised March 2026. Unlike a Gödel Machine, it does not prove each modification beneficial.",
    "checked": "2026-11-16"
  }
};
const eras=[
 {id:'roots',n:'01',name:'Mathematical roots',short:'The foundations',range:'1676–1959',start:1676,end:1959,idea:'How can numbers learn from observations?',description:'Calculus, optimization, and early network models supply the basic tools.'},
 {id:'deep',n:'02',name:'Learning gets deep',short:'Learning gets deep',range:'1960–1989',start:1960,end:1989,idea:'How do hidden layers learn?',description:'Trainable hierarchies, efficient derivatives, and early visual networks.'},
 {id:'memory',n:'03',name:'Memory & prediction',short:'Networks with memory',range:'1990–2009',start:1990,end:2009,idea:'How does a network keep the past?',description:'Prediction, fast weights, gated memory, and learning across time.'},
 {id:'scale',n:'04',name:'The scaling years',short:'The scaling years',range:'2010–2019',start:2010,end:2019,idea:'What changes when we scale?',description:'GPUs, visual recognition, reinforcement learning, and attention.'},
 {id:'frontier',n:'05',name:'Foundation models',short:'The present frontier',range:'2020–2026',start:2020,end:2026,idea:'What can one model learn to do?',description:'General-purpose pretraining, generation, tools, and reasoning.'}
];
const topics=['Learning','Memory','Vision','Attention','Generation','Reasoning','Foundations'];
function e(id,year,title,authors,topic,summary,source,links=[],extra={}) {return {id,year,title,authors,topic,summary,source,links,...extra,era:eras.find(e=>year>=e.start&&year<=e.end).id};}
const events=[
 e('chain-rule',1676,'The chain rule','Gottfried Wilhelm Leibniz','Foundations','The chain rule supplies the calculus of sensitivity through composed functions.', 'history',[],{perspective:true,lab:'gradient',why:'A change in an early computation affects every computation that follows. Multiplying local derivatives tracks that sensitivity.'}),
 e('least-squares',1805,'Learning from error','Adrien-Marie Legendre · C. F. Gauss','Learning','Least squares fits adjustable parameters to observations.','history',['chain-rule'],{why:'A linear predictor and a squared-error objective remain useful building blocks. Calling this a neural network is a retrospective interpretation.',perspective:true,lab:'gradient'}),
 e('descent',1847,'Gradient descent','Augustin-Louis Cauchy','Learning','Optimization follows a direction of local improvement.','history',['chain-rule','least-squares'],{lab:'gradient'}),
 e('ising',1925,'Recurrent interactions','Wilhelm Lenz · Ernst Ising','Memory','Interconnected units settle into states through feedback.','history',[],{perspective:true,why:'The source treats this physics model as a recurrent-network ancestor; it was not a trained modern sequence model.'}),
 e('perceptron',1958,'The perceptron','Frank Rosenblatt','Learning','A trainable classifier combines weighted inputs with a threshold.','history',['least-squares']),
 e('gmdh',1965,'Learning hidden layers','Alexey Ivakhnenko · Valentin Lapa','Learning','Polynomial networks grow and select successive layers.','history',['least-squares'],{perspective:true,why:'Polynomial networks learn and select multiple hidden layers before the present terminology.'}),
 e('amari',1967,'Gradient learning in multilayer nets','Shun-Ichi Amari','Learning','Stochastic gradient methods train multilayer networks.','history',['descent','gmdh'],{lab:'gradient',displayYear:'1967–68'}),
 e('autodiff',1970,'Efficient reverse-mode differentiation','Seppo Linnainmaa','Learning','Reverse-mode automatic differentiation makes derivative calculation efficient.','history',['chain-rule'],{why:'The calculus rule and an efficient algorithm for applying it are separate contributions.',lab:'gradient'}),
 e('amari-rnn',1972,'Adaptive recurrent networks','Shun-Ichi Amari','Memory','Recurrent connections become trainable.','history',['ising','amari']),
 e('neocognitron',1979,'Hierarchies for vision','Kunihiko Fukushima','Vision','The Neocognitron alternates feature extraction and downsampling.','history',[],{displayYear:'1979–80',lab:'vision'}),
 e('backprop',1986,'Backpropagation reaches a wider audience','David Rumelhart · Geoffrey Hinton · Ronald Williams','Learning','Experiments show how back-propagated errors help hidden units learn useful internal representations. The paper becomes a major point of reference for neural-network training.','backprop',['autodiff','amari'],{lab:'gradient',why:'Popularization and invention have different dates. This record sits alongside the earlier reverse-mode and gradient-learning records.'}),
 e('curiosity',1990,'Learning through curiosity','Jürgen Schmidhuber','Reasoning','A controller seeks experiences a predictor cannot yet explain.','history',[],{why:'This is an early adversarial prediction setup; the 2014 GAN formulation has its own record.'}),
 e('fast-weights',1991,'Networks that write other networks','Jürgen Schmidhuber','Attention','A slowly learned network changes another network’s fast weights while processing a sequence. Later work relates particular fast-weight updates to linear attention.','fast',['amari-rnn'],{why:'A mathematical connection to linear attention is distinct from claiming the complete 2017 Transformer architecture existed in 1991.'}),
 e('pretraining',1991,'Prediction before supervision','Jürgen Schmidhuber','Learning','Self-supervised recurrent hierarchies compress sequences before downstream learning.','history',['amari-rnn']),
 e('vanishing',1991,'The vanishing-gradient problem','Sepp Hochreiter','Memory','Repeated derivatives can shrink or amplify learning signals.','lstm',['chain-rule','amari-rnn'],{lab:'memory',why:'The 1997 LSTM paper reviews Hochreiter’s 1991 analysis. A signal that fades across time cannot easily teach a distant earlier event.'}),
 e('lstm',1997,'Long short-term memory','Sepp Hochreiter · Jürgen Schmidhuber','Memory','Gated memory cells create a route for error signals to persist across long sequences. The architecture addresses the difficulty of learning dependencies over time.','lstm',['vanishing','amari-rnn'],{lab:'memory',why:'Memory is controlled, not automatic. Later variants add forget gates; the lab isolates one gradient path rather than implementing a full LSTM.'}),
 e('ctc',2006,'Learning without frame-by-frame labels','Alex Graves · Santiago Fernández · Faustino Gomez · Jürgen Schmidhuber','Memory','Connectionist Temporal Classification trains sequence models when input frames and target labels are not already aligned. It supports end-to-end speech and handwriting recognition.','ctc',['lstm']),
 e('dbn',2006,'Layer-wise pretraining returns','Geoffrey Hinton · Simon Osindero · Yee-Whye Teh','Learning','A learning algorithm for deep belief networks trains representations one layer at a time. Unsupervised initialization helps deep networks before later supervised fine-tuning.','dbn',['pretraining','gmdh']),
 e('gpu-cnn',2011,'Convolutional networks on GPUs','Dan Cireşan · Ueli Meier · Jonathan Masci · Luca Gambardella · Jürgen Schmidhuber','Vision','A fast GPU implementation trains convolutional networks for image and digit classification. Learned hierarchical features and parallel hardware make deeper experiments practical.','gpu',['neocognitron','backprop'],{lab:'vision'}),
 e('alexnet',2012,'ImageNet changes the scale','Alex Krizhevsky · Ilya Sutskever · Geoffrey Hinton','Vision','AlexNet combines deep convolutions, GPU training, rectified activations, and regularization. Strong ImageNet results draw widespread attention to deep visual recognition.','alex',['gpu-cnn','neocognitron'],{lab:'vision'}),
 e('dqn',2013,'Learning actions from pixels','Volodymyr Mnih and colleagues','Reasoning','A convolutional network learns action values from Atari frames using reinforcement learning. Visual representations and reward-driven control are trained together.','dqn',['gpu-cnn','curiosity']),
 e('gan',2014,'Generation as a two-player game','Ian Goodfellow and colleagues','Generation','A generator learns to produce samples while a discriminator learns to distinguish generated samples from data. Their opposing objectives define a generative adversarial training procedure.','gan',['curiosity']),
 e('alignment',2014,'Attention learns where to look','Dzmitry Bahdanau · Kyunghyun Cho · Yoshua Bengio','Attention','A translation model learns a soft alignment over source positions for each output word, reducing reliance on a single fixed-length sentence representation.','align',['lstm'],{lab:'attention'}),
 e('highway',2015,'Gates open paths through depth','Rupesh Kumar Srivastava · Klaus Greff · Jürgen Schmidhuber','Learning','Highway Networks use learned gates to control information flow through deep feedforward networks, enabling direct gradient-based training of networks with hundreds of layers.','highway',['lstm','vanishing']),
 e('resnet',2015,'Learning a residual change','Kaiming He · Xiangyu Zhang · Shaoqing Ren · Jian Sun','Vision','Residual blocks learn a change relative to their input. Shortcut connections ease optimization, allowing much deeper visual networks and strong recognition results.','resnet',['highway','vanishing','alexnet']),
 e('alphago',2016,'Neural networks meet tree search','David Silver and colleagues','Reasoning','AlphaGo combines policy and value networks with search. Training from human games and self-play helps guide decisions in a large game tree.','go',['dqn']),
 e('transformer',2017,'Attention becomes the architecture','Ashish Vaswani and colleagues','Attention','The Transformer replaces recurrence and convolution in its sequence-transduction architecture with attention. Parallel computation and context-dependent token interactions become central to later language models.','transformer',['alignment','fast-weights'],{lab:'attention',why:'Standard dense self-attention creates pairwise token interactions. Its attention matrix grows quadratically with sequence length; efficient variants change that trade-off.'}),
 e('bert',2018,'Bidirectional language pretraining','Jacob Devlin · Ming-Wei Chang · Kenton Lee · Kristina Toutanova','Learning','BERT pretrains a bidirectional Transformer on masked-token prediction, then fine-tunes it for downstream language-understanding tasks.','bert',['transformer','pretraining']),
 e('scaling',2020,'Scaling becomes measurable','Jared Kaplan and colleagues','Foundations','Empirical power laws relate language-model loss to parameters, data, and training compute. These relationships help plan resource allocation within the studied regimes.','scale',['transformer','gpu-cnn'],{added:true,why:'A fitted scaling law describes observations in a regime. It is not a guarantee of every capability or of unlimited future progress.'}),
 e('gpt3',2020,'Tasks described in context','Tom Brown and colleagues','Generation','GPT-3 demonstrates few-shot task performance from examples in a prompt, without updating model weights for each new task in the evaluation.','gpt3',['transformer','scaling'],{added:true}),
 e('diffusion',2020,'Generation by learned denoising','Jonathan Ho · Ajay Jain · Pieter Abbeel','Generation','Denoising diffusion models learn to reverse a noising process. A sequence of learned denoising steps produces images from noise.','ddpm',['gan'],{added:true}),
 e('clip',2021,'Images and text share a space','Alec Radford and colleagues','Vision','CLIP learns from image–caption pairs with a contrastive objective. Text descriptions can then specify visual categories for zero-shot classification.','clip',['transformer','alexnet'],{added:true}),
 e('alphafold',2021,'Protein structure prediction','John Jumper and colleagues','Reasoning','AlphaFold2 combines learned representations and geometric reasoning to predict protein structure with high accuracy, illustrating deep learning’s reach into scientific problems.','fold',['transformer','resnet'],{added:true}),
 e('latent-diffusion',2021,'Denoising in a compact space','Robin Rombach and colleagues','Generation','Latent diffusion performs denoising in the representation of a pretrained autoencoder, reducing the cost of high-resolution image synthesis. Cross-attention supports conditioning.','latent',['diffusion','alignment'],{added:true,displayYear:'2021–22'}),
 e('chinchilla',2022,'Data matters alongside parameters','Jordan Hoffmann and colleagues','Foundations','Chinchilla revisits compute-optimal training. The experiments support scaling model size and training tokens together, challenging the emphasis on ever-larger undertrained models.','chinchilla',['scaling','gpt3'],{added:true}),
 e('rlhf',2022,'Training for human preferences','Long Ouyang and colleagues','Reasoning','InstructGPT combines supervised demonstrations with reinforcement learning from human feedback, improving how language models follow user intent in the paper’s evaluations.','instruct',['gpt3','dqn'],{added:true,why:'Preference alignment and factual correctness are different objectives. A model can better follow instructions while still making mistakes.'}),
 e('toolformer',2023,'Language models learn tool calls','Timo Schick and colleagues','Reasoning','Toolformer trains a language model to decide when and how to use external APIs, including a calculator and search, then incorporate their results into generation.','tools',['gpt3','rlhf'],{added:true}),
 e('mamba',2023,'Selective state-space memory','Albert Gu · Tri Dao','Memory','Mamba makes state-space parameters input-dependent. Selective propagation and forgetting offer an alternative to dense attention with linear scaling in sequence length.','mamba',['lstm','transformer'],{added:true,lab:'memory'}),
 e('o1',2024,'More computation while answering','OpenAI','Reasoning','The o1 system report describes a reasoning model trained with reinforcement learning to produce extended reasoning before answering, bringing inference-time computation into focus.','o1',['rlhf','alphago'],{added:true,why:'Reasoning traces and additional computation do not guarantee correct answers. System reports also document limitations and risks.'}),
 e('deepseek',2025,'Reasoning through reinforcement','DeepSeek-AI and colleagues','Reasoning','DeepSeek-R1 studies reinforcement learning for reasoning and distillation into smaller models. R1-Zero explores reasoning behavior without an initial supervised fine-tuning stage.','r1',['o1','rlhf','pretraining'],{added:true,why:'R1 and R1-Zero use different training recipes. Distinguishing them avoids treating the entire R1 pipeline as reinforcement learning alone.'}),
 e('alphaevolve',2025,'Generate, evaluate, improve','Google DeepMind · AlphaEvolve team','Reasoning','AlphaEvolve combines language-model program proposals, automated evaluation, and evolutionary search for algorithm discovery. Verifiable feedback helps select and improve candidate programs.','evolve',['toolformer','alphago'],{added:true}),
 e('carbon',2026,'Long-horizon agentic models','Google DeepMind','Reasoning','The November 2026 Gemini 4 Carbon model card describes multimodal inputs and long-horizon workflows in engineering, science, and cybersecurity. This is a producer-reported release record.','carbon',['o1','toolformer','alphaevolve'],{added:true,displayYear:'Nov 2026',why:'A current release is a snapshot, not a settled historical verdict. Model cards help track intended use, evaluation conditions, and known limitations.'})
];

// Additional primary-source milestones; dates use first public reports.
events.push(
 e("vae",2013,"Variational latent-variable learning","Diederik P. Kingma · Max Welling","Generation","A learned encoder and decoder use a variational objective and reparameterized latent samples.","vae",[],{added:true}),
 e("adam",2014,"Adaptive gradient moments","Diederik P. Kingma · Jimmy Ba","Learning","Adam adapts updates using running gradient moments; the preprint appears in 2014 before ICLR 2015.","adam",[],{added:true}),
 e("batchnorm",2015,"Normalization enters the architecture","Sergey Ioffe · Christian Szegedy","Learning","Batch normalization uses mini-batch activation statistics with learned scale and shift.","batchnorm",[],{added:true}),
 e("dcgan",2015,"Convolutions for adversarial generation","Alec Radford · Luke Metz · Soumith Chintala","Generation","DCGAN studies convolutional constraints and useful adversarially learned visual features.","dcgan",[],{added:true}),
 e("graph-convolution",2016,"Convolution on irregular graphs","Michaël Defferrard · Xavier Bresson · Pierre Vandergheynst","Learning","Localized spectral filters extend shared convolutional computation to graph domains.","graphconv",[],{added:true}),
 e("layernorm",2016,"Normalization within one example","Jimmy Lei Ba · Jamie Ryan Kiros · Geoffrey Hinton","Learning","Layer normalization avoids dependence on the other examples in a mini-batch.","layernorm",[],{added:true}),
 e("rl-squared",2016,"A recurrent learner learns to adapt","Yan Duan and colleagues","Memory","RL² carries state across episodes so slow training can produce fast adaptation to new tasks.","rl2",[],{added:true}),
 e("moe",2017,"Sparse experts separate capacity and work","Noam Shazeer and colleagues","Learning","A learned router activates selected expert networks rather than all parameters for every example.","moe",[],{added:true}),
 e("maml",2017,"An initialization for fast adaptation","Chelsea Finn · Pieter Abbeel · Sergey Levine","Learning","Meta-training optimizes parameters so a small number of gradient steps works well on a new task.","maml",[],{added:true}),
 e("adamw",2017,"Weight decay is decoupled","Ilya Loshchilov · Frank Hutter","Learning","AdamW separates weight decay from adaptive gradient updates; journal and conference dates may follow the preprint.","adamw",[],{added:true}),
 e("evolution-strategies",2017,"Black-box policy search scales across workers","Tim Salimans and colleagues","Reasoning","Parallel policy perturbations offer an alternative computational trade-off to trajectory-gradient learning.","es",[],{added:true}),
 e("spiking-gradients",2019,"Learning with discrete neural events","Emre Neftci · Hesham Mostafa · Friedemann Zenke","Learning","Surrogate-gradient methods address differentiation through spiking thresholds.","spiking",[],{added:true}),
 e("muzero",2019,"Planning with learned latent dynamics","Julian Schrittwieser and colleagues","Reasoning","MuZero predicts reward, policy, and value in a learned model used for search.","muzero",[],{added:true}),
 e("simclr",2020,"Contrastive image pretraining","Ting Chen and colleagues","Vision","SimCLR learns representations from augmented views, with augmentation and projection design central to the result.","simclr",[],{added:true}),
 e("rag",2020,"Generation retrieves external evidence","Patrick Lewis and colleagues","Generation","A neural retriever supplies document context to a pretrained generator.","rag",[],{added:true}),
 e("vit",2020,"Image patches become Transformer tokens","Alexey Dosovitskiy and colleagues","Vision","Vision Transformer studies large-scale pretraining and transfer with image patches as a token sequence.","vit",[],{added:true}),
 e("lora",2021,"Adaptation through low-rank updates","Edward J. Hu and colleagues","Learning","A frozen model is adapted by training small low-rank weight updates.","lora",[],{added:true}),
 e("mae",2021,"Recovering masked image patches","Kaiming He and colleagues","Vision","Masked autoencoders learn visual representations by reconstructing missing patches.","mae",[],{added:true}),
 e("flash-attention",2022,"Exact attention with less memory traffic","Tri Dao and colleagues","Attention","Tiled attention reduces transfers between GPU memory levels while retaining the exact attention operation.","flash",[],{added:true}),
 e("react",2022,"Reasoning interleaves with actions","Shunyu Yao and colleagues","Reasoning","An agent generates a thought or plan, acts, and observes the environment before continuing.","react",[],{added:true}),
 e("flow-matching",2022,"Generation learns a probability flow","Yaron Lipman and colleagues","Generation","Flow matching regresses vector fields along selected paths from noise to data.","flow",[],{added:true}),
 e("dit",2022,"Transformers inside diffusion models","William Peebles · Saining Xie","Generation","Diffusion Transformers use attention over latent patches as a generative backbone.","dit",[],{added:true}),
 e("dreamer",2023,"Behavior learns from imagined trajectories","Danijar Hafner and colleagues","Reasoning","DreamerV3 trains behavior through a learned latent world model across diverse control domains.","dreamer",[],{added:true}),
 e("llama",2023,"Foundation-model weights reach researchers","Hugo Touvron and colleagues","Learning","LLaMA studies public-data pretraining and releases models for research access.","llama",[],{added:true}),
 e("consistency",2023,"One- and few-step generation","Yang Song and colleagues","Generation","Consistency models can be distilled from diffusion or trained directly.","consistency",[],{added:true}),
 e("qlora",2023,"Quantized bases and learned adapters","Tim Dettmers and colleagues","Learning","QLoRA combines a frozen quantized language model with low-rank adaptation.","qlora",[],{added:true}),
 e("dpo",2023,"Preferences optimize a direct objective","Rafael Rafailov and colleagues","Learning","Direct Preference Optimization avoids an explicit reward-model-plus-RL training loop.","dpo",[],{added:true}),
 e("rfdiffusion",2023,"Generative design of protein structures","Joseph L. Watson and colleagues","Generation","RFdiffusion proposes protein structures that can be assessed computationally and experimentally.","rfdiffusion",[],{added:true}),
 e("swe-bench",2023,"Software issues become agent evaluations","Carlos E. Jimenez and colleagues","Reasoning","Repository-level issue resolution requires edits, execution, and tests rather than a single code completion.","swebench",[],{added:true}),
 e("alphafold3",2024,"Predicting biomolecular complexes","Josh Abramson and colleagues","Reasoning","AlphaFold 3 uses diffusion-based prediction across multiple types of molecular components.","fold3",[],{added:true}),
 e("openvla",2024,"Vision-language pretraining meets robot action","Moo Jin Kim and colleagues","Reasoning","OpenVLA combines pretrained visual-language components with robot demonstrations for manipulation.","openvla",[],{added:true}),
 e("pi-zero",2024,"Flow matching controls robot actions","Kevin Black and colleagues","Reasoning","π₀ studies generalist robot policies across platforms; a revised paper appears in January 2026.","pi0",[],{added:true}),
 e("alphaproof",2024,"Formal proof search learns from feedback","AlphaProof team","Reasoning","The system studies reinforcement learning and formal proof search; its methodology paper follows in 2025.","alphaproof",[],{added:true}),
 e("darwin-godel-machine",2025,"Agent code evolves through evaluation","Jenny Zhang and colleagues","Reasoning","The Darwin Gödel Machine tests code-modified agents and retains an archive; it does not prove modifications beneficial. A revision appears in March 2026.","dgm",[],{added:true})
);
events.sort((a,b)=>a.year-b.year);
const trails=[
 {id:'credit',title:'How networks learn',subtitle:'From calculus to trainable depth',ids:['chain-rule','descent','amari','autodiff','backprop','vanishing','lstm','highway','resnet'],topic:'Learning',icon:'gradient'},
 {id:'remember',title:'How networks remember',subtitle:'From feedback to selective state',ids:['ising','amari-rnn','vanishing','lstm','ctc','alignment','transformer','mamba'],topic:'Memory',icon:'memory'},
 {id:'attend',title:'How networks pay attention',subtitle:'From fast weights to foundation models',ids:['fast-weights','alignment','transformer','bert','gpt3','toolformer','o1','deepseek','carbon'],topic:'Attention',icon:'attention'},
 {id:'see',title:'How networks see & create',subtitle:'From features to generated images',ids:['neocognitron','gpu-cnn','alexnet','gan','resnet','diffusion','clip','latent-diffusion'],topic:'Vision',icon:'vision'}
];
window.HistoryData={sources,eras,topics,events,trails,updated:'16 Nov 2026'};
})();
