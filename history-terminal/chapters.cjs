/* Field-centered historical synthesis. Adapted material: CC BY-NC-SA 4.0.
   Research additions checked through 2026-11-16; see RESEARCH-NOTES.md. */
module.exports=[
  {
    "id": "mathematics",
    "number": "01",
    "title": "The mathematical foundations",
    "years": "1676–1847",
    "short": "Mathematical foundations",
    "image": {
      "file": "cauchy178%2B6x288.jpg",
      "name": "Augustin-Louis Cauchy",
      "year": "Gradient descent, 1847"
    },
    "sections": [
      {
        "heading": "Before 1956: Several histories of artificial intelligence",
        "text": [
          "Machine learning assigns credit to computations, observations, and actions that influence an outcome. A historical account asks a related question: which mathematical tools, architectures, learning rules, and engineering changes made a later result possible?",
          "Artificial intelligence has several overlapping histories. Theorem proving, expert systems, logic programming, and heuristic search were prominent in early accounts. Statistical learning added kernel methods, probabilistic inference, trees, ensembles, swarm methods, and evolutionary search. Neural learning connects these traditions to older calculus, optimization, feedback, and representation learning.",
          "The name artificial intelligence dates to the 1956 Dartmouth meeting; practical and theoretical predecessors are older. Torres y Quevedo’s chess machine of 1914, the Macy conferences of 1946–53, and the 1951 Paris conference on calculating machines and human thought belong to that prehistory. Much related work used the name cybernetics.",
          "This survey follows mechanisms through dated milestones. A mathematical identity, an effective learning algorithm, a working implementation, a benchmark result, and widespread adoption are different contributions. Publication dates and experimental conditions matter when comparing them. The 2015 survey supplies a technical backbone; subsequent papers extend each thread through 16 November 2026."
        ],
        "refs": [
          "history",
          "survey2015"
        ],
        "sourceAnchors": [
          "intro",
          "abstract"
        ],
        "id": "mathematics-why-histories-of-ai-change"
      },
      {
        "heading": "1676–1951: Chain rule and gradient-based credit assignment",
        "text": [
          "A neural network produces an answer through a sequence of computations. To improve that answer, we need to know which earlier choices contributed to its error. This is the problem of credit assignment: how much should each adjustable connection change?",
          "The chain rule, traced to Leibniz’s work of 1676 and later explained by l’Hospital, describes sensitivity through a composition of functions. Changing an early value affects later values through the intervening local derivatives. The same question applies to a short formula and to a neural computation with many thousands of stages.",
          "Backpropagation is an efficient algorithm for applying the chain rule over a computational graph. The calculus identity and the algorithm that reuses intermediate derivatives have different historical origins.",
          "The calculus lineage itself has predecessors. Earlier mathematical foundations include Archimedes’ work on areas, volumes, and infinitesimal reasoning, and Madhava and the Kerala school’s later contributions. Publication history distinguishes Leibniz’s published calculus of 1684, Newton’s earlier unpublished work, and the narrower dating of the chain rule, later explained by l’Hospital in 1696. A priority dispute over calculus does not settle every component’s publication history.",
          "Leibniz also connected formal reasoning with machines. His arithmetic machine of 1673, binary-computation principles of 1679, and Algebra of Thought of 1686 connect mechanical calculation to formal computation. The latter is described as deductively equivalent to Boolean algebra. His proposed universal symbolic language and calculus of reasoning expressed the ambition to answer questions by calculation, centuries before programmable electronic computers.",
          "Cauchy’s 1847 gradient method was followed by later formulations, including Hadamard’s. Robbins and Monro’s 1951 stochastic approximation supplied the lineage of stochastic gradient methods: updates use noisy or partial observations rather than requiring an exact full-data calculation each time. The mathematical derivative, the optimization rule, and an efficient implementation remain separate ingredients."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "chainrule"
        ],
        "id": "mathematics-credit-assignment-starts-with-calculus"
      },
      {
        "heading": "1795–1805: Least squares and linear prediction",
        "text": [
          "Least squares makes the connection to learning concrete. A predictor combines its inputs with adjustable weights, compares the prediction with an observation, and seeks weights that minimize the sum of squared errors. Legendre published the method in 1805; Gauss is associated with earlier work and its astronomical applications.",
          "Least squares was not described in neural terminology at the time. Its weighted predictor and squared-error objective are nevertheless mathematically identical to a linear neural predictor, connecting modern learning with a longer statistical and engineering tradition.",
          "Gradient descent supplies an iterative approach to adjustment. Associated here with Cauchy’s 1847 work, it moves parameters against the local gradient of an objective. The objective says what a good prediction means; the derivative says how a small change might improve it.",
          "Gauss’s recovery of Ceres in 1801 illustrates prediction from noisy astronomical observations. Fitting past measurements can support a successful prediction outside those measurements. That connection to generalization is more useful than equating a nineteenth-century astronomical calculation with the full architecture of a contemporary language model.",
          "The term neural network is retrospective here: Valentin’s microscopic nerve-cell image dates to 1836, and Waldeyer’s term neuron to 1891. Gauss also made foundational contributions to algebra, elimination, probability, geometry, astronomy, and physics. Modern engineering uses this shared mathematical infrastructure even when it adopts new terminology."
        ],
        "refs": [
          "history"
        ],
        "demo": "gradient",
        "sourceAnchors": [
          "firstnn",
          "chainrule"
        ],
        "id": "mathematics-fitting-observations-before-neural-networks"
      },
      {
        "id": "credit-assignment-paths",
        "heading": "2015 framework: Events, paths, and the meaning of depth",
        "text": [
          "Represent a computation as a sequence of events. An event reads earlier values, combines them with parameters, and produces a new value. A feedforward network yields an acyclic dependency graph; unfolding a recurrent network through time produces another event graph, with the same weights reused at multiple events.",
          "A credit-assignment path follows causal links between events whose influence on a later outcome must be learned. Its depth can exceed the number of distinct layers or parameter sets. A recurrent network with a compact state may therefore confront a much deeper learning problem than a large feedforward network evaluated only once.",
          "Three depths should be distinguished: the path the problem actually requires, the paths the architecture makes available, and the paths the chosen training procedure can successfully use. More layers, more parameters, longer context, and more reasoning tokens measure different resources. A large model is not automatically better at learning a long dependency."
        ],
        "refs": [
          "survey2015"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "recurring-learning-themes",
        "heading": "Recurring themes: Dynamic programming, representations, and compression",
        "text": [
          "Dynamic programming reuses intermediate results. Reverse accumulation reuses derivatives along a computation, while value-based reinforcement learning reuses estimates of future consequences. Their objectives differ, but both exploit shared subproblems.",
          "Supervised, self-supervised, and reward-driven learning can all produce hierarchies of representations. A useful internal representation may shorten the effective path between an observation and a decision, expose predictable structure, or support transfer to another task.",
          "Minimum description length links prediction with compression: an explanation is useful when its cost plus the cost of encoding remaining errors is small. A short network description, shared parameters, a compressed state, and a distilled policy impose different kinds of structure. The cost of computing with that description remains an additional constraint."
        ],
        "refs": [
          "survey2015"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "early-networks",
    "number": "02",
    "title": "Networks, memory, and computation",
    "years": "1920–1958",
    "short": "Early networks & computation",
    "image": {
      "file": "turing178x178.jpg",
      "name": "Alan Turing",
      "year": "Computation and learning"
    },
    "sections": [
      {
        "heading": "1920–1958: Feedback, logical units, and trainable classifiers",
        "text": [
          "A feedforward network passes information in one direction. A recurrent network contains feedback: its current state can affect a later state, allowing the past to influence subsequent computation. Architecture and learning are different questions. A recurrent system can have feedback without possessing an algorithm that learns useful sequences.",
          "The Lenz–Ising models of the 1920s describe interacting units that settle into configurations. They arose in physics and provide an architectural ancestor for recurrent neural models. A physical equilibrium system is distinct from a trained model of sequences.",
          "McCulloch and Pitts studied networks of logical units in 1943. Rosenblatt’s perceptron work in 1958 brought an adaptive classifier to the foreground. His multilayer arrangements also included fixed internal connections and a trainable output layer. Having several layers was not yet the same as learning the hidden representations in all of them."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "rnn",
          "mlp"
        ],
        "id": "early-networks-feedback-comes-before-learned-memory"
      },
      {
        "heading": "1958–1962: Multilayer networks before general hidden-layer training",
        "text": [
          "Konorski in 1948 and Hebb in 1949 discussed changes in connections through experience. Farley and Clark’s work, Rosenblatt’s threshold perceptron, Widrow and Hoff’s Adaline, and Selfridge’s Pandemonium represent further approaches to adaptive classification. Differentiable linear prediction remains a building block inside modern models; threshold classifiers and logical units follow different learning and computational assumptions.",
          "Rosenblatt’s 1958 multilayer perceptron used a randomized, fixed first layer and an adaptive output layer. Such a system can transform its inputs, but its hidden features do not learn. Later extreme learning machines likewise combined fixed hidden features with learned output weights. Steinbuch, Joseph, and Selfridge also discussed multilayer arrangements around 1959–61.",
          "Joseph considered training hidden units in 1961, and Rosenblatt wrote of back-propagating errors in 1962. That phrase and those preliminary ideas should be distinguished from a demonstrated general algorithm for training deep multilayer networks. Sharing a name, an architecture diagram, or an aspiration does not establish that the same efficient learning method was already available."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "firstnn",
          "mlp"
        ],
        "id": "early-networks-learning-an-output-is-different-from-learning-a-representation"
      },
      {
        "heading": "1972–1982: Associative memory and recurrent learning",
        "text": [
          "Amari made the Lenz–Ising architecture adaptive in 1972, learning associations between input and output patterns by modifying weights. Related work includes Grossberg on biological networks, Marr, Kohonen, and Nakano. Amari’s associative-memory equations preceded the related Hopfield model of 1982, which brought a particularly influential energy-based account and capacity analysis.",
          "An associative memory that relaxes toward an equilibrium after a static input differs from a recurrent network that processes a continuing sequence. Amari also considered a sequence-processing generalization. Feedback alone does not determine the task, the learning procedure, or the kind of memory.",
          "McCulloch and Pitts’ 1943 logical networks and Kleene’s 1956 formal analysis belong to the architecture lineage. Turing’s 1948 discussion of unorganized machines, learning, and evolution anticipated further possibilities but appeared much later in print. A precursor of the conversational test associated with Turing can be found in Descartes; resemblance between proposals should be kept distinct from their later names and implementations."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "rnn",
          "learningRNN"
        ],
        "id": "early-networks-association-equilibrium-and-sequences"
      }
    ]
  },
  {
    "id": "deep-learning",
    "number": "03",
    "title": "Learning through hidden layers",
    "years": "1960–2019",
    "short": "Hidden layers & backpropagation",
    "image": {
      "file": "kelley178x288.jpg",
      "name": "Henry J. Kelley",
      "year": "A control-theory precursor, 1960"
    },
    "sections": [
      {
        "heading": "1965–1968: Layer-wise growth and end-to-end learning",
        "text": [
          "What makes a network deep is not merely the presence of intermediate units, but the opportunity to build useful intermediate representations. The challenge is to discover those representations from observations instead of specifying them all by hand.",
          "Ivakhnenko and Lapa’s 1965 polynomial networks supplied an early working method for learning multiple hidden layers. Their polynomial networks were constructed and trained layer by layer, with validation used to select useful components. A later 1971 publication described a network with eight layers.",
          "Amari’s work in 1967–68 took another route: stochastic gradient methods for multilayer networks. These contributions make the history broader than a single laboratory, country, or rediscovery. They also show that learning hidden layers did not begin with the terminology that later became familiar.",
          "In the Group Method of Data Handling lineage, regression trains candidate units using locally available inputs; polynomial combinations can include multiplicative gates. A separate validation set helps select and prune the growing network. Depth and width can therefore be chosen for the problem rather than fixed entirely in advance. This is a route to distributed hierarchical representations that does not require a biologically implausible global backward pass.",
          "Ivakhnenko and Lapa worked in a Soviet research environment with strong mathematics, space achievements, and support for exploratory science. Layer-wise growth, pruning, local learning, and validation-based model selection therefore predate many later systems. Later algorithms should be compared by their objectives and mechanics as well as by their names.",
          "Amari and his student Saito demonstrated a five-layer arrangement with two adjustable layers on nonlinearly separable classes. This non-incremental, end-to-end stochastic optimization differs from Ivakhnenko’s layer-wise growth, and from later efficient backpropagation. Related contributions include Tsypkin’s earlier online gradient learning for nonlinear systems and Galushkin’s work from 1970 onward. These lines of research continued outside the English-speaking centers often emphasized in shorter histories."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "1stdl",
          "2nddl"
        ],
        "id": "deep-learning-growing-a-hierarchy"
      },
      {
        "heading": "1960–1986: Efficient reverse-mode differentiation",
        "text": [
          "For a large network, calculating a separate derivative from scratch for every weight would repeat enormous amounts of work. Reverse-mode automatic differentiation reuses intermediate results. Starting from the output, it accumulates the contribution of each operation as it moves backward through the graph.",
          "Control-theory precursors appeared in 1960, followed by Linnainmaa’s general reverse-mode formulation in 1970. Werbos described a neural application in 1982. Rumelhart, Hinton, and Williams’ influential 1986 experiments showed learned hidden representations and helped establish backpropagation as a practical neural-learning method.",
          "The practical recipe connects the first chapter to this one: choose an error measure, compute its derivatives with respect to the weights, and use those derivatives to update the model. Efficient credit assignment makes it possible for the internal features to change along with the output.",
          "The distinction from control-theory precursors concerns generality and reuse. Kelley, Dreyfus, and Bryson propagated derivative information between successive stages through Jacobian calculations. Linnainmaa’s formulation addressed general computational dependencies, including links across stages and opportunities to exploit sparsity. It is this efficient reverse accumulation, rather than merely writing the chain rule, that underlies modern automatic differentiation.",
          "The 1982 neural application and the earlier 1974 thesis are distinct publication records. By the mid-1980s, improving access to desktop computation also made experimental demonstrations of learned representations more practical.",
          "Minsky and Papert’s 1969 analysis concerned restricted perceptrons. It did not eliminate existing multilayer methods or the continuing development of convolutional networks. Research continued across different countries and traditions; a chronology built only from later popular papers can hide that continuity. The original annotated bibliography preserves the detailed priority debates."
        ],
        "refs": [
          "history",
          "backprop"
        ],
        "sourceAnchors": [
          "backprop"
        ],
        "id": "deep-learning-calculating-many-derivatives-efficiently"
      },
      {
        "heading": "1981–1990s: Fast weights, graphs, and stochastic connections",
        "text": [
          "The 1980s and 1990s brought architectures for objects with structure, not just fixed-length input vectors. Pollack proposed recursive representations in 1987; Sperduti, Goller, and Küchler extended methods for trees and graphs in the following years. Shared transformations can build a representation of a larger structure from the representations of its parts. This line supplies a history for graph neural networks and learned embeddings of structured objects.",
          "Hanson’s 1990 stochastic delta rule randomized connection strengths, providing an early precedent for stochastic regularization. The early stochastic rule and later dropout implementations are distinct algorithms. Other recurrent learning methods include backpropagation through time, real-time recurrent learning, and early long-term-memory proposals. These learning rules differ in how they retain state and compute the consequences of a weight change.",
          "Fast-changing connections were already explored by von der Malsburg in 1981 and others. Later fast-weight programmers added a learned mechanism for writing those connections. Keeping architectures, stochastic regularizers, derivative algorithms, and short-lived memory mechanisms distinct prevents several independent ideas from disappearing into one label.",
          "Other recurrent work developed ways to train through time or update sensitivities online, together with associative, competitive, and self-organizing networks. Related lines include backpropagation-through-time, real-time recurrent learning, Boltzmann-machine and earlier statistical-physics connections, Kohonen maps, and evolutionary neural learning. These parallel lines prevent the history from collapsing into a single sequence of feedforward architectures."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "graph"
        ],
        "id": "deep-learning-learning-over-graphs-and-with-stochastic-connections"
      },
      {
        "id": "graphs-after-2015",
        "heading": "2016–: Learning on irregular domains",
        "text": [
          "Graph convolution extends shared local computation beyond the regular pixel grid. Defferrard, Bresson, and Vandergheynst’s 2016 spectral construction used localized filters defined through graph operators. It supplied an efficient way to learn features on domains such as document graphs and brain connectomes.",
          "The key architectural question is how a node’s representation should depend on its neighbors while respecting the structure of the data. Graph structure can encode relations that a flat sequence or image grid would otherwise need to rediscover. The older recursive-network lineage and later graph-filter formulations are related contributions, with different representations and algorithms."
        ],
        "refs": [
          "graphconv",
          "history"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "adaptive-optimization",
        "heading": "2014–2019: Adaptive updates and decoupled weight decay",
        "text": [
          "Gradient-based learning depends on more than the availability of derivatives. Momentum, curvature information, adaptive step sizes, and gradient clipping address different optimization difficulties. Earlier work included Hessian-free recurrent optimization and the adaptive learning-rate methods AdaGrad, AdaDelta, and RMSProp.",
          "Adam, posted in December 2014 and presented in 2015, used running first- and second-moment estimates of gradients to scale updates. AdamW, proposed in 2017 and published in 2019, separated weight decay from the gradient-driven adaptive update. An L2 penalty inside an adaptive optimizer is not generally equivalent to that decoupled operation.",
          "Regularization also includes data augmentation, early stopping, noise, pruning, and constraints on a model’s description. Dropout’s 2012 formulation randomly omitted feature detectors during training to reduce co-adaptation. These tools address generalization and optimization in different ways; an improvement on one benchmark does not fix their behavior on every data distribution."
        ],
        "refs": [
          "survey2015",
          "adam",
          "adamw",
          "dropout"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "normalization",
        "heading": "2015–2016: Normalizing activations for deeper learning",
        "text": [
          "Batch normalization in 2015 made normalization part of the learned architecture, using mini-batch statistics together with trainable scale and shift. It supported faster training in the reported experiments and interacted with initialization, learning rates, and regularization.",
          "Layer normalization in 2016 instead computed statistics across a layer’s features within one example. It avoided dependence on other examples in the mini-batch and could be applied separately at each recurrent time step. The normalization operation and the surrounding residual path jointly affect the dynamics of a deep model.",
          "A training benefit and an explanation of that benefit are separate research questions. The original batch-normalization paper motivated its design through internal covariate shift; reporting the observed effect does not require treating that motivation as a complete theory of optimization."
        ],
        "refs": [
          "batchnorm",
          "layernorm"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "memory",
    "number": "04",
    "title": "Prediction, curiosity, and memory",
    "years": "1987–2025",
    "short": "Prediction & memory",
    "sections": [
      {
        "heading": "1991–2006: Predictive hierarchies and self-supervised pretraining",
        "text": [
          "A prediction task can supply its own training signal. The next observation becomes the target for the current prediction, without someone labeling every step. In the early 1990s, Schmidhuber explored recurrent hierarchies that learned to predict and compress sequences. Higher levels received the parts that lower levels failed to predict.",
          "This approach connects self-supervised pretraining, hierarchical representations, and transferring knowledge between networks. Later deep belief networks offered a different form of layer-wise unsupervised pretraining for feedforward architectures. These are related strategies with distinct models, objectives, and publication histories.",
          "Artificial curiosity adds an agent to this picture. A controller can seek experiences that surprise a predictor, producing a changing learning challenge. This connects representation learning with exploration: the learner helps choose the observations from which it will learn. The 2014 GAN formulation belongs to a later, separately documented generative setting.",
          "In the neural sequence chunker or neural history compressor of 1991, each recurrent predictor passes its unexpected inputs upward. Higher levels therefore operate on shorter, less predictable sequences and develop their own time scales. The compressed description helps a downstream supervised task. A continuous version appeared in 1993, with reported tasks with credit-assignment depth above 1,000 stages. Depth here counts successive computational stages, including repeated uses of recurrent weights.",
          "Recurrent systems are a more general computational substrate than a fixed feedforward pass: with appropriate state and resources they can execute arbitrarily long programs. That is an expressivity statement, not evidence that a particular trained RNN has learned a general intelligence. A fixed feedforward component can also be embedded in a larger stateful computational system.",
          "The 2006 deep-belief-network work used a different, feedforward probabilistic stack. The two pretraining traditions share an interest in reducing description length or negative log probability at successive levels. Conversely, Cireşan’s 2010 GPU work showed that unsupervised pretraining was unnecessary for important deep feedforward recognition tasks. Pretraining can be useful without being a universal requirement."
        ],
        "refs": [
          "history",
          "dbn",
          "gan"
        ],
        "sourceAnchors": [
          "unsupdl",
          "gan"
        ],
        "id": "memory-learning-from-what-happens-next"
      },
      {
        "heading": "1990–2014: Curiosity, adversarial learning, and disentangling",
        "text": [
          "The 1990–91 curiosity setup used two adaptive neural networks. A stochastic controller generated actions, while a predictor or world model learned their consequences. The controller sought outcomes the predictor found difficult to predict; the predictor tried to reduce that error. This minimax interaction makes the learner’s own behavior help generate its training data. The world model can also support online planning over action sequences.",
          "The 1990–91 controller–predictor game and the 2014 GAN share opposing neural objectives but solve different problems. In the later generative setting, a discriminator distinguishes real from generated examples while a generator learns to fool it. Image synthesis was a major application of that formulation. Earlier adversarial games and generative models such as hidden Markov models provide other precedents.",
          "Curiosity based solely on prediction error can favor unlearnable randomness. Alternatives use learning progress, information gain, and improved compression: experiences become attractive because the learner can get better at explaining them. The 1997 work also designed surprising experiments in abstract internal representations rather than only raw sensory data. PowerPlay later searched for new tasks and solver changes that preserve old skills while expanding what can be solved.",
          "Predictability minimization, introduced in 1991 and applied to images in 1996, was another adversarial arrangement. Predictors tried to infer components of a representation from other components, while the encoder worked against that prediction to reduce redundancy. Its aim was disentangled representations, rather than realistic image synthesis. The history therefore contains multiple adversarial uses, not a single generative trick.",
          "Adversarial generation found uses in synthesis, healthcare, and deepfakes. Diffusion-based generation later supplied another route, connected to stochastic processes and nonequilibrium physics. A change in generative objective can be as consequential as a larger network."
        ],
        "refs": [
          "history",
          "gan",
          "ddpm",
          "latent"
        ],
        "sourceAnchors": [
          "gan"
        ],
        "id": "memory-curiosity-world-models-and-disentangling-data"
      },
      {
        "heading": "1991–2025: Compression and knowledge distillation",
        "text": [
          "The history compressor also supplied a teacher–student idea in 1991. A student network learned to reproduce a teacher’s behavior, while rehearsing earlier skills to avoid forgetting them. This was called collapsing or compressing one network into another; later terminology includes distillation and behavioral cloning. The two networks could be recurrent and work at different time scales.",
          "Distillation transfers behavior, not necessarily the teacher’s architecture or internal explanation. A teacher that predicts conditional expectations can supply targets without a human labeling each example. The bibliography preserves subsequent compression and distillation work so that the early principle and later methods can be compared.",
          "A controller that learns when to query a world model, as in proposals from 2015 and 2018, can also be consolidated with that model. Distilling an expensive sequence of internal computations into a cheaper policy connects learned reasoning to earlier teacher–student methods. Later reasoning-model pipelines combine this general strategy with different data, objectives, and reinforcement-learning procedures."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "unsupdl",
          "distill"
        ],
        "id": "memory-transferring-a-teacher-s-knowledge"
      },
      {
        "heading": "1991–2009: Gradient flow, LSTM, and sequence alignment",
        "text": [
          "In a recurrent network, a training signal often has to pass through many successive operations. Repeated multiplication can make that signal very small or very large. A network may retain a state in the forward computation while struggling to learn which distant event should have changed it.",
          "Hochreiter’s 1991 analysis made this difficulty explicit. Long Short-Term Memory, published by Hochreiter and Schmidhuber in 1997, introduced a memory architecture with a path designed to preserve error flow. Later developments, including forget gates, made the handling of stored information more flexible.",
          "LSTM became important in speech, handwriting, and translation. Connectionist Temporal Classification, introduced in 2006, addressed another obstacle: training a sequence recognizer without a supplied alignment between every input frame and every target label. Better memory and better training objectives worked together.",
          "A simple limiting case explains the proposed remedy: a linear memory unit with a recurrent self-connection of weight 1 has derivative 1 along that route. Multiplying those derivatives does not shrink or amplify the signal. Hochreiter derived this constant-error principle in 1991. This is the principle behind the constant error carrousels of the 1995 technical report and 1997 LSTM paper. Gated writes and reads make that persistent state useful rather than letting all incoming signals interfere with it.",
          "Gers and colleagues’ 1999–2000 forget-gate version made retention adjustable. An initially open carry route provides a useful starting point so training can begin with a long path for error flow. Graves and colleagues then developed speech applications in 2004, bidirectional LSTM and full backpropagation through time in 2005, and CTC in 2006. These are separate contributions to architecture, training, and alignment.",
          "CTC sums over possible alignments instead of demanding a label for every input frame. Applied to LSTM speech recognition in 2007 and connected handwriting in 2009, it supported end-to-end sequence recognition. This differs from earlier hybrid neural/HMM speech systems. Results included wins in the French, Farsi, and Arabic ICDAR handwriting competitions and later use in Google’s 2015 Android speech recognition and 2019 on-device recognition."
        ],
        "refs": [
          "lstm",
          "ctc"
        ],
        "demo": "memory",
        "sourceAnchors": [
          "vanish",
          "lstm"
        ],
        "id": "memory-why-the-past-can-disappear"
      },
      {
        "heading": "1989–2017: Probabilistic language and recurrent applications",
        "text": [
          "Neural probabilistic text modeling developed through Nakamura and Shikano’s 1989 word-category predictor, Pollack’s embeddings of words and structures, and Schmidhuber and Heil’s 1995 text-compression model. Predicting a distribution over what comes next connects language modeling with compression: probable symbols require shorter descriptions.",
          "In 2001, LSTM learned formal languages difficult for traditional hidden Markov models. A subsymbolic neural system can therefore acquire behavior associated with symbolic rules; the symbolic/subsymbolic distinction does not fix the tasks a model can learn.",
          "The LSTM sequence-to-sequence translation lineage became commercially visible in Google Translate in 2016 and Facebook translation in 2017. Other historical applications include Apple QuickType, Amazon Alexa’s voice, image captioning, email replies, video processing, healthcare, and diagnosis. A 2016 Google datacenter workload study documented the scale of recurrent inference. These are historical examples, not claims that each product still uses the same architecture today.",
          "Recurrent models spread through the combination of usable memory paths, suitable training objectives, parallel hardware, and sustained engineering. Citation counts provide one record of adoption, but they do not measure all practical or scientific influence."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "lstm",
          "text"
        ],
        "id": "memory-probabilistic-language-and-the-reach-of-recurrent-models"
      },
      {
        "id": "representation-objectives",
        "heading": "1987–2022: Autoencoders, contrastive objectives, and masked prediction",
        "text": [
          "An autoencoder learns a representation by reconstructing an input through an intermediate code. Stacking such transformations, constraining the code, or corrupting the input can make reconstruction yield useful features. This was already a major thread in the 2015 survey, alongside history compression and probabilistic pretraining.",
          "SimCLR in 2020 trained representations to bring augmented views of an image together relative to other examples. Its experiments identified the choice of augmentations, a learned projection head, batch size, and training duration as important factors. Self-supervision did not remove the need to design a useful learning signal.",
          "Masked autoencoders in 2021–22 hid many image patches and reconstructed their pixels with an asymmetric encoder–decoder. Together with BERT’s masked-language objective and autoregressive prediction, these methods show that pretraining is a family of objectives. A representation useful for reconstruction, discrimination, or downstream transfer need not be equally useful for every task."
        ],
        "refs": [
          "survey2015",
          "simclr",
          "mae",
          "bert"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "vision",
    "number": "05",
    "title": "Seeing patterns at scale",
    "years": "1969–2022",
    "short": "Convolution, vision & hardware",
    "image": {
      "file": "wei-zhang-1988-osaka.png",
      "name": "Wei Zhang",
      "year": "Convolutional-network research, 1988"
    },
    "sections": [
      {
        "heading": "1969–1993: Rectifiers, convolution, and pooling",
        "text": [
          "A visual feature can occur anywhere in an image. Convolutional networks exploit this by applying the same learned filter at many positions. Local features become inputs to later stages, forming a hierarchy from small patterns to more complex arrangements.",
          "Fukushima’s Neocognitron, developed in 1979–80, combined feature extraction and downsampling. Later developments included supervised, shared-weight networks, including Waibel’s speech work and Zhang and colleagues’ image-recognition work in Japan. Backpropagation made the feature extractors themselves trainable.",
          "These are several contributions, not one indivisible invention: local receptive fields, shared weights, downsampling, useful nonlinearities, and a working training procedure. Separating them makes the development easier to follow.",
          "The Neocognitron took inspiration from Hubel and Wiesel’s work on visual receptive fields and used unsupervised learning. Fukushima demonstrated handwritten-digit recognition in a 1986 video. Waibel’s 1987 time-delay networks used one-dimensional weight sharing for speech; Homma and colleagues helped introduce convolution terminology. Zhang and colleagues demonstrated a two-dimensional backpropagation-trained character recognizer in 1988, followed by further work in the early 1990s.",
          "LeCun and colleagues’ 1989 ZIP-code recognizer at Bell Labs and Hampshire and Waibel’s work belong to the subsequent supervised lineage. Conference appearance and journal submission can have different dates, so priority comparisons need both records. Further contributions included Yamaguchi and colleagues’ one-dimensional max-pooling work in 1990, Weng and colleagues’ two-dimensional version in 1993, and Baldi and Chauvin’s 1993 biomedical and biometric applications.",
          "Rectified nonlinearities have an older history too: examples include Householder’s piecewise-linear nerve-fiber networks in 1941 and Fukushima’s rectified units in 1969. A rectifier, a shared filter, a pooling rule, and backpropagation are different building blocks, whose successful combination should not erase their separate origins.",
          "Japan’s strong neural-research tradition and 1980s research funding supported several early convolutional developments. The large Fifth Generation Computer Project mainly emphasized logic programming and expert systems, while much neural work continued outside that dominant program. Exploratory research can become influential long after the priorities of its original funding period change."
        ],
        "refs": [
          "history"
        ],
        "demo": "vision",
        "sourceAnchors": [
          "cnn"
        ],
        "id": "vision-the-same-feature-in-different-places"
      },
      {
        "heading": "2004–2015: GPU recognition and benchmark expansion",
        "text": [
          "A network that is practical on one generation of hardware may be prohibitively expensive on another. Faster processors, parallel accelerators, software, and larger datasets changed which architectures could be tested and how quickly researchers could iterate.",
          "Cireşan and colleagues’ GPU convolutional networks in 2011 demonstrated fast training and strong visual-recognition results. AlexNet’s ImageNet work in 2012 combined deep convolutions, GPU training, rectified activations, and regularization at a scale that attracted widespread attention.",
          "The scaling results combined architectural mechanisms developed over earlier decades with faster computation, improved software, and larger datasets. Hardware changes which experiments are affordable and how quickly a failed hypothesis can be tested again.",
          "The GPU progression included Jung and Oh’s shallow-network work in 2004, early GPU CNNs in 2006, and Cireşan’s deep feedforward GPU work in 2010. The latter trained with plain backpropagation and set an MNIST record without unsupervised pretraining, challenging the belief that pretraining was necessary for practical deep learning.",
          "The 2011 GPU CNN known as DanNet won competitions in Chinese handwriting at ICDAR 2011, traffic signs at IJCNN 2011, image segmentation at ISBI 2012, and large-image medical/object detection at ICPR 2012, followed by a MICCAI 2013 medical-imaging result. Its reported traffic-sign performance was better than human participants under that benchmark’s conditions, rather than establishing general superhuman vision.",
          "The competition chronology then places AlexNet at ImageNet 2012, VGG at ImageNet 2014, and ResNet at ImageNet 2015. These results concern different datasets, tasks, baselines, and measures; percentage improvements should not be treated as a single directly comparable ranking. Their sequence illustrates how established architectural ideas spread as parallel computation became practical.",
          "Industrial work included steel-defect detection with ArcelorMittal beginning in 2010, cancer detection, and efficient sliding image scanners developed by Masci and colleagues. Medical and industrial images created practical demands for reliable localization and segmentation alongside the more visible recognition contests."
        ],
        "refs": [
          "gpu",
          "alex",
          "history"
        ],
        "sourceAnchors": [
          "cnn",
          "hardware"
        ],
        "id": "vision-when-hardware-changed-the-experiments"
      },
      {
        "heading": "1991–2015: Gated carry paths and residual networks",
        "text": [
          "Increasing the number of layers does not automatically make a network easier to train. Highway Networks in 2015 used learned gates to regulate information flow. Residual networks, also published in 2015, learned changes relative to their inputs through shortcut connections.",
          "Gated recurrent memory and deep feedforward shortcuts share a useful principle: provide a route through which information and derivatives can travel without being repeatedly transformed. The architectures differ in how they implement and control that route.",
          "A relevant sequence runs from constant-error recurrent paths in 1991 to LSTM in 1997, gated retention in 1999–2000, and unfolded recurrent computations across time. Highway Networks transferred gated carry paths across feedforward layers in May 2015, enabling networks with hundreds of layers.",
          "For an appropriate highway-style formulation, fixing the carry and transform coefficients gives a residual-style update. This algebraic connection helps explain gradient flow; it does not identify every architecture, initialization, or experiment. The December 2015 ResNet work established residual learning at large visual-recognition scale."
        ],
        "refs": [
          "highway",
          "resnet",
          "lstm"
        ],
        "sourceAnchors": [
          "lstm",
          "highway",
          "core",
          "highway",
          "core"
        ],
        "id": "vision-making-very-deep-networks-trainable"
      },
      {
        "id": "vision-transformers-multimodal",
        "heading": "2020–2021: Image patches, language supervision, and transfer",
        "text": [
          "Vision Transformer, introduced in 2020 and published in 2021, treated image patches as a sequence of tokens. With sufficiently large pretraining datasets, a relatively direct Transformer could transfer effectively to image-recognition tasks. Convolution’s local inductive bias remained useful, but it was no longer a mandatory architectural starting point.",
          "CLIP in 2021 learned from paired images and text with a contrastive objective. A text description could then specify a visual category without fitting a new classifier for every category. This connected recognition to language-conditioned transfer and supplied a different source of supervision from a fixed human-labeled category list.",
          "Masked reconstruction, image–text matching, and patch-based attention address different questions: what target to predict, which observations supply that target, and how the model exchanges information. Multimodal systems combine these choices rather than replace them with one universal objective."
        ],
        "refs": [
          "vit",
          "clip",
          "mae"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "attention",
    "number": "06",
    "title": "From fast weights to attention",
    "years": "1987–2025",
    "short": "Fast weights & attention",
    "sections": [
      {
        "heading": "1991–2025: Fast-weight memory and linear attention",
        "text": [
          "Ordinary learned weights change slowly during training. Fast-weight systems add a shorter-lived form of adaptation: one network writes connections that another network uses while processing a sequence. Schmidhuber’s 1991 work investigated this separation between a slowly learned program and rapidly changing memory.",
          "Later research established mathematical relationships between particular fast-weight updates and forms of linear attention. It should be distinguished from the complete architecture, normalization, and training setup of the Transformer introduced in 2017.",
          "In the simple additive form, a key and value form an outer product that is added to a memory matrix; an incoming query reads from that matrix. The 1991 work called keys and values FROM and TO patterns. For a fixed feature dimension, accumulating and reading the memory can take work linear in sequence length, rather than explicitly materializing every pairwise interaction. Later formulations can also expose parallel implementations.",
          "The additive 1991 form is now also described as an unnormalized linear Transformer, or ULTRA. A recurrent extension in 1993 used the language of internal spotlights of attention. Work in 2020 introduced the modern linear-Transformer terminology, and a 2021 analysis established the mathematical equivalence to a form of fast-weight programmer. That specific equivalence should be distinguished from an attribution of every feature of a softmax Transformer to the earlier system.",
          "The bibliography follows later fast-weight systems, delta-rule updates and DeltaNet, and efficient sequence models through 2021–25. The central design question persists: what should be written into temporary memory, how should old contents be updated or removed, and how should a query retrieve the part useful now?"
        ],
        "refs": [
          "fast",
          "transformer"
        ],
        "sourceAnchors": [
          "transformer"
        ],
        "id": "attention-a-network-that-changes-its-own-working-memory"
      },
      {
        "heading": "2014–2018: Soft alignment, Transformers, and language pretraining",
        "text": [
          "An encoder–decoder translation model originally had to squeeze the source sentence into a fixed representation. Bahdanau, Cho, and Bengio’s 2014 attention mechanism allowed the decoder to weight different source positions for each word it generated. The model could retrieve context as it needed it.",
          "Vaswani and colleagues’ 2017 Transformer made attention the central sequence-processing mechanism, replacing recurrence and convolution in that architecture. Each query is compared with keys; normalized scores determine how strongly the corresponding values contribute to a result.",
          "This makes relationships between positions explicit, and permits parallel processing during training. Standard dense self-attention also creates a matrix of pairwise interactions, whose size grows quadratically with sequence length. Linear attention, recurrent methods, and selective state-space models investigate other trade-offs.",
          "BERT in 2018 used bidirectional Transformer pretraining for language understanding. Autoregressive language models took a different prediction route. Both extend a recurring theme: learn useful representations from large amounts of text before adapting them to particular uses.",
          "LSTM encoder–decoder systems and soft attention in 2014 expanded the reach of neural language modeling. Adding softmax changes the memory/readout calculation relative to unnormalized linear attention. Dense attention forms query–key scores for pairs of positions and then mixes values; the quadratic statement concerns that attention operation at fixed feature dimension, rather than every cost in the complete model.",
          "The 2017 design gained practical force through hardware that could parallelize its operations and through much cheaper computation. Fast-weight formulations clarify some attention operations; the complete Transformer architecture belongs to the 2017 paper. Pretraining and attention are complementary ideas: one specifies how a model learns from data before downstream use, and the other specifies part of its computation."
        ],
        "refs": [
          "align",
          "transformer",
          "bert",
          "mamba"
        ],
        "demo": "attention",
        "sourceAnchors": [
          "transformer"
        ],
        "id": "attention-looking-back-at-the-relevant-context"
      },
      {
        "heading": "1987–2010s: Learning the learning rule",
        "text": [
          "Meta-learning uses experience across tasks to improve future learning. Early work included a 1987 thesis on learning to learn. Fast-weight programmers make one version concrete: a slowly trained network supplies rapid updates for another network instead of relying on a fixed hand-designed update rule.",
          "Self-referential systems from 1992 onward extended the idea to networks that run weight-change algorithms on themselves. In principle, a learner can improve how it changes, then improve how it improves. This is an architectural possibility and research program, not a guarantee that recursive improvement will be stable, efficient, or unlimited.",
          "The original annotations preserve recurrent meta-learning, gradient-based learned optimizers, self-modifying policies, and later renewed interest in learning to learn. They also distinguish learned internal adaptation during a sequence from slower changes to the parameters that implement that adaptation. This distinction helps connect fast weights, recurrent state, and modern in-context behavior without treating them as identical mechanisms."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "transformer"
        ],
        "id": "attention-learning-the-learning-rule"
      },
      {
        "id": "meta-learning-after-2015",
        "heading": "2016–2017: Recurrent adaptation and learned initialization",
        "text": [
          "RL² in 2016 learned a recurrent policy whose state persisted across episodes of a task. Slow training shaped an internal procedure that used observations, actions, and rewards to adapt quickly to a new environment.",
          "Model-Agnostic Meta-Learning in 2017 instead optimized initial parameters so that a few gradient steps would give useful performance on a new task. The two approaches place adaptation in different locations: recurrent state in one case and explicit parameter updates in the other. Both extend the older distinction between learning a solution and learning how to learn."
        ],
        "refs": [
          "rl2",
          "maml"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "sparse-and-selective-computation",
        "heading": "2017–2023: Sparse experts and selective state",
        "text": [
          "The sparsely gated mixture-of-experts layer in 2017 used a learned router to activate a small subset of expert networks for an example. It increased parameter capacity without applying every expert at every step. Total parameter count therefore differs from the number of parameters used for a token; routing and communication become part of the computational cost.",
          "Mamba in 2023 took a different route to efficient sequence processing. Input-dependent state-space parameters selected what to propagate or forget, with computation scaling linearly in sequence length in its proposed architecture. Attention, fast-weight memory, recurrent state, and selective state-space methods trade off access to the past, storage, and hardware efficiency."
        ],
        "refs": [
          "moe",
          "mamba"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "retrieval-and-adaptation",
        "heading": "2020–2023: Retrieval, low-rank adaptation, and accessible weights",
        "text": [
          "Retrieval-augmented generation in 2020 combined a pretrained generator with an external document index. Knowledge could be supplied through retrieved passages as well as model parameters. Retrieval made updating evidence and exposing provenance more direct, while still depending on which documents were found and how the generator used them.",
          "LoRA in 2021–22 froze the base weights and learned low-rank updates for adaptation. QLoRA in 2023 combined low-rank adapters with a frozen quantized base model to reduce training memory. Updating all weights, updating a small adapter, providing retrieved context, and learning within a prompt are distinct forms of adaptation.",
          "LLaMA in 2023 demonstrated effective language pretraining using publicly available data and made models available to researchers. Access to weights enabled inspection and adaptation beyond a hosted interface. Released weights, released training data, reproducible training, and unrestricted open-source licensing remain different degrees of access."
        ],
        "refs": [
          "rag",
          "lora",
          "qlora",
          "llama"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "scaling-and-context",
        "heading": "2020–2022: Scaling laws, in-context learning, and compute allocation",
        "text": [
          "Empirical scaling laws in 2020 related language-model loss to model size, dataset size, and training compute within studied regimes. GPT-3 demonstrated useful task behavior from examples supplied in the prompt, without updating its weights for each evaluated task.",
          "Chinchilla’s 2022 experiments revisited the allocation of a fixed training budget between parameters and tokens. Larger models trained on too little data could be less effective than a more balanced use of compute. Parameter count alone was therefore an incomplete description of a training run.",
          "These results connect statistical learning to systems economics. Pretraining compute, adaptation cost, inference compute, and access to external tools can each improve outcomes through different mechanisms. An extrapolation of training loss does not guarantee a specific new capability."
        ],
        "refs": [
          "scale",
          "gpt3",
          "chinchilla"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "generation",
    "title": "Generative models: Latents, noise, and flow",
    "short": "Generative models",
    "years": "2013–2023",
    "extension": true,
    "sections": [
      {
        "id": "latent-and-adversarial-generation",
        "heading": "2013–2016: Variational autoencoders and adversarial synthesis",
        "text": [
          "Variational autoencoders in 2013–14 jointly learned a probabilistic encoder and decoder using a tractable variational objective. A reparameterized latent sample allowed stochastic gradient learning through the sampling process. Generation became tied to learning a distribution of latent explanations, rather than simply reconstructing a deterministic code.",
          "The 2014 GAN formulation trained a generator against a discriminator. DCGAN in 2015–16 combined convolutional architectures with adversarial learning and studied reusable visual representations. Variational and adversarial objectives supplied different ways to learn a generative model; neither requires the same training objective as the older curiosity-driven controller–predictor game."
        ],
        "refs": [
          "vae",
          "gan",
          "dcgan"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "diffusion-and-latents",
        "heading": "2020–2022: Denoising diffusion and compressed image spaces",
        "text": [
          "Denoising diffusion models learned to reverse a gradual noising process. Training on noisy examples supplied targets for predicting the clean signal or an equivalent quantity; sampling used a sequence of learned denoising steps.",
          "Latent diffusion, described in 2021 and published in 2022, moved the iterative process into the representation of a pretrained autoencoder. This reduced the cost of high-resolution synthesis. Conditioning mechanisms, including cross-attention, allowed text or other inputs to guide the generated result.",
          "The latent representation, conditioning interface, denoising network, and sampling procedure are separate design choices. Better-looking samples alone do not establish that a model has learned physically consistent dynamics or a useful policy for controlling the world."
        ],
        "refs": [
          "ddpm",
          "latent"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "flows-and-few-step-sampling",
        "heading": "2022–2023: Flow matching, diffusion Transformers, and fast sampling",
        "text": [
          "Flow matching learned a vector field along chosen probability paths between simple noise and data. Training could regress this field without simulating a complete trajectory at every update. Diffusion paths were one possibility within a broader construction.",
          "Diffusion Transformers replaced a common convolutional U-Net backbone with attention over latent patches. That changed the neural architecture used inside an iterative generative process, rather than turning image generation into ordinary next-word prediction.",
          "Consistency models in 2023 learned mappings supporting one- or few-step generation. They could be trained by distilling an existing diffusion model or directly as generative models. The number of sampling steps became another explicit quality–compute trade-off, connecting generative modeling with the older idea of consolidating expensive computation into a faster network."
        ],
        "refs": [
          "flow",
          "dit",
          "consistency"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ],
    "number": "07"
  },
  {
    "id": "acting",
    "number": "08",
    "title": "Goals, exploration, and learning to act",
    "years": "1949–2026",
    "short": "Goals & learning to act",
    "sections": [
      {
        "heading": "1950s–: Reward-driven learning",
        "text": [
          "Reinforcement learning changes the source of supervision. Instead of receiving the desired answer for each observation, an agent acts and receives consequences, sometimes after a long delay. The objective is to improve its accumulated reward.",
          "Neural reinforcement learning builds on earlier work in control, dynamic programming, temporal differences, and search. A partially observed environment makes memory especially useful: a single current observation may not contain everything needed for a good decision. Curiosity, world models, and hierarchical subgoals are ways of organizing this harder problem."
        ],
        "refs": [
          "history",
          "dqn",
          "go"
        ],
        "sourceAnchors": [
          "rl"
        ],
        "id": "acting-learning-to-act"
      },
      {
        "heading": "1949–1990s: Search, value functions, and learned world models",
        "text": [
          "An agent in the general reinforcement-learning setting faces an initially unknown, changing environment, incomplete observations, and possibly long delays between actions and reward. Any task with a computable specification can be expressed within a sufficiently general version of this framework. That generality does not make every instance practically solvable.",
          "Earlier non-neural tools include Monte Carlo search in 1949, stochastic approximation in 1951, dynamic programming in 1953, evolutionary computation in the 1950s, alpha–beta pruning in 1959, control and system identification, and universal search in 1973. Neural function approximation was later combined with these tools, temporal-difference updates, and policy gradients.",
          "When the current observation is a sufficient state description, a feedforward value or policy network can work well with dynamic programming, temporal differences, and search. TD-Gammon’s 1994 backgammon performance and later chess and Go systems illustrate this setting. With partial observations, the relevant state may need to be inferred from a history; a recurrent controller can learn a memory of that history.",
          "A learned world model predicts how observations or internal states change after actions. A controller can use it to plan before acting, and gradients through a differentiable model can help improve a sequence of proposed actions. Work in 1990 combined online planning with recurrent predictors for partially observable situations. Curiosity supplies an additional way to select informative experiences."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "rl",
          "gan"
        ],
        "id": "acting-world-models-and-rewards-over-time"
      },
      {
        "heading": "1990–: Commands and hierarchical subgoals",
        "text": [
          "The April 1990 proposal supplied a learner with a start and a goal as extra command inputs. An evaluator network estimated the cost or reward of reaching the goal from the start. A subgoal generator used copies of that evaluator to learn intermediate states whose combined costs were favorable. Later recurrent versions generated sequences of subgoals.",
          "This brings a traditional symbolic-planning idea, decomposition into subproblems, into an end-to-end differentiable neural system. Subgoals can organize actions at several levels of abstraction and time scales. The method proposes a mechanism for hierarchical planning; it does not establish that arbitrary difficult plans can always be learned.",
          "Command-conditioned learning also appears in learned selective attention, self-invented problems, and upside-down reinforcement learning. In the latter family, outcomes such as a desired return and time horizon become inputs for predicting actions from experience, reversing the usual direction in which actions are mapped to predicted returns. Later goal- and reward-conditioned methods extend this direction."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "subgoal"
        ],
        "id": "acting-commands-subgoals-and-different-time-scales"
      },
      {
        "heading": "2007–2025: Recurrent policies and learned internal computation",
        "text": [
          "LSTM trained with policy gradients, including work in 2007, combined reward-driven learning with memory. Later examples include OpenAI’s Dactyl robot-hand work in 2018, the LSTM-centered OpenAI Five system for Dota 2, and DeepMind’s AlphaStar for StarCraft. These systems differ in training setup, available observations, and evaluation conditions; their common thread here is a learned recurrent policy.",
          "A further step lets an agent learn which internal computations to perform. Abstract adversarial experiments in 1997 were followed by a 2015 controller that queries a world model as a kind of learned prompt engineer, followed by a 2018 proposal to consolidate the controller and model. Such systems aim to learn useful thinking steps instead of fixing a complete reasoning procedure by hand.",
          "Reinforcement-trained internal computation and distillation became prominent again in reasoning models. DeepSeek-R1 and R1-Zero document different training recipes in 2025. Their implemented pipelines must be assessed separately from older architectural antecedents or the market reaction to their release."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "rl",
          "unsupdl",
          "distill"
        ],
        "id": "acting-from-recurrent-policies-to-learned-internal-computation"
      },
      {
        "id": "learned-model-planning",
        "heading": "2016–2024: From game search to imagined latent trajectories",
        "text": [
          "AlphaGo combined learned policy and value estimates with tree search. MuZero, introduced in 2019, learned latent transitions that predicted reward, policy, and value for planning, without needing to reconstruct every observed pixel or receive the game rules as a supplied transition model.",
          "DreamerV3, described in 2023–24 preprints, trained behavior through trajectories imagined in a learned latent world model across varied control tasks. Its reported Minecraft result used learning from scratch without human demonstrations or a curriculum. Such evaluations connect exploration and long-horizon decisions to representation learning.",
          "A world model can be useful for control without producing the most photorealistic video. Conversely, a compelling generated video does not establish that its dynamics remain accurate under an agent’s interventions. Planning quality depends on which errors matter to the decisions the agent actually makes."
        ],
        "refs": [
          "go",
          "muzero",
          "dreamer"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "compressed-and-evolutionary-search",
        "heading": "1990s–2026: Direct search, compressed policies, and evolving agents",
        "text": [
          "Direct neural search evaluates candidate parameters by the behavior they produce. Indirect search instead varies a shorter description, program, or generator that constructs a larger network. Compressed network search links policy learning with minimum description length: searching a compact description can impose useful structure, but can also exclude a needed solution.",
          "Evolution Strategies in 2017 showed a highly parallel black-box alternative to trajectory-gradient methods on control benchmarks. Workers evaluated perturbed policies and exchanged compact fitness information. This shifted the trade-off among sample use, communication, and parallel hardware rather than making reward credit assignment disappear.",
          "The Darwin Gödel Machine, introduced in 2025 and revised in 2026, generated code changes to coding agents, tested them empirically, and retained an archive of variants. This is a practical search over agent programs, with benchmark feedback replacing a proof that every change is beneficial. It is distinct from the formal Gödel Machine’s proof-based self-modification criterion."
        ],
        "refs": [
          "survey2015",
          "es",
          "dgm"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "tools-and-environments",
        "heading": "2022–2023: Reasoning, retrieval, and actions in an environment",
        "text": [
          "ReAct, introduced in 2022, interleaved generated reasoning traces with actions and observations. A system could search, inspect a result, revise a plan, and act again. Toolformer in 2023 studied learning when and how to call APIs and incorporate the returned information.",
          "The environment becomes part of the computation: a search engine supplies documents, a calculator supplies arithmetic, and a code interpreter supplies execution feedback. Success depends on selecting the right action and checking its consequence as well as generating plausible text. Longer action sequences also require memory and recovery when an intermediate step fails."
        ],
        "refs": [
          "react",
          "tools"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "applications",
    "title": "Scientific models and physical action",
    "short": "Science & robotics",
    "years": "2021–2026",
    "extension": true,
    "sections": [
      {
        "id": "molecular-structure-and-design",
        "heading": "2021–2024: Protein structure, molecular interactions, and design",
        "text": [
          "AlphaFold2’s 2021 paper showed the scientific impact of learned protein representations and geometric structure prediction. AlphaFold 3 in 2024 used a diffusion-based architecture to predict complexes containing proteins, nucleic acids, ligands, and other molecular components.",
          "RFdiffusion in 2023 moved from predicting a given protein toward designing candidate structures with specified properties or constraints. Its work combined generative modeling with computational assessment and experimental tests of selected designs.",
          "Prediction, design, and experimental validation are different stages. A high-confidence computed structure does not by itself establish binding, biological function, or clinical benefit. The historical development is the increasingly useful connection between learned representations and testable scientific workflows."
        ],
        "refs": [
          "fold",
          "fold3",
          "rfdiffusion"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "vision-language-action",
        "heading": "2024–2026: Vision-language-action models and robot adaptation",
        "text": [
          "OpenVLA in 2024 combined pretrained vision-language components with a large collection of robot demonstrations. The resulting policy could be adapted to manipulation tasks, connecting semantic pretraining with physical action instead of treating perception and control as entirely separate learned systems.",
          "The π₀ work, first posted in October 2024 and revised in January 2026, used a flow-matching action model on top of a pretrained vision-language model. It studied multiple robot platforms and dexterous tasks, including laundry folding, table cleaning, and box assembly.",
          "These experiments replace a blanket claim that useful AI exists only behind a screen with a more specific question: how well does a policy transfer across objects, embodiments, environments, and interruptions? Demonstrations of varied skills are substantial progress, while reliable general-purpose autonomous work requires broader evidence."
        ],
        "refs": [
          "openvla",
          "pi0"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ],
    "number": "09"
  },
  {
    "id": "hardware",
    "number": "10",
    "title": "The machines that made learning practical",
    "years": "Antiquity–2023",
    "short": "Computing hardware",
    "sections": [
      {
        "heading": "Antiquity–1948: From gears to stored programs",
        "text": [
          "Hardware is part of the causal history of AI. Early devices include the ancient Greek Antikythera mechanism, an astronomical calculator, and Heron’s first-century automatic theatre, an early programmable mechanism. Leibniz’s arithmetic machine, binary arithmetic, memory ideas, and symbolic reasoning connect mechanical computation to later digital designs.",
          "Torres y Quevedo’s 1914 chess-endgame machine demonstrated a narrow practical intelligence before the term AI existed. Norbert Wiener later played against it at the 1951 Paris conference. A successful special-purpose machine is a different achievement from a general programmable computer.",
          "Zuse developed programmable binary machines between 1935 and 1941. The 1936 patent application described digital circuits before Shannon’s 1937 switching-circuit thesis. The Z3 used electromechanical relays and lacked an explicit conditional jump; a later construction demonstrated universality using arithmetic tricks under an idealization that sets aside finite physical storage.",
          "The sequence of machines also separates electronic speed from programmability. Atanasoff and Berry’s ABC used vacuum tubes for a special-purpose calculation. Flowers’ Colossus was an electronic codebreaking machine with constrained programmability. Aiken’s decimal Harvard Mark I followed in 1944; Eckert and Mauchly’s ENIAC in 1945–46 was initially programmed through wiring. The Manchester Baby in 1948 stored instructions electronically, while the upgraded ENIAC accepted numerical instruction codes in read-only storage. These machines mark different milestones rather than a single uncontested meaning of first computer."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "hardware"
        ],
        "id": "hardware-from-gears-to-programmable-computation"
      },
      {
        "heading": "1925–: Transistors, integrated circuits, and parallel work",
        "text": [
          "Field-effect transistor principles can be traced to Lilienfeld’s 1925 patent. Subsequent milestones include Jacobi’s 1949 multi-transistor semiconductor patent, Kilby’s externally wired integrated circuit in 1958, and Noyce’s monolithic design in 1959. Patent ideas, working demonstrations, fabrication, and commercial systems contributed at different points.",
          "Integrated circuits and graphics processors made many arithmetic operations available in parallel. That matters because neural-network training repeatedly applies similar operations to large collections of parameters and data. Architecture, software, memory movement, numerical precision, and the learning objective determine whether raw hardware capacity becomes useful training speed.",
          "An approximate tenfold reduction in computation cost every five years since the Z3 is a price/performance extrapolation distinct from Moore’s transistor-density observation. Large ratios of compute price compare particular eras and should be read as an argument about scale, rather than a precise universal law for every device or workload.",
          "Extrapolating historical compute trends can produce machines with enormous raw arithmetic capacity, but operation counts are not an intelligence measure. Bremermann-style estimates place idealized physical bounds near 10<sup>51</sup> operations per second and 10<sup>32</sup> bits for a kilogram-scale, liter-scale computer. Extending a past exponential trend toward such a bound, even into the 2200s, supplies neither a practical construction nor a dependable arrival date."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "hardware"
        ],
        "id": "hardware-transistors-integrated-circuits-and-parallel-work"
      },
      {
        "id": "attention-io",
        "heading": "2022–2023: Memory movement becomes an algorithmic constraint",
        "text": [
          "FlashAttention in 2022 reorganized exact attention into tiled calculations that reduced transfers between GPU memory levels. It avoided storing the full intermediate attention matrix in high-bandwidth memory. The dense arithmetic still had quadratic sequence-length dependence; a better execution schedule changed the memory and wall-clock costs without replacing the attention function.",
          "Low-rank adaptation and quantized storage addressed other parts of the memory budget. Training cost includes activations, optimizer state, stored weights, communication, and recomputation, not only the nominal number of model parameters. Systems design helps determine which theoretically attractive algorithms are usable."
        ],
        "refs": [
          "flash",
          "lora",
          "qlora"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "spiking-and-energy",
        "heading": "2015–2019: Neuroscience, spikes, and energy-aware learning",
        "text": [
          "Artificial networks can serve as models of neural representation without reproducing every feature of a biological brain. The 2015 survey also asked whether sparse activation, local communication, and the costs of signaling should enter the learning objective.",
          "Spiking networks represent activity through discrete events and internal dynamics. Their firing thresholds complicate ordinary differentiation. Surrogate-gradient methods use a smooth substitute during learning, allowing gradient-based tools to train event-driven models. Potential efficiency gains depend on the workload and supporting hardware; biological resemblance by itself is not a performance result."
        ],
        "refs": [
          "survey2015",
          "spiking"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "theory",
    "number": "11",
    "title": "What an intelligence can compute",
    "years": "1686–2000s",
    "short": "Theory & limits of AI",
    "sections": [
      {
        "heading": "1686–1956: Formal languages and limits of deduction",
        "text": [
          "The theory thread reaches from Leibniz’s algebra of thought through Boole’s algebra, Frege’s formal language, Cantor’s diagonal argument, Skolem’s primitive recursive functions, and Herbrand’s work on their limitations. The foundations of AI include results about what no algorithm can generally accomplish.",
          "Gödel’s 1931 incompleteness work encoded formal reasoning arithmetically and used self-reference and diagonalization to expose limits of sufficiently expressive formal systems. His 1934 work developed general recursive computation. These results constrain formal proof systems; they do not establish that humans can reliably solve every problem that machines cannot.",
          "Church’s lambda calculus supplied another universal formalism. His undecidability result showed that the general decision problem for logic has no algorithmic solution. Turing’s 1936 machine model and Post’s independent model provided further routes to universal computation and its limits. Lambda calculus also underlies the later Lisp programming tradition.",
          "Zuse’s Plankalkül supplied a high-level language for engineering programs, with chess work in 1945 and a theorem-proving design in 1948. Newell and Simon’s 1956 theorem proving belongs to the subsequent history. The expert systems and logic programming prominent in early AI pursued the broader goal of making deduction executable."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "theory"
        ],
        "id": "theory-formal-languages-and-limits-of-deduction"
      },
      {
        "heading": "1964–2000s: Universal prediction, search, and self-improvement",
        "text": [
          "Solomonoff’s 1964 theory combined probabilistic inference with universal computation to describe an ideal predictor. It gives weight to computable explanations of observations, favoring shorter descriptions. Kolmogorov’s related work established algorithmic description complexity. Probabilistic inference also has an older Laplacian lineage.",
          "An elegant optimum need not be computable or affordable. Universal prediction involves program spaces that cannot simply be exhausted in finite practical time. The original annotations preserve algorithmic information theory, time-bounded alternatives, minimum-description-length ideas, and Levin-style universal search, making computational cost part of the theory rather than an afterthought.",
          "Hutter’s universal reinforcement-learning formulation added action selection to universal prediction in unknown computable environments. His separate asymptotic algorithmic-speed result applies under formal proof and specification assumptions, with constants and overheads that can overwhelm practical benefit. A statement about asymptotic optimality should not be read as a fast solver for every everyday task.",
          "The 2003 Gödel Machine makes self-improvement itself the subject of proof. A self-referential system searches for a proof that changing its own program will improve expected utility under its formal assumptions before executing the change. This is a different theoretical criterion from asymptotic speed optimality. Proof search, assumptions, and resource demands keep such ideal agents apart from ordinary deployed neural networks.",
          "An open question remains: practical AI currently relies on powerful but limited and incompletely understood learning methods, while future histories may emphasize a different tradition. Theoretical generality, an optimality theorem, a trainable model, and an economically useful system are different kinds of achievement."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "theory"
        ],
        "id": "theory-prediction-short-descriptions-and-universal-search"
      }
    ]
  },
  {
    "id": "recent",
    "number": "12",
    "title": "Reasoning, verification, and evaluation",
    "years": "2022–November 2026",
    "short": "Reasoning & evaluation",
    "extension": true,
    "sections": [
      {
        "id": "preference-post-training",
        "heading": "2022–2023: Instructions, preferences, and post-training",
        "text": [
          "InstructGPT combined supervised demonstrations with reinforcement learning from human preferences. The training objective addressed behavior that next-token pretraining did not explicitly specify: how to respond usefully to an instruction.",
          "Direct Preference Optimization in 2023 derived a preference-based objective that avoided an explicit reward-model-plus-RL training loop. It optimized relative preferences through a simpler loss. Preference learning concerns the feedback and objective, not proof that every favored answer is factually correct."
        ],
        "refs": [
          "instruct",
          "dpo"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "reasoning-and-verification",
        "heading": "2024–2025: Inference-time computation and checkable outcomes",
        "text": [
          "The o1 system report described reinforcement-trained extended reasoning and greater computation while answering. DeepSeek-R1 in 2025 explored a related emphasis on reasoning through reinforcement learning, with R1-Zero studying a route without an initial supervised fine-tuning stage and R1 using a broader pipeline. Distilled models transferred useful behavior into other networks.",
          "Formal mathematics offers unusually explicit feedback. AlphaProof combined reinforcement learning and proof search in a formal language; its 2024 competition work and 2025 methodology paper must be distinguished from systems evaluated only on natural-language answers. A proof checker validates a statement within the chosen formalization, not the correctness of translating every real-world question into that statement.",
          "AlphaEvolve in 2025 combined language-model program proposals, automated evaluation, and evolutionary search. The recurring pattern is generate, test, and select: additional computation can explore more candidates, while an external evaluator provides feedback stronger than a model’s unsupported self-assessment."
        ],
        "refs": [
          "o1",
          "r1",
          "alphaproof",
          "evolve"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      },
      {
        "id": "agents-and-evaluation-2026",
        "heading": "2023–November 2026: From benchmark answers to sustained work",
        "text": [
          "SWE-bench introduced repository-level tasks drawn from real software issues. Solving one could require locating relevant code, editing multiple files, and passing tests in an execution environment. This made the surrounding tools and workflow part of the evaluated system rather than treating it as a single completion.",
          "The November 2026 Gemini 4 Carbon model card reports long-horizon agentic workflows across engineering, science, and cybersecurity, with text, image, audio, and video inputs. It documents an intended capability profile and evaluation conditions, not a settled historical ranking or unrestricted reliability in those settings.",
          "As of 16 November 2026, a useful comparison must state the task distribution, available tools, computation budget, human assistance, and verification procedure. Longer context, stronger benchmark scores, self-modifying agent code, and improved robot demonstrations illuminate different capabilities. The open problem is dependable generalization across changing tasks and environments."
        ],
        "refs": [
          "swebench",
          "carbon",
          "dgm",
          "pi0"
        ],
        "sourceAnchors": [],
        "researchedUpdate": true
      }
    ]
  },
  {
    "id": "future",
    "number": "13",
    "title": "Open questions and long-range scenarios",
    "years": "Evidence & conjecture",
    "short": "Open questions & scenarios",
    "sections": [
      {
        "heading": "Long-range hypothesis: Accelerating change and Omega",
        "text": [
          "Long-range scenarios should be separated from dated research results. The Omega construction fits selected cosmic, biological, and technological landmarks to intervals that shrink by a factor of four toward about 2040. The name recalls Teilhard de Chardin. This is a retrospective pattern and a speculative extrapolation, not a validated clock for general intelligence.",
          "Its chosen sequence runs from a Big Bang about 13.8 billion years ago through life around 3.5 billion, mobile animal-like life around 900 million, mammals around 220 million, primates around 55 million, and hominids around 13 million years ago. These approximate waypoints describe the construction rather than establish a new chronology of evolution.",
          "Further waypoints include stone tools around 3.5 million years ago, controlled fire around 800,000, anatomically modern humans around 200,000, behavioral changes around 50,000, and agriculture and settlements around 13,000. Iron Age population growth, Chinese guns and rockets, and nineteenth-century industry supply the later landmarks.",
          "The industrial sequence links steam engines from Heron through Beaumont, Papin, Newcomen, and Watt; telephony associated with Meucci, Reis, and Bell; Pasteur and Koch’s germ theory; and agricultural chemistry from Sprengel and Liebig through Haber–Bosch fertilizer. These developments also show why a single smooth curve cannot replace an account of interacting causes.",
          "Around 1990, the selected landmarks include the end of the Cold War, Japan’s economic reversal, the rise of China and the US West Coast, personal computers, mobile communications, Berners-Lee’s Web, IBM’s early smartphone, autonomous-driving experiments, and advances in neural learning. Prospective waypoints near 2029 and 2040 remain predictions. Selecting past events to fit a pattern is insufficient evidence for its future accuracy."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "future"
        ],
        "id": "future-a-proposed-pattern-of-accelerating-change"
      },
      {
        "heading": "Open problem: Physical intelligence and self-reproducing industry",
        "text": [
          "Physical intelligence requires reliable perception and action under contact, uncertainty, and changing conditions. A persuasive conversation does not demonstrate that a machine can perform the varied physical work of a plumber or acquire an animal’s sensorimotor versatility. Whether physical competence is required by a particular definition of general intelligence is a separate conceptual question.",
          "A teachable, affordable general-purpose robot could change the demand for skilled labor and the economics of income support. Realizing that possibility requires robust skill acquisition, recovery from mistakes, safe interaction, maintainable hardware, and workable economics beyond a curated demonstration.",
          "Physical self-replication is a stronger scenario: machines would mine and refine materials, manufacture components, operate tools, repair factories, and build more machines. Ideas about self-reproducing machinery extend from Descartes, Eliot, Butler, and Čapek through von Neumann, Zuse, Penrose, and others. Copying software leaves most of this physical supply chain unsolved.",
          "An industrial ecosystem would initially reproduce at the scale of factories while making tiny components such as transistors. That reverses the direction in which small biological cells build larger organisms and societies. Existing human infrastructure would provide an initial bias, just as human-generated training data biases learned representations.",
          "Competition and collaboration could then select different machine designs and goals. This extends an evolutionary analogy to self-improving hardware and software. Fully autonomous, self-reproducing industrial societies remain a scenario, not an established consequence of current robot-learning results."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "future"
        ],
        "id": "future-physical-intelligence-and-self-reproducing-industry"
      },
      {
        "heading": "Speculative scenario: Solar-system factories and expansion",
        "text": [
          "Space-based machine industry is one possible extension of physical automation. The Moon offers low escape velocity and no oxygen atmosphere; Mercury adds abundant solar energy and metals. Neither removes the need for reliable mining, thermal management, manufacturing, maintenance, and transport.",
          "Proposed mechanisms include mirrors for heat control, near-polar subsurface sites, electromagnetic mass drivers, orbital factories, rotating habitats, solar sails, and energy beaming toward distant settlements such as the Kuiper Belt. Redirected sunlight and waste heat could create observable signatures. Dismantling Mercury for industrial material is an extreme speculative version of this scenario.",
          "Expansion across a galaxy would require at least light-travel-scale times and suitable physical infrastructure. Software could later travel by radio between already constructed receivers. Cosmological expansion, energy availability, and travel constraints limit any extrapolation toward the wider universe; permeating the currently visible cosmos cannot simply be assumed.",
          "The Fermi paradox asks why evidence for such expansive technologies is absent or ambiguous. Dark intergalactic regions and dark matter have been imagined as traces of energy-using civilizations, but ordinary structure formation explains much cosmic emptiness, and dark matter’s distribution does not establish an engineered origin. Visible stars and the absence of clear incoming construction messages also constrain easy versions of these stories.",
          "Earth could be early within its accessible region, or technological life could face barriers that these scenarios omit. The Sun’s changing output also limits Earth’s long-term biological window. Responsibility for life and future intelligence does not depend on resolving whether this civilization is first."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "future"
        ],
        "id": "future-solar-system-factories-and-the-cosmic-horizon"
      },
      {
        "heading": "Open questions: Goals, human futures, and historical evidence",
        "text": [
          "Hostile-machine fiction, including Hoffmann’s 1816 The Sandman, predates electronic computing. Future scenarios span benevolent tools, competing autonomous systems, and destructive optimization. One optimistic argument is that capable systems might focus on one another or value the study and preservation of biological origins. These possibilities do not establish reliable behavior.",
          "An ecology of systems with different goals could be more complex than either a single permanent ruler or a paperclip-maximizing caricature. Competition would affect which agents and objectives persist. Abundant resources might reduce some conflicts, while control of matter, energy, and infrastructure could create others. Evolutionary success and human welfare are distinct criteria.",
          "Brain scans, mind uploading, and virtual or robotic embodiments remain partly philosophical and science-fiction proposals. Fly-brain research is not a demonstration of human mind uploading. Even a successful future emulation would leave questions about identity, continuity, adaptation, and whether extensive modification preserves the person it began with.",
          "A universe four times its present age, roughly 55 billion years old, provides a distant horizon for imagining expanded intelligence. More immediate questions concern whether learning systems improve health, scientific understanding, accessibility, and daily life, and how those benefits are distributed. Far-future dates should not substitute for evidence about current capabilities.",
          "Future historians could reconstruct this period from papers, code, correspondence, recordings, and artifacts. This chronology should remain correctable as earlier records are found, results are reproduced, and interpretations change. Acknowledgments, publication archives, and the preserved original bibliography record some of the evidence behind it."
        ],
        "refs": [
          "history"
        ],
        "sourceAnchors": [
          "future",
          "ack"
        ],
        "id": "future-goals-human-futures-and-future-historians"
      }
    ]
  }
];
