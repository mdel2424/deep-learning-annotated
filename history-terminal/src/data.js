(function(){
'use strict';
window.HistoryData={
  "sources": {
    "history": {
      "title": "Annotated History of Modern AI and Deep Learning",
      "authors": "Jürgen Schmidhuber",
      "year": "2022–2025",
      "url": "https://people.idsia.ch/~juergen/deep-learning-history.html",
      "type": "Historical account",
      "note": "The scope of this reading edition: IDSIA-22-22, version 3 (2025). The complete original annotated bibliography is preserved below."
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
      "url": "https://www.cs.toronto.edu/~hinton/absps/fastnc.pdf",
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
      "url": "https://arxiv.org/pdf/1409.0473",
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
    "latent": {
      "title": "High-Resolution Image Synthesis with Latent Diffusion Models",
      "authors": "Robin Rombach et al.",
      "year": "2021–2022",
      "url": "https://arxiv.org/abs/2112.10752",
      "type": "Paper"
    },
    "r1": {
      "title": "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
      "authors": "DeepSeek-AI et al.",
      "year": "2025",
      "url": "https://arxiv.org/abs/2501.12948",
      "type": "Paper"
    }
  },
  "eras": [
    {
      "id": "roots",
      "n": "01",
      "name": "Mathematical roots",
      "short": "The foundations",
      "range": "1676–1959",
      "start": 1676,
      "end": 1959,
      "idea": "How can numbers learn from observations?",
      "description": "Calculus, optimization, and early network models supply the basic tools."
    },
    {
      "id": "deep",
      "n": "02",
      "name": "Learning gets deep",
      "short": "Learning gets deep",
      "range": "1960–1989",
      "start": 1960,
      "end": 1989,
      "idea": "How do hidden layers learn?",
      "description": "Trainable hierarchies, efficient derivatives, and early visual networks."
    },
    {
      "id": "memory",
      "n": "03",
      "name": "Memory & prediction",
      "short": "Networks with memory",
      "range": "1990–2009",
      "start": 1990,
      "end": 2009,
      "idea": "How does a network keep the past?",
      "description": "Prediction, fast weights, gated memory, and learning across time."
    },
    {
      "id": "scale",
      "n": "04",
      "name": "The scaling years",
      "short": "The scaling years",
      "range": "2010–2019",
      "start": 2010,
      "end": 2019,
      "idea": "What changes when we scale?",
      "description": "GPUs, visual recognition, reinforcement learning, and attention."
    },
    {
      "id": "frontier",
      "n": "05",
      "name": "Foundation models",
      "short": "The present frontier",
      "range": "2020–2025",
      "start": 2020,
      "end": 2025,
      "idea": "What can one model learn to do?",
      "description": "General-purpose pretraining, generation, tools, and reasoning."
    }
  ],
  "topics": [
    "Learning",
    "Memory",
    "Vision",
    "Attention",
    "Generation",
    "Reasoning",
    "Foundations"
  ],
  "events": [
    {
      "id": "chain-rule",
      "year": 1676,
      "title": "The chain rule",
      "authors": "Gottfried Wilhelm Leibniz",
      "topic": "Foundations",
      "summary": "The chain rule supplies the calculus of sensitivity through composed functions.",
      "source": "history",
      "links": [],
      "perspective": true,
      "lab": "gradient",
      "why": "A change in an early computation affects every computation that follows. Multiplying local derivatives tracks that sensitivity.",
      "era": "roots"
    },
    {
      "id": "least-squares",
      "year": 1805,
      "title": "Learning from error",
      "authors": "Adrien-Marie Legendre · C. F. Gauss",
      "topic": "Learning",
      "summary": "Least squares fits adjustable parameters to observations.",
      "source": "history",
      "links": [
        "chain-rule"
      ],
      "why": "A linear predictor and a squared-error objective remain useful building blocks. Calling this a neural network is a retrospective interpretation.",
      "perspective": true,
      "lab": "gradient",
      "era": "roots"
    },
    {
      "id": "descent",
      "year": 1847,
      "title": "Gradient descent",
      "authors": "Augustin-Louis Cauchy",
      "topic": "Learning",
      "summary": "Optimization follows a direction of local improvement.",
      "source": "history",
      "links": [
        "chain-rule",
        "least-squares"
      ],
      "lab": "gradient",
      "era": "roots"
    },
    {
      "id": "ising",
      "year": 1925,
      "title": "Recurrent interactions",
      "authors": "Wilhelm Lenz · Ernst Ising",
      "topic": "Memory",
      "summary": "Interconnected units settle into states through feedback.",
      "source": "history",
      "links": [],
      "perspective": true,
      "why": "The source treats this physics model as a recurrent-network ancestor; it was not a trained modern sequence model.",
      "era": "roots"
    },
    {
      "id": "perceptron",
      "year": 1958,
      "title": "The perceptron",
      "authors": "Frank Rosenblatt",
      "location": "Cornell Aeronautical Laboratory, Buffalo, New York",
      "topic": "Learning",
      "summary": "A trainable classifier combines weighted inputs with a threshold.",
      "source": "history",
      "links": [
        "least-squares"
      ],
      "era": "roots"
    },
    {
      "id": "gmdh",
      "year": 1965,
      "title": "Learning hidden layers",
      "authors": "Alexey Ivakhnenko · Valentin Lapa",
      "topic": "Learning",
      "summary": "Polynomial networks grow and select successive layers.",
      "source": "history",
      "links": [
        "least-squares"
      ],
      "perspective": true,
      "why": "Polynomial networks learn and select multiple hidden layers before the present terminology.",
      "era": "deep"
    },
    {
      "id": "amari",
      "year": 1967,
      "title": "Gradient learning in multilayer nets",
      "authors": "Shun-Ichi Amari",
      "topic": "Learning",
      "summary": "Stochastic gradient methods train multilayer networks.",
      "source": "history",
      "links": [
        "descent",
        "gmdh"
      ],
      "lab": "gradient",
      "displayYear": "1967–68",
      "era": "deep"
    },
    {
      "id": "autodiff",
      "year": 1970,
      "title": "Efficient reverse-mode differentiation",
      "authors": "Seppo Linnainmaa",
      "topic": "Learning",
      "summary": "Reverse-mode automatic differentiation makes derivative calculation efficient.",
      "source": "history",
      "links": [
        "chain-rule"
      ],
      "why": "The calculus rule and an efficient algorithm for applying it are separate contributions.",
      "lab": "gradient",
      "era": "deep"
    },
    {
      "id": "amari-rnn",
      "year": 1972,
      "title": "Adaptive recurrent networks",
      "authors": "Shun-Ichi Amari",
      "topic": "Memory",
      "summary": "Recurrent connections become trainable.",
      "source": "history",
      "links": [
        "ising",
        "amari"
      ],
      "era": "deep"
    },
    {
      "id": "neocognitron",
      "year": 1979,
      "title": "Hierarchies for vision",
      "authors": "Kunihiko Fukushima",
      "location": "NHK Broadcasting Science Research Laboratories, Tokyo",
      "topic": "Vision",
      "summary": "The Neocognitron alternates feature extraction and downsampling.",
      "source": "history",
      "links": [],
      "displayYear": "1979–80",
      "lab": "vision",
      "era": "deep"
    },
    {
      "id": "backprop",
      "year": 1986,
      "title": "Backpropagation reaches a wider audience",
      "authors": "David Rumelhart · Geoffrey Hinton · Ronald Williams",
      "topic": "Learning",
      "summary": "Experiments show how back-propagated errors help hidden units learn useful internal representations. The paper becomes a major point of reference for neural-network training.",
      "source": "backprop",
      "links": [
        "autodiff",
        "amari"
      ],
      "lab": "gradient",
      "why": "Popularization and invention have different dates. This record sits alongside the earlier reverse-mode and gradient-learning records.",
      "era": "deep"
    },
    {
      "id": "curiosity",
      "year": 1990,
      "title": "Learning through curiosity",
      "authors": "Jürgen Schmidhuber",
      "topic": "Reasoning",
      "summary": "A controller seeks experiences a predictor cannot yet explain.",
      "source": "history",
      "links": [],
      "why": "This is an early adversarial prediction setup; the 2014 GAN formulation has its own record.",
      "era": "memory"
    },
    {
      "id": "fast-weights",
      "year": 1991,
      "title": "Networks that write other networks",
      "authors": "Jürgen Schmidhuber",
      "topic": "Attention",
      "summary": "A slowly learned network changes another network’s fast weights while processing a sequence. Later work relates particular fast-weight updates to linear attention.",
      "source": "fast",
      "links": [
        "amari-rnn"
      ],
      "why": "A mathematical connection to linear attention is distinct from claiming the complete 2017 Transformer architecture existed in 1991.",
      "era": "memory"
    },
    {
      "id": "pretraining",
      "year": 1991,
      "title": "Prediction before supervision",
      "authors": "Jürgen Schmidhuber",
      "topic": "Learning",
      "summary": "Self-supervised recurrent hierarchies compress sequences before downstream learning.",
      "source": "history",
      "links": [
        "amari-rnn"
      ],
      "era": "memory"
    },
    {
      "id": "vanishing",
      "year": 1991,
      "title": "The vanishing-gradient problem",
      "authors": "Sepp Hochreiter",
      "topic": "Memory",
      "summary": "Repeated derivatives can shrink or amplify learning signals.",
      "source": "lstm",
      "links": [
        "chain-rule",
        "amari-rnn"
      ],
      "lab": "memory",
      "why": "The 1997 LSTM paper reviews Hochreiter’s 1991 analysis. A signal that fades across time cannot easily teach a distant earlier event.",
      "era": "memory"
    },
    {
      "id": "lstm",
      "year": 1997,
      "title": "Long short-term memory",
      "authors": "Sepp Hochreiter · Jürgen Schmidhuber",
      "location": "Technical University of Munich · IDSIA, Lugano",
      "topic": "Memory",
      "summary": "Gated memory cells create a route for error signals to persist across long sequences. The architecture addresses the difficulty of learning dependencies over time.",
      "source": "lstm",
      "links": [
        "vanishing",
        "amari-rnn"
      ],
      "lab": "memory",
      "why": "Memory is controlled, not automatic. Later variants add forget gates; the lab isolates one gradient path rather than implementing a full LSTM.",
      "era": "memory"
    },
    {
      "id": "ctc",
      "year": 2006,
      "title": "Learning without frame-by-frame labels",
      "authors": "Alex Graves · Santiago Fernández · Faustino Gomez · Jürgen Schmidhuber",
      "topic": "Memory",
      "summary": "Connectionist Temporal Classification trains sequence models when input frames and target labels are not already aligned. It supports end-to-end speech and handwriting recognition.",
      "source": "ctc",
      "links": [
        "lstm"
      ],
      "era": "memory"
    },
    {
      "id": "dbn",
      "year": 2006,
      "title": "Layer-wise pretraining returns",
      "authors": "Geoffrey Hinton · Simon Osindero · Yee-Whye Teh",
      "location": "University of Toronto · National University of Singapore",
      "topic": "Learning",
      "summary": "A learning algorithm for deep belief networks trains representations one layer at a time. Unsupervised initialization helps deep networks before later supervised fine-tuning.",
      "source": "dbn",
      "links": [
        "pretraining",
        "gmdh"
      ],
      "era": "memory"
    },
    {
      "id": "gpu-cnn",
      "year": 2011,
      "title": "Convolutional networks on GPUs",
      "authors": "Dan Cireşan · Ueli Meier · Jonathan Masci · Luca Gambardella · Jürgen Schmidhuber",
      "topic": "Vision",
      "summary": "A fast GPU implementation trains convolutional networks for image and digit classification. Learned hierarchical features and parallel hardware make deeper experiments practical.",
      "source": "gpu",
      "links": [
        "neocognitron",
        "backprop"
      ],
      "lab": "vision",
      "era": "scale"
    },
    {
      "id": "alexnet",
      "year": 2012,
      "title": "ImageNet changes the scale",
      "authors": "Alex Krizhevsky · Ilya Sutskever · Geoffrey Hinton",
      "location": "University of Toronto, Canada",
      "topic": "Vision",
      "summary": "AlexNet combines deep convolutions, GPU training, rectified activations, and regularization. Strong ImageNet results draw widespread attention to deep visual recognition.",
      "source": "alex",
      "links": [
        "gpu-cnn",
        "neocognitron"
      ],
      "lab": "vision",
      "era": "scale"
    },
    {
      "id": "dqn",
      "year": 2013,
      "title": "Learning actions from pixels",
      "authors": "Volodymyr Mnih and colleagues",
      "topic": "Reasoning",
      "summary": "A convolutional network learns action values from Atari frames using reinforcement learning. Visual representations and reward-driven control are trained together.",
      "source": "dqn",
      "links": [
        "gpu-cnn",
        "curiosity"
      ],
      "era": "scale"
    },
    {
      "id": "gan",
      "year": 2014,
      "title": "Generation as a two-player game",
      "authors": "Ian Goodfellow and colleagues",
      "topic": "Generation",
      "summary": "A generator learns to produce samples while a discriminator learns to distinguish generated samples from data. Their opposing objectives define a generative adversarial training procedure.",
      "source": "gan",
      "links": [
        "curiosity"
      ],
      "era": "scale"
    },
    {
      "id": "alignment",
      "year": 2014,
      "title": "Attention learns where to look",
      "authors": "Dzmitry Bahdanau · Kyunghyun Cho · Yoshua Bengio",
      "location": "Jacobs University Bremen · Université de Montréal",
      "topic": "Attention",
      "summary": "A translation model learns a soft alignment over source positions for each output word, reducing reliance on a single fixed-length sentence representation.",
      "source": "align",
      "links": [
        "lstm"
      ],
      "lab": "attention",
      "era": "scale"
    },
    {
      "id": "highway",
      "year": 2015,
      "title": "Gates open paths through depth",
      "authors": "Rupesh Kumar Srivastava · Klaus Greff · Jürgen Schmidhuber",
      "topic": "Learning",
      "summary": "Highway Networks use learned gates to control information flow through deep feedforward networks, enabling direct gradient-based training of networks with hundreds of layers.",
      "source": "highway",
      "links": [
        "lstm",
        "vanishing"
      ],
      "era": "scale"
    },
    {
      "id": "resnet",
      "year": 2015,
      "title": "Learning a residual change",
      "authors": "Kaiming He · Xiangyu Zhang · Shaoqing Ren · Jian Sun",
      "topic": "Vision",
      "summary": "Residual blocks learn a change relative to their input. Shortcut connections ease optimization, allowing much deeper visual networks and strong recognition results.",
      "source": "resnet",
      "links": [
        "highway",
        "vanishing",
        "alexnet"
      ],
      "era": "scale"
    },
    {
      "id": "alphago",
      "year": 2016,
      "title": "Neural networks meet tree search",
      "authors": "David Silver and colleagues",
      "topic": "Reasoning",
      "summary": "AlphaGo combines policy and value networks with search. Training from human games and self-play helps guide decisions in a large game tree.",
      "source": "go",
      "links": [
        "dqn"
      ],
      "era": "scale"
    },
    {
      "id": "transformer",
      "year": 2017,
      "title": "Attention becomes the architecture",
      "authors": "Ashish Vaswani and colleagues",
      "topic": "Attention",
      "summary": "The Transformer replaces recurrence and convolution in its sequence-transduction architecture with attention. Parallel computation and context-dependent token interactions become central to later language models.",
      "source": "transformer",
      "links": [
        "alignment",
        "fast-weights"
      ],
      "lab": "attention",
      "why": "Standard dense self-attention creates pairwise token interactions. Its attention matrix grows quadratically with sequence length; efficient variants change that trade-off.",
      "era": "scale"
    },
    {
      "id": "bert",
      "year": 2018,
      "title": "Bidirectional language pretraining",
      "authors": "Jacob Devlin · Ming-Wei Chang · Kenton Lee · Kristina Toutanova",
      "topic": "Learning",
      "summary": "BERT pretrains a bidirectional Transformer on masked-token prediction, then fine-tunes it for downstream language-understanding tasks.",
      "source": "bert",
      "links": [
        "transformer",
        "pretraining"
      ],
      "era": "scale"
    },
    {
      "id": "gpt3",
      "year": 2020,
      "title": "Tasks described in context",
      "authors": "Tom Brown and colleagues",
      "topic": "Generation",
      "summary": "GPT-3 demonstrates few-shot task performance from examples in a prompt, without updating model weights for each new task in the evaluation.",
      "source": "gpt3",
      "links": [
        "transformer"
      ],
      "era": "frontier"
    },
    {
      "id": "diffusion",
      "year": 2020,
      "title": "Generation by learned denoising",
      "authors": "Jonathan Ho · Ajay Jain · Pieter Abbeel",
      "topic": "Generation",
      "summary": "Denoising diffusion models learn to reverse a noising process. A sequence of learned denoising steps produces images from noise.",
      "source": "ddpm",
      "links": [
        "gan"
      ],
      "era": "frontier"
    },
    {
      "id": "latent-diffusion",
      "year": 2021,
      "title": "Denoising in a compact space",
      "authors": "Robin Rombach and colleagues",
      "topic": "Generation",
      "summary": "Latent diffusion performs denoising in the representation of a pretrained autoencoder, reducing the cost of high-resolution image synthesis. Cross-attention supports conditioning.",
      "source": "latent",
      "links": [
        "diffusion",
        "alignment"
      ],
      "displayYear": "2021–22",
      "era": "frontier"
    },
    {
      "id": "deepseek",
      "year": 2025,
      "title": "Reasoning through reinforcement",
      "authors": "DeepSeek-AI and colleagues",
      "topic": "Reasoning",
      "summary": "DeepSeek-R1 studies reinforcement learning for reasoning and distillation into smaller models. R1-Zero explores reasoning behavior without an initial supervised fine-tuning stage.",
      "source": "r1",
      "links": [
        "pretraining"
      ],
      "why": "R1 and R1-Zero use different training recipes. Distinguishing them avoids treating the entire R1 pipeline as reinforcement learning alone.",
      "era": "frontier"
    }
  ],
  "trails": [
    {
      "id": "credit",
      "title": "How networks learn",
      "subtitle": "From calculus to trainable depth",
      "ids": [
        "chain-rule",
        "descent",
        "amari",
        "autodiff",
        "backprop",
        "vanishing",
        "lstm",
        "highway",
        "resnet"
      ],
      "topic": "Learning",
      "icon": "gradient"
    },
    {
      "id": "remember",
      "title": "How networks remember",
      "subtitle": "From feedback to learned memory",
      "ids": [
        "ising",
        "amari-rnn",
        "vanishing",
        "lstm",
        "ctc",
        "alignment",
        "transformer"
      ],
      "topic": "Memory",
      "icon": "memory"
    },
    {
      "id": "attend",
      "title": "How networks pay attention",
      "subtitle": "From fast weights to foundation models",
      "ids": [
        "fast-weights",
        "alignment",
        "transformer",
        "bert",
        "gpt3",
        "deepseek"
      ],
      "topic": "Attention",
      "icon": "attention"
    },
    {
      "id": "see",
      "title": "How networks see & create",
      "subtitle": "From features to generated images",
      "ids": [
        "neocognitron",
        "gpu-cnn",
        "alexnet",
        "gan",
        "resnet",
        "diffusion",
        "latent-diffusion"
      ],
      "topic": "Vision",
      "icon": "vision"
    }
  ],
  "updated": "2025 source edition (v3)"
};
})();
