export type Question = {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Concept = {
  slug: string;
  title: string;
  issue: string;
  tagline: string;
  blurb: string;
  questions: Question[];
};

export const concepts: Concept[] = [
  {
    slug: "machine-learning",
    title: "Machine Learning",
    issue: "Vol. I",
    tagline: "Of patterns, data, and the art of learning by example",
    blurb:
      "The grand parlour where statistics meets computation. Algorithms study examples, find regularities, and improve themselves without being told precisely what to do.",
    questions: [
      {
        prompt:
          "A model trained to distinguish photographs of pastries by the example images it has seen is most accurately described as which sort of learner?",
        options: ["Supervised", "Unsupervised", "Reinforcement", "Symbolic"],
        correctIndex: 0,
        explanation:
          "When each training example carries a label (croissant, scone, eclair), the procedure is called supervised learning.",
      },
      {
        prompt:
          "When a model performs splendidly upon its training set yet falters in the wild, this unhappy state is termed —",
        options: ["Underfitting", "Overfitting", "Regularising", "Bootstrapping"],
        correctIndex: 1,
        explanation:
          "Overfitting: the model has memorised the training data so closely that it no longer generalises to new examples.",
      },
      {
        prompt:
          "Which of the following techniques is most commonly employed to combat the malady mentioned in the previous question?",
        options: [
          "Increasing model depth indefinitely",
          "Discarding the validation set",
          "Regularisation and dropout",
          "Training for many more epochs",
        ],
        correctIndex: 2,
        explanation:
          "Regularisation (and its cousin dropout) constrain the model so it cannot simply memorise the training set.",
      },
      {
        prompt:
          "In the parlance of the trade, the gulf between a model's prediction and the true answer is most often measured by —",
        options: ["A loss function", "A confusion matrix", "An activation map", "A learning rate"],
        correctIndex: 0,
        explanation:
          "The loss function quantifies error; the optimiser then nudges the parameters to make this loss smaller.",
      },
      {
        prompt:
          "A dataset is partitioned into three portions. The middle portion, used to tune hyperparameters without contaminating the final verdict, is the —",
        options: ["Training set", "Validation set", "Test set", "Holdout legend"],
        correctIndex: 1,
        explanation:
          "Train to fit, validate to tune, test to judge. Confuse them and your results are suspect.",
      },
      {
        prompt:
          "Clustering customers into groups without any pre-existing labels is an example of —",
        options: ["Supervised learning", "Unsupervised learning", "Active learning", "Federated learning"],
        correctIndex: 1,
        explanation:
          "No labels are provided; the algorithm must discover the structure on its own.",
      },
      {
        prompt:
          "Which celebrated algorithm, beloved of competitions and corner offices alike, builds an ensemble of decision trees sequentially, each correcting its predecessor?",
        options: ["k-Means", "Naive Bayes", "Gradient Boosting", "Linear Regression"],
        correctIndex: 2,
        explanation:
          "Gradient boosting (XGBoost, LightGBM, CatBoost) remains a workhorse for tabular data.",
      },
    ],
  },
  {
    slug: "neural-networks",
    title: "Neural Networks",
    issue: "Vol. II",
    tagline: "Curious arrangements of weights, layers, and gentle non-linearities",
    blurb:
      "Inspired loosely by the brain and refined considerably by mathematics, these layered functions learn by passing errors backwards through their tangled web.",
    questions: [
      {
        prompt:
          "The procedure by which a network's parameters are nudged in the direction of lesser error is named —",
        options: ["Forward propagation", "Backpropagation", "Sideways inference", "Convolution"],
        correctIndex: 1,
        explanation:
          "Backpropagation computes gradients of the loss with respect to each weight, layer by layer.",
      },
      {
        prompt:
          "Without a non-linear activation function, a stack of layers, however tall, would collapse mathematically into —",
        options: [
          "A single linear transformation",
          "A convolutional network",
          "A transformer",
          "A recurrent loop",
        ],
        correctIndex: 0,
        explanation:
          "Compositions of linear maps are themselves linear. Non-linearities are what make depth meaningful.",
      },
      {
        prompt:
          "ReLU, the modest function that returns max(0, x), enjoys its popularity chiefly because it —",
        options: [
          "Always outputs a probability",
          "Mitigates the vanishing gradient problem",
          "Guarantees zero loss",
          "Eliminates the need for training data",
        ],
        correctIndex: 1,
        explanation:
          "Unlike sigmoid or tanh, ReLU's gradient does not vanish for positive inputs, so deep networks train more readily.",
      },
      {
        prompt:
          "Convolutional layers are specially suited to images because they —",
        options: [
          "Treat each pixel independently",
          "Exploit spatial locality and parameter sharing",
          "Discard colour information",
          "Forbid the use of pooling",
        ],
        correctIndex: 1,
        explanation:
          "A convolutional filter slides across the image, sharing weights and capturing local patterns efficiently.",
      },
      {
        prompt:
          "A recurrent neural network is so named because it —",
        options: [
          "Repeats its training data",
          "Maintains a hidden state passed through time",
          "Has only one layer",
          "Cannot process sequences",
        ],
        correctIndex: 1,
        explanation:
          "RNNs carry information forward in time via a hidden state, making them apt for sequences.",
      },
      {
        prompt:
          "The vanishing gradient problem, that bane of deep architectures, refers to —",
        options: [
          "Gradients exploding to infinity",
          "Gradients shrinking to near zero as they propagate backwards",
          "Loss values becoming negative",
          "Weights becoming complex numbers",
        ],
        correctIndex: 1,
        explanation:
          "When gradients shrink through many layers, early layers learn almost nothing. Residual connections were one elegant remedy.",
      },
      {
        prompt:
          "Batch normalisation, that civilising influence on training, primarily —",
        options: [
          "Doubles the number of parameters",
          "Stabilises and accelerates training by normalising layer activations",
          "Replaces the loss function",
          "Removes the need for an optimiser",
        ],
        correctIndex: 1,
        explanation:
          "By rescaling activations within each mini-batch, training becomes faster and less sensitive to initialisation.",
      },
    ],
  },
  {
    slug: "natural-language-processing",
    title: "Natural Language Processing",
    issue: "Vol. III",
    tagline: "On the gentlemanly art of teaching machines to read",
    blurb:
      "Where syntax meets statistics. From naive bag-of-words to towering transformers, NLP is the discipline that taught silicon to converse.",
    questions: [
      {
        prompt:
          "The act of slicing raw text into the small units a model can digest — words, sub-words, or characters — is called —",
        options: ["Tokenisation", "Parsing", "Stemming", "Lemmatisation"],
        correctIndex: 0,
        explanation:
          "Tokenisation breaks text into tokens. Modern systems often use sub-word schemes such as BPE or WordPiece.",
      },
      {
        prompt:
          "Reducing 'running', 'ran', and 'runs' all to the dictionary form 'run' is properly known as —",
        options: ["Tokenisation", "Stemming", "Lemmatisation", "Embedding"],
        correctIndex: 2,
        explanation:
          "Lemmatisation respects grammar and yields valid dictionary entries; stemming chops more crudely.",
      },
      {
        prompt:
          "Word embeddings, those celebrated dense vectors, have the agreeable property that —",
        options: [
          "Every word maps to the same vector",
          "Geometric proximity reflects semantic similarity",
          "They require no training data",
          "They contain only ones and zeros",
        ],
        correctIndex: 1,
        explanation:
          "Words used in similar contexts end up with similar vectors — hence the famous 'king − man + woman ≈ queen'.",
      },
      {
        prompt:
          "The mechanism that allows a transformer to consider every token in a sequence whilst weighing their relevance is called —",
        options: [
          "Convolution",
          "Self-attention",
          "Pooling",
          "Recurrence",
        ],
        correctIndex: 1,
        explanation:
          "Self-attention computes weighted relationships between all token pairs in the sequence, in parallel.",
      },
      {
        prompt:
          "BERT, the venerable encoder, learns chiefly by —",
        options: [
          "Predicting the next word in a sequence",
          "Predicting masked tokens given their surrounding context",
          "Translating between languages",
          "Generating images from captions",
        ],
        correctIndex: 1,
        explanation:
          "BERT's masked language modelling lets each token see both left and right context — hence 'bidirectional'.",
      },
      {
        prompt:
          "Which of these tasks is most accurately classified as 'named entity recognition'?",
        options: [
          "Translating French to English",
          "Identifying that 'Marie Curie' is a Person and 'Paris' is a Location",
          "Summarising a long document",
          "Generating a poem",
        ],
        correctIndex: 1,
        explanation:
          "NER labels spans of text with categories such as Person, Organisation, or Location.",
      },
      {
        prompt:
          "A language model's 'perplexity' on a held-out text is —",
        options: [
          "The model's emotional state",
          "A measure of how surprised the model is by the text; lower is better",
          "The number of parameters",
          "The training time in hours",
        ],
        correctIndex: 1,
        explanation:
          "Perplexity is the exponential of the average negative log-likelihood. Lower perplexity, better fit.",
      },
    ],
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    issue: "Vol. IV",
    tagline: "Wherein pixels are persuaded to yield meaning",
    blurb:
      "Once a matter of careful edge detectors and hand-tuned filters, vision has become a romance between convolution and attention.",
    questions: [
      {
        prompt:
          "The task of drawing a tidy rectangle around every dog in a photograph and labelling each one is termed —",
        options: ["Image classification", "Object detection", "Semantic segmentation", "Style transfer"],
        correctIndex: 1,
        explanation:
          "Detection localises (boxes) and classifies multiple objects. Classification alone assigns a single label to the whole image.",
      },
      {
        prompt:
          "Labelling every pixel of an image with the class it belongs to — sky, road, pedestrian — is called —",
        options: [
          "Object detection",
          "Image captioning",
          "Semantic segmentation",
          "Pose estimation",
        ],
        correctIndex: 2,
        explanation:
          "Semantic segmentation produces a per-pixel class map. Instance segmentation goes further, separating distinct instances.",
      },
      {
        prompt:
          "Pooling layers in a convolutional network primarily serve to —",
        options: [
          "Add learnable parameters",
          "Reduce spatial resolution and increase translation invariance",
          "Inject randomness during training",
          "Replace the loss function",
        ],
        correctIndex: 1,
        explanation:
          "Max or average pooling downsamples feature maps, making the representation more compact and a little more robust to shifts.",
      },
      {
        prompt:
          "Data augmentation — random crops, flips, colour jitter — assists training principally by —",
        options: [
          "Decreasing the number of parameters",
          "Synthesising additional varied examples and reducing overfitting",
          "Eliminating the validation set",
          "Speeding up inference",
        ],
        correctIndex: 1,
        explanation:
          "Augmentation gives the model more apparent variety in its training data and improves generalisation.",
      },
      {
        prompt:
          "ImageNet, that landmark dataset, became famous for —",
        options: [
          "Containing only black-and-white images",
          "Catalysing the deep-learning revolution after AlexNet's 2012 triumph",
          "Being entirely synthetic",
          "Having three classes",
        ],
        correctIndex: 1,
        explanation:
          "AlexNet's victory on ImageNet in 2012 announced deep learning's arrival in computer vision.",
      },
      {
        prompt:
          "A 'Vision Transformer' (ViT) processes an image by —",
        options: [
          "Sliding convolutional filters across pixels",
          "Splitting the image into patches and treating them as a sequence of tokens",
          "Resizing the image to one pixel",
          "Converting it to text first",
        ],
        correctIndex: 1,
        explanation:
          "ViTs apply the transformer's self-attention to patch embeddings, dispensing with convolutions altogether.",
      },
      {
        prompt:
          "Intersection-over-Union (IoU) is most commonly used to evaluate —",
        options: [
          "Image classification accuracy",
          "The overlap between a predicted bounding box and the true one",
          "Colour fidelity",
          "Compression ratio",
        ],
        correctIndex: 1,
        explanation:
          "IoU = area of overlap ÷ area of union. It is the standard quality measure for detections and segmentations.",
      },
    ],
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    issue: "Vol. V",
    tagline: "Manufacturing prose, pictures, and possibilities on demand",
    blurb:
      "From diffusion's gentle denoising to the transformer's word-by-word soliloquy, generative models are the great showmen of our age.",
    questions: [
      {
        prompt:
          "A diffusion model creates an image by —",
        options: [
          "Beginning with pure noise and iteratively denoising it",
          "Looking up the closest image in a database",
          "Solving a system of linear equations",
          "Recording a video and freezing one frame",
        ],
        correctIndex: 0,
        explanation:
          "Diffusion learns to reverse a noising process; starting from noise, it gradually reveals a coherent image.",
      },
      {
        prompt:
          "In the GAN setup, the two adversaries are named —",
        options: [
          "Encoder and decoder",
          "Generator and discriminator",
          "Teacher and student",
          "Actor and critic",
        ],
        correctIndex: 1,
        explanation:
          "The generator fabricates samples; the discriminator tries to tell real from fake. Their contest drives both to improve.",
      },
      {
        prompt:
          "A large language model produces text by, at each step, —",
        options: [
          "Selecting a sentence from a memorised list",
          "Sampling the next token from a probability distribution conditioned on what came before",
          "Asking the user what to write",
          "Translating from a secret internal language",
        ],
        correctIndex: 1,
        explanation:
          "Autoregressive generation: the model predicts a distribution over the next token, samples, appends, and repeats.",
      },
      {
        prompt:
          "The temperature parameter, when increased, generally —",
        options: [
          "Makes the model's outputs more deterministic",
          "Makes the model's outputs more varied and surprising",
          "Increases the model's parameter count",
          "Reduces training time",
        ],
        correctIndex: 1,
        explanation:
          "Higher temperature flattens the probability distribution, encouraging less likely (and so more diverse) choices.",
      },
      {
        prompt:
          "Retrieval-Augmented Generation (RAG) improves a language model's answers by —",
        options: [
          "Fine-tuning it on the entire internet each morning",
          "Retrieving relevant documents at query time and supplying them as context",
          "Reducing its vocabulary",
          "Disabling the attention mechanism",
        ],
        correctIndex: 1,
        explanation:
          "RAG fetches pertinent passages from a corpus and gives them to the model, grounding its response.",
      },
      {
        prompt:
          "A 'hallucination', in the modern sense, refers to —",
        options: [
          "An optical illusion in an image",
          "A confidently stated but false claim produced by a generative model",
          "A bug in the GPU",
          "A misnamed dataset",
        ],
        correctIndex: 1,
        explanation:
          "Generative models can produce fluent text that is simply not true. Mitigating this is an active area of research.",
      },
      {
        prompt:
          "Fine-tuning a pre-trained model with a small dataset of carefully chosen instructions and responses is most often called —",
        options: [
          "Pre-training",
          "Instruction tuning (a form of supervised fine-tuning)",
          "Tokenisation",
          "Quantisation",
        ],
        correctIndex: 1,
        explanation:
          "Instruction tuning shapes a base model into a helpful assistant. RLHF and DPO further refine its manners.",
      },
    ],
  },
];

export function getConcept(slug: string): Concept | undefined {
  return concepts.find((c) => c.slug === slug);
}
