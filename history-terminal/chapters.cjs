/* Reading edition of the linked 2025 history (IDSIA-22-22 v3).
   Rewritten synthesis under CC BY-NC-SA 4.0; see SOURCE-COVERAGE.md. */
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
          "Machine learning is a problem of credit assignment. A prediction succeeds or fails. An action brings a reward or a cost. Which earlier computations deserve the credit, and which connections should change? The history of learning poses the same question about discoveries: which earlier ideas made the later success possible?",
          "The answer changes with the successes we are trying to explain. A history written in the 1980s would give much space to theorem proving, expert systems, logic programming, and heuristic search. Around 2000, kernel methods, probabilistic inference, decision trees, ensembles, swarm methods, and evolutionary computation would move forward. Neural learning sends us further back, to calculus, statistics, optimization, and feedback. These histories overlap.",
          "Even the name is younger than the subject. Artificial intelligence was named at Dartmouth in 1956, but Torres y Quevedo had built a chess-endgame machine in 1914. The Macy conferences of 1946–53 and the 1951 Paris conference on calculating machines and human thought also came earlier. Much of this work was called cybernetics. Renaming a field does not reset its history.",
          "The dated milestones below follow the subjects of the 2025 annotated history. They separate a mathematical idea from a working learning algorithm, and both from a later benchmark victory or commercial breakthrough. Each matters. They need not belong to the same person, laboratory, country, or decade."
        ],
        "refs": [
          "history"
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
          "Suppose we change one connection near the beginning of a neural computation. How will the final error change? A deep network may place thousands of operations between the connection and the answer. Credit assignment must follow its influence through all of them.",
          "The chain rule supplies the mathematics. Traced to Leibniz’s work of 1676 and later explained by l’Hospital, it combines local derivatives to describe change through a composition of functions. A short formula and a very deep network ask the same mathematical question. The network asks it many more times.",
          "But writing down the chain rule does not yet give an efficient training algorithm. Calculating every derivative separately would repeat much of the work. Backpropagation, developed centuries later, organizes and reuses those calculations. The mathematical rule and the efficient algorithm are separate contributions.",
          "The calculus lineage itself has predecessors. Earlier mathematical foundations include Archimedes’ work on areas, volumes, and infinitesimal reasoning, and Madhava and the Kerala school’s later contributions. Publication history distinguishes Leibniz’s published calculus of 1684, Newton’s earlier unpublished work, and the narrower dating of the chain rule, later explained by l’Hospital in 1696. A priority dispute over calculus does not settle every component’s publication history.",
          "Leibniz’s interests went well beyond derivatives. His arithmetic machine of 1673, binary-computation principles of 1679, and Algebra of Thought of 1686 connected machines, numbers, and reasoning. The algebra was deductively equivalent to the later Boolean algebra. A universal symbolic language and a calculus of reasoning were meant to turn questions into calculations. Programmable electronic computers were still centuries away.",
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
          "Take several inputs, multiply each by an adjustable weight, and add the results. Compare the prediction with an observation. Choose the weights to minimize the sum of squared errors. This familiar learning problem was published by Legendre in 1805; Gauss is associated with earlier work and astronomical applications.",
          "The method was called least squares. Its predictor, adjustable weights, and error function are mathematically those of a linear neural network. The terminology came much later. The learning problem was already there.",
          "Gradient descent supplies an iterative approach to adjustment. Associated here with Cauchy’s 1847 work, it moves parameters against the local gradient of an objective. The objective says what a good prediction means; the derivative says how a small change might improve it.",
          "Gauss’s recovery of Ceres in 1801 makes the point concrete. Noisy astronomical observations were used to fit a predictor, which then helped locate the planet again. Learning from past observations was useful because it predicted something beyond them. That is the essential step from fitting to generalization.",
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
          "Follow the connections of a recurrent network and you can return to a node you have already visited. Its earlier state can affect its later state. Feedback makes memory possible. Learning must still discover what to remember and how to use it; a loop in a diagram does not solve that problem.",
          "The Lenz–Ising models of the 1920s describe interacting units that settle into configurations. They arose in physics and provide an architectural ancestor for recurrent neural models. A physical equilibrium system is distinct from a trained model of sequences.",
          "McCulloch and Pitts studied networks of logical units in 1943. At the <a href=\"https://www.cs.cmu.edu/~epxing/Class/10715-14f/reading/Rosenblatt.perceptron.pdf\">Cornell Aeronautical Laboratory</a> in Buffalo, New York, Frank Rosenblatt’s 1958 perceptron work brought an adaptive classifier to the foreground. His multilayer arrangements also included fixed internal connections and a trainable output layer. Having several layers was not yet the same as learning the hidden representations in all of them."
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
          "Rosenblatt’s 1958 multilayer perceptron already had a randomized first layer and a trainable output layer. The hidden transformation was fixed. Only the output learned. Later extreme learning machines also combined fixed hidden features with learned outputs. Steinbuch, Joseph, and Selfridge discussed further multilayer arrangements around 1959–61. Several layers were possible before there was a general method for training all of them.",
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
          "There are two different uses of recurrence here. An associative memory can settle toward an equilibrium after a static input. A sequence-processing network must keep changing as new inputs arrive. Amari also considered that second case. The presence of feedback alone tells us little about the task a network can learn.",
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
    "years": "1960–1990s",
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
          "A hidden layer is useful when it discovers a representation that makes the next stage’s job easier. But who chooses that representation? Specifying it by hand leaves much of the problem to the designer. Training the hidden units makes representation itself part of learning.",
          "This was already working in Ivakhnenko and Lapa’s polynomial networks of 1965. Layers were grown and trained successively, with validation used to select useful components. A 1971 paper described a network with eight layers. Trainable depth did not have to wait for the name deep learning.",
          "Amari’s work in 1967–68 took another route: stochastic gradient methods for multilayer networks. These contributions make the history broader than a single laboratory, country, or rediscovery. They also show that learning hidden layers did not begin with the terminology that later became familiar.",
          "Their Group Method of Data Handling used regression to train candidate units from locally available inputs. Polynomial combinations could include multiplicative gates. A separate validation set helped select and prune the network. Even its depth and width could emerge from the problem. Useful hierarchical representations could therefore be learned without a global backward pass.",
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
          "A large network may have many weights that influence the same later computation. Why calculate that later influence again for each weight? Reverse-mode automatic differentiation starts at the output and works backward, accumulating contributions and reusing intermediate results. That reuse makes the chain rule practical at scale.",
          "Control-theory precursors appeared in 1960, followed by Linnainmaa’s general reverse-mode formulation in 1970. Werbos described a neural application in 1982. Rumelhart, Hinton, and Williams’ influential 1986 experiments showed learned hidden representations and helped establish backpropagation as a practical neural-learning method.",
          "The practical recipe connects the first chapter to this one: choose an error measure, compute its derivatives with respect to the weights, and use those derivatives to update the model. Efficient credit assignment makes it possible for the internal features to change along with the output.",
          "The distinction from control-theory precursors concerns generality and reuse. Kelley, Dreyfus, and Bryson propagated derivative information between successive stages through Jacobian calculations. Linnainmaa’s formulation addressed general computational dependencies, including links across stages and opportunities to exploit sparsity. It is this efficient reverse accumulation, rather than merely writing the chain rule, that underlies modern automatic differentiation.",
          "The 1982 neural application and the earlier 1974 thesis are distinct publication records. By the mid-1980s, improving access to desktop computation also made experimental demonstrations of learned representations more practical.",
          "Deep learning did not disappear in 1969. Minsky and Papert analyzed restricted perceptrons; Ivakhnenko and Lapa already had trainable multilayer systems, Amari had studied multilayer gradient learning, and convolutional research continued. A chronology that jumps from the 1969 book to the revival of the 1980s loses these developments. The original annotated bibliography preserves the detailed priority debates."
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
      }
    ]
  },
  {
    "id": "memory",
    "number": "04",
    "title": "Prediction, curiosity, and memory",
    "years": "1989–2025",
    "short": "Prediction & memory",
    "sections": [
      {
        "heading": "1991–2006: Predictive hierarchies and self-supervised pretraining",
        "text": [
          "Where should the training targets come from? For prediction, the world supplies them. Predict the next observation, then compare the prediction with what actually arrives. In the early 1990s, recurrent hierarchies used this signal to learn and compress sequences. Higher levels received what lower levels failed to predict.",
          "This approach connects self-supervised pretraining, hierarchical representations, and transferring knowledge between networks. Later deep belief networks offered a different form of layer-wise unsupervised pretraining for feedforward architectures. These are related strategies with distinct models, objectives, and publication histories.",
          "Artificial curiosity adds an agent to this picture. A controller can seek experiences that surprise a predictor, producing a changing learning challenge. This connects representation learning with exploration: the learner helps choose the observations from which it will learn. The 2014 GAN formulation belongs to a later, separately documented generative setting.",
          "The 1991 neural sequence chunker, or neural history compressor, passed unexpected inputs from one recurrent predictor to the next. Predictable stretches disappeared from the higher-level stream. Each level could therefore develop its own time scale and a more compact description for downstream learning. A continuous version appeared in 1993, with reported tasks exceeding 1,000 credit-assignment stages. Reusing recurrent weights does not make the computational path short.",
          "Recurrent systems are a more general computational substrate than a fixed feedforward pass: with appropriate state and resources they can execute arbitrarily long programs. That is an expressivity statement, not evidence that a particular trained RNN has learned a general intelligence. A fixed feedforward component can also be embedded in a larger stateful computational system.",
          "In 2006, Geoffrey Hinton and Simon Osindero at the University of Toronto and Yee-Whye Teh at the National University of Singapore used a different approach. They trained a feedforward stack of probabilistic models one layer at a time. The two pretraining traditions share an interest in reducing description length or negative log probability at successive levels. Conversely, Cireşan’s 2010 GPU work showed that unsupervised pretraining was unnecessary for important deep feedforward recognition tasks. Pretraining can be useful without being a universal requirement."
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
          "Now let the learner choose its experiences. In the 1990–91 curiosity setup, a stochastic controller generated actions and a second network learned to predict their consequences. The predictor tried to reduce its error; the controller sought situations that made the error large. As the predictor improved, familiar situations lost their attraction. The same learned world model could also support online planning over action sequences.",
          "The 1990–91 controller–predictor game and the 2014 GAN share opposing neural objectives but solve different problems. In the later generative setting, a discriminator distinguishes real from generated examples while a generator learns to fool it. Image synthesis was a major application of that formulation. Earlier adversarial games and generative models such as hidden Markov models provide other precedents.",
          "Surprise alone is a poor guide when the world supplies unlearnable randomness. Learning progress, information gain, and improved compression ask a more useful question: where can the learner still improve? Work in 1997 designed surprising experiments in abstract internal representations. PowerPlay later searched for new tasks together with solver changes that preserved earlier skills. Curiosity could expand the learner’s repertoire rather than merely keep it busy.",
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
          "Once one network has learned something, must another discover it all over again? The 1991 history compressor included a student trained to reproduce a teacher’s behavior while rehearsing earlier skills. This was called collapsing or compressing one network into another. Later terminology includes distillation and behavioral cloning. Teacher and student could even be recurrent networks operating at different time scales.",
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
          "A training signal traveling backward through a recurrent network is repeatedly multiplied by local derivatives. Multiply many numbers smaller than one and the signal fades. Multiply many numbers larger than one and it can explode. The network may still carry a state forward while failing to learn which distant event should have changed that state.",
          "Hochreiter’s 1991 analysis made this difficulty explicit. Long Short-Term Memory, published by Hochreiter and Schmidhuber in 1997, introduced a memory architecture with a path designed to preserve error flow. Later developments, including forget gates, made the handling of stored information more flexible.",
          "LSTM became important in speech, handwriting, and translation. Connectionist Temporal Classification, introduced in 2006, addressed another obstacle: training a sequence recognizer without a supplied alignment between every input frame and every target label. Better memory and better training objectives worked together.",
          "There is a simple mathematical escape route. A linear memory unit with a self-connection of weight 1 has derivative 1 along that connection. Multiply by 1 a million times and the signal is still there. Hochreiter derived this constant-error principle in 1991. It underlies the constant error carrousels of the 1995 LSTM report and the 1997 paper, which lists Hochreiter at the Technical University of Munich and Schmidhuber at IDSIA in Lugano, Switzerland. Gates control access to the memory so that persistence can become useful computation.",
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
          "In 2001, LSTM learned formal languages difficult for traditional hidden Markov models. A supposedly subsymbolic learner could acquire behavior associated with symbolic rules. The labels symbolic and subsymbolic do not decide in advance which tasks a system can learn.",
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
      }
    ]
  },
  {
    "id": "vision",
    "number": "05",
    "title": "Seeing patterns at scale",
    "years": "1969–2015",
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
          "An edge can appear at the left of an image or at the right. Why learn a separate detector for every possible location? A convolutional network applies the same filter at many positions. Later stages combine the resulting features, building a hierarchy from small patterns to larger arrangements.",
          "At <a href=\"https://doi.org/10.1007/BF00344251\">NHK’s broadcasting research labs</a> in Tokyo, Kunihiko Fukushima developed the Neocognitron in 1979–80, combining feature extraction with downsampling. Later developments included supervised, shared-weight networks, including Waibel’s speech work and Zhang and colleagues’ image-recognition work in Japan. Backpropagation made the feature extractors themselves trainable.",
          "The familiar CNN packages several ideas together: local receptive fields, shared weights, downsampling, nonlinearities, and a learning rule. Their histories are different. The success of the package should not erase the origins of its parts.",
          "The Neocognitron took inspiration from Hubel and Wiesel’s work on visual receptive fields and used unsupervised learning. Fukushima demonstrated handwritten-digit recognition in a 1986 video. Waibel’s 1987 time-delay networks used one-dimensional weight sharing for speech; Homma and colleagues helped introduce convolution terminology. Zhang and colleagues demonstrated a two-dimensional backpropagation-trained character recognizer in 1988, followed by further work in the early 1990s.",
          "Yann LeCun and colleagues at <a href=\"https://doi.org/10.1162/neco.1989.1.4.541\">AT&amp;T Bell Labs</a> in Holmdel, New Jersey, trained a recognizer for handwritten ZIP codes in 1989. Hampshire and Waibel’s work also belongs to this supervised lineage. Conference appearance and journal submission can have different dates, so priority comparisons need both records. Further contributions included Yamaguchi and colleagues’ one-dimensional max-pooling work in 1990, Weng and colleagues’ two-dimensional version in 1993, and Baldi and Chauvin’s 1993 biomedical and biometric applications.",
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
          "An algorithm can be known for decades before it becomes affordable. Faster processors, parallel accelerators, better software, and larger datasets changed the experiments researchers could actually run. They also shortened the time between an idea and the evidence that it worked or failed.",
          "Cireşan and colleagues’ GPU convolutional networks in 2011 demonstrated fast training and strong visual-recognition results. At the University of Toronto, Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton combined deep convolutions, GPU training, rectified activations, and regularization in AlexNet. Their 2012 ImageNet win brought the approach to a much wider audience.",
          "The architectural mechanisms had a long prehistory. Faster computation made it possible to combine and scale them much more aggressively. A history of the algorithms is therefore incomplete without a history of the machines that could finally run them.",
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
          "Simply adding layers does not guarantee useful depth. Each extra transformation can make credit assignment harder. Highway Networks in 2015 used learned gates to control information flow; residual networks learned changes relative to their inputs through shortcut connections. Both gave learning a more direct route through a deep computation.",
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
          "core"
        ],
        "id": "vision-making-very-deep-networks-trainable"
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
          "A network’s weights need not all change on the same time scale. Some can store a slowly learned program; others can serve as rapidly rewritten working memory. The 1991 fast-weight work let one network write connections that another used while processing a sequence. Learning could discover what to write as well as how to read it.",
          "Later research established mathematical relationships between particular fast-weight updates and forms of linear attention. It should be distinguished from the complete architecture, normalization, and training setup of the Transformer introduced in 2017.",
          "In the simple additive case, a key and value form an outer product that is added to a memory matrix. A query reads from the resulting matrix. The 1991 terminology was FROM and TO. At fixed feature dimension, this accumulation and readout can scale linearly with sequence length. A thousand times more input need not require a million times as many pairwise comparisons.",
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
          "An early encoder–decoder translator had to compress the whole source sentence into one fixed representation. But the next output word may need one particular part of that sentence. Dzmitry Bahdanau at Jacobs University Bremen and Kyunghyun Cho and Yoshua Bengio at the Université de Montréal proposed an attention mechanism in 2014 that let the decoder weight source positions anew for each generated word. Relevant context could be retrieved when it was needed.",
          "Vaswani and colleagues’ 2017 Transformer made attention the central sequence-processing mechanism, replacing recurrence and convolution in that architecture. Each query is compared with keys; normalized scores determine how strongly the corresponding values contribute to a result.",
          "This makes relationships between positions explicit, and permits parallel processing during training. Standard dense self-attention also creates a matrix of pairwise interactions, whose size grows quadratically with sequence length. Linear attention and recurrent methods investigate other trade-offs.",
          "BERT in 2018 used bidirectional Transformer pretraining for language understanding. Autoregressive language models took a different prediction route. Both extend a recurring theme: learn useful representations from large amounts of text before adapting them to particular uses.",
          "LSTM encoder–decoder systems and soft attention in 2014 expanded the reach of neural language modeling. Adding softmax changes the memory/readout calculation relative to unnormalized linear attention. Dense attention forms query–key scores for pairs of positions and then mixes values; the quadratic statement concerns that attention operation at fixed feature dimension, rather than every cost in the complete model.",
          "The 2017 design gained practical force through hardware that could parallelize its operations and through much cheaper computation. Fast-weight formulations clarify some attention operations; the complete Transformer architecture belongs to the 2017 paper. Pretraining and attention are complementary ideas: one specifies how a model learns from data before downstream use, and the other specifies part of its computation."
        ],
        "refs": [
          "align",
          "transformer",
          "bert"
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
          "Learning changes a solver. Meta-learning asks whether experience can also improve the procedure that changes it. Early work included a 1987 thesis on learning to learn. Fast-weight programmers give a concrete example: a slowly trained network produces rapid weight updates for another network. The update rule itself becomes something to learn.",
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
      }
    ]
  },
  {
    "id": "acting",
    "number": "07",
    "title": "Goals, exploration, and learning to act",
    "years": "1949–2025",
    "short": "Goals & learning to act",
    "sections": [
      {
        "heading": "1950s–: Reward-driven learning",
        "text": [
          "A teacher need not supply the right answer after every observation. An agent can act, receive rewards or costs, and learn to improve the consequences of its behavior. The difficulty is that a consequence may arrive long after the action that helped cause it. Credit assignment now stretches through the interaction with the world.",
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
          "A world model learns what follows an action. Once it can predict those consequences, a controller can try out plans internally before acting. With a differentiable model, gradients can help improve the proposed action sequence. Work in 1990 combined online planning with recurrent predictors for partially observed situations; curiosity helped decide which situations were worth exploring."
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
          "Suppose a learner receives a command specifying a start and a goal. How should it invent useful intermediate goals? In the April 1990 proposal, an evaluator network estimated the cost or reward of going between states. A subgoal generator learned through copies of that evaluator to propose cheaper routes. Later recurrent versions generated sequences of subgoals.",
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
      }
    ]
  },
  {
    "id": "hardware",
    "number": "08",
    "title": "The machines that made learning practical",
    "years": "Antiquity–2025",
    "short": "Computing hardware",
    "sections": [
      {
        "heading": "Antiquity–1948: From gears to stored programs",
        "text": [
          "The machines have a history much longer than neural-network software. The ancient Greek Antikythera mechanism calculated astronomical relationships. Heron’s first-century automatic theatre carried out a programmed performance. Much later, Leibniz connected arithmetic machinery with binary computation and formal reasoning. Each step changed what could be delegated to a machine.",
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
          "Put many arithmetic operations in parallel and the economics of neural learning change. Integrated circuits and graphics processors made that possible on an enormous scale. But raw arithmetic is only part of the story: software, memory movement, numerical precision, architecture, and the learning objective determine how much of the hardware becomes useful training speed.",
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
      }
    ]
  },
  {
    "id": "theory",
    "number": "09",
    "title": "What an intelligence can compute",
    "years": "1686–2000s",
    "short": "Theory & limits of AI",
    "sections": [
      {
        "heading": "1686–1956: Formal languages and limits of deduction",
        "text": [
          "What can any computational intelligence accomplish? The question reaches beyond the performance of a particular network. Leibniz’s algebra of thought, Boole’s algebra, Frege’s formal language, Cantor’s diagonal argument, Skolem’s primitive recursive functions, and Herbrand’s work prepared the ground for results about the limits of algorithms themselves.",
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
          "Prefer a short program that explains the observations. Solomonoff’s 1964 theory combined this principle with probabilistic inference and universal computation to describe an ideal predictor. Kolmogorov’s related work formalized description complexity. The older probabilistic lineage also includes Laplace. Compression became a precise way to express a preference for simpler explanations.",
          "There is a catch: an ideal predictor need not be computable or affordable. Searching through programs brings the limits of computation into the learning problem. Time-bounded alternatives, minimum-description-length methods, and Levin-style universal search make that cost explicit. A short explanation and a quickly discovered explanation are different achievements.",
          "Hutter’s universal reinforcement-learning formulation added action selection to universal prediction in unknown computable environments. His separate asymptotic algorithmic-speed result applies under formal proof and specification assumptions, with constants and overheads that can overwhelm practical benefit. A statement about asymptotic optimality should not be read as a fast solver for every everyday task.",
          "The 2003 Gödel Machine makes self-improvement itself the subject of proof. A self-referential system searches for a proof that changing its own program will improve expected utility under its formal assumptions before executing the change. This is a different theoretical criterion from asymptotic speed optimality. Proof search, assumptions, and resource demands keep such ideal agents apart from ordinary deployed neural networks.",
          "Practical AI takes a less exalted route. Neural networks and deep learning are limited and still incompletely understood, yet they can solve useful problems with available machines. A universal formalism, an optimality theorem, a trainable system, and a commercially useful application occupy different places in the history. Which will seem most important to a future historian remains open."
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
    "id": "future",
    "number": "10",
    "title": "Open questions and long-range scenarios",
    "years": "Evidence & conjecture",
    "short": "Open questions & scenarios",
    "sections": [
      {
        "heading": "Long-range hypothesis: Accelerating change and Omega",
        "text": [
          "Now widen the view from algorithms to the history of everything. The Omega construction arranges selected cosmic, biological, and technological landmarks in intervals that shrink by a factor of four toward about 2040. Its name recalls Teilhard de Chardin. This is a speculative pattern fitted to selected events. The exercise is to follow the proposed acceleration, without mistaking the fit for a validated clock for general intelligence.",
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
          "A machine can hold a persuasive conversation and still be unable to do a plumber’s work. The physical world demands perception, contact, movement, and recovery when conditions change. Animal sensorimotor versatility makes an exacting comparison. Any account of general intelligence must say how much of that competence it expects a system to acquire.",
          "A teachable, affordable general-purpose robot could change the demand for skilled labor and the economics of income support. Realizing that possibility requires robust skill acquisition, recovery from mistakes, safe interaction, maintainable hardware, and workable economics beyond a curated demonstration.",
          "Push the idea further. Robots would mine and refine materials, make components, operate tools, repair factories, and build more robots. That would be physical self-replication at the scale of an industrial ecosystem. Descartes, Eliot, Butler, and Čapek considered related possibilities before the work of von Neumann, Zuse, Penrose, and others. Copying a program is easy by comparison. The challenge is reproducing the machinery that makes the copies possible.",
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
          "A machine industry would not have to remain inside Earth’s biosphere. In this scenario, the Moon offers low escape velocity and no oxygen atmosphere. Mercury adds abundant sunlight and metals. These are possible starting conditions for space industry; mining, heat control, manufacturing, repair, and transport would still have to work.",
          "Proposed mechanisms include mirrors for heat control, near-polar subsurface sites, electromagnetic mass drivers, orbital factories, rotating habitats, solar sails, and energy beaming toward distant settlements such as the Kuiper Belt. Redirected sunlight and waste heat could create observable signatures. Dismantling Mercury for industrial material is an extreme speculative version of this scenario.",
          "Expansion across a galaxy would require at least light-travel-scale times and suitable physical infrastructure. Software could later travel by radio between already constructed receivers. Cosmological expansion, energy availability, and travel constraints limit any extrapolation toward the wider universe; permeating the currently visible cosmos cannot simply be assumed.",
          "Then comes the Fermi paradox. If expansive technologies are possible, where is the evidence? Dark regions between galaxies and dark matter have been imagined as traces of energy-using civilizations. Yet ordinary structure formation explains much cosmic emptiness, and the distribution of dark matter does not establish an engineered origin. Visible stars and the absence of clear incoming construction messages also make the easy versions of these stories difficult to sustain.",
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
          "Future historians may have better tools than ours. Papers, code, correspondence, recordings, and artifacts could let them reconstruct connections we have missed. Their account will revise this one, just as today’s histories revise earlier ones. Preserving the evidence, acknowledging its sources, and correcting errors are therefore part of the history’s work."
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
