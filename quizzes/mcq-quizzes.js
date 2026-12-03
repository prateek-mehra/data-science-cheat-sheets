/* The multiple-choice quizzes (ML Breadth, ML Depth, Probability, Statistics).
   One entry per quiz, shared by mcq-quiz.js (the quiz page) and mcq-reports.js (the reports page).
   Each quiz page sets <body data-quiz="key"> and loads its bank, this file and the engine.
   Rounds are POSTed to tools/quiz_server.py at `saveUrl` and appended to quizzes/<key>-rounds.js. */
window.MCQ_QUIZZES = {
  "ml-breadth": {
    name: "ML Breadth Quiz", bank: "ML_BREADTH_BANK", rounds: "ML_BREADTH_ROUNDS",
    page: "ml-breadth-quiz.html", reports: "ml-breadth-quiz-reports.html", saveUrl: "/api/ml-breadth-rounds",
    pendingKey: "mlBreadthQuizHistory", prefix: "ml-breadth",
    blurb: "Probability, statistics, linear models, trees, SVM/k-NN/Naive Bayes, clustering & PCA, metrics, validation, optimization and deep learning basics.",
    stages: { probability: "Probability", statistics: "Statistics", linear: "Linear & logistic models", trees: "Trees & ensembles",
      classic: "k-NN, SVM & Naive Bayes", unsupervised: "Clustering & dimensionality reduction", metrics: "Evaluation metrics",
      validation: "Bias–variance, validation & leakage", optimization: "Losses & optimizers", "deep-learning": "Deep learning basics" }
  },
  "ml-depth": {
    name: "ML Depth Quiz", bank: "ML_DEPTH_BANK", rounds: "ML_DEPTH_ROUNDS",
    page: "ml-depth-quiz.html", reports: "ml-depth-quiz-reports.html", saveUrl: "/api/ml-depth-rounds",
    pendingKey: "mlDepthQuizHistory", prefix: "ml-depth",
    blurb: "PyTorch, CNNs, CV training, detection, quantization & serving, OCR/VLMs, transformers, LLM fine-tuning, LLM inference and retrieval/RAG.",
    stages: { pytorch: "PyTorch", cnn: "CNN building blocks", "cv-training": "CV training & face verification", detection: "Object detection",
      deploy: "Quantization & serving", "ocr-vlm": "OCR, speech & vision-language", transformers: "Transformers & attention",
      "llm-training": "LLM fine-tuning & alignment", inference: "LLM inference & decoding", retrieval: "Retrieval & RAG" }
  },
  "probability": {
    name: "Probability Quiz", bank: "PROBABILITY_BANK", rounds: "PROBABILITY_ROUNDS",
    page: "probability-quiz.html", reports: "probability-quiz-reports.html", saveUrl: "/api/probability-rounds",
    pendingKey: "probabilityQuizHistory", prefix: "probability",
    blurb: "Counting, rules, conditional probability & Bayes, expectation, discrete and continuous distributions, joint distributions, limit theorems, Markov chains and classic puzzles.",
    stages: { counting: "Counting", rules: "Probability rules", conditional: "Conditional probability & Bayes", expectation: "Expectation & variance",
      discrete: "Discrete distributions", continuous: "Continuous distributions", joint: "Joint distributions & covariance",
      limits: "LLN, CLT & bounds", markov: "Markov chains & random walks", puzzles: "Classic puzzles" }
  },
  "statistics": {
    name: "Statistics Quiz", bank: "STATISTICS_BANK", rounds: "STATISTICS_ROUNDS",
    page: "statistics-quiz.html", reports: "statistics-quiz-reports.html", saveUrl: "/api/statistics-rounds",
    pendingKey: "statisticsQuizHistory", prefix: "statistics",
    blurb: "Descriptive stats, sampling, estimation, confidence intervals, hypothesis testing, choosing tests, A/B experiments, regression inference, multiple testing and Bayesian & resampling methods.",
    stages: { descriptive: "Descriptive statistics", sampling: "Sampling & standard error", estimation: "Estimation (MLE, bias)",
      intervals: "Confidence intervals", testing: "Hypothesis testing", tests: "Choosing a test", experiments: "A/B testing & experiments",
      regression: "Regression & causality", "multiple-testing": "Multiple testing", "bayes-resampling": "Bayesian & resampling" }
  }
};
