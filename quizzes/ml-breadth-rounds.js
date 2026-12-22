// ML Breadth Quiz rounds, written by tools/quiz_server.py when a round ends.
// quizzes/ml-breadth-quiz-reports.html builds a report card for each entry. Do not edit by hand.
window.ML_BREADTH_ROUNDS = [
 {
  "uid": "1797937503237-fry1ef",
  "date": "2026-12-22T11:05:03.237Z",
  "round": "Lightning 5",
  "score": 2,
  "duration": 120,
  "limits": {
   "easy": 20,
   "medium": 35,
   "hard": 60
  },
  "items": [
   {
    "id": "rbf-gamma",
    "stage": "classic",
    "difficulty": "medium",
    "question": "For an RBF-kernel SVM, what does a very large γ tend to do?",
    "code": "",
    "choices": [
     "Underfit, since the boundary becomes nearly linear",
     "Nothing, since only C changes how tightly it fits",
     "Make the model equivalent to a linear SVM",
     "Overfit, since each point's influence becomes very local"
    ],
    "picked": "",
    "answer": "Overfit, since each point's influence becomes very local",
    "status": "skip",
    "endedBy": "skip",
    "learn": "γ is the inverse width of the Gaussian: large γ → bumpy, memorizing boundaries; small γ → smooth ones.",
    "secs": 13,
    "limit": 35
   },
   {
    "id": "vanish-sigmoid",
    "stage": "deep-learning",
    "difficulty": "medium",
    "question": "Why do deep networks with sigmoid activations suffer from vanishing gradients?",
    "code": "",
    "choices": [
     "The sigmoid is not differentiable at zero, so gradients break",
     "The sigmoid outputs negative values that cancel each other out",
     "The sigmoid makes the weights grow too large to train",
     "Its derivative is at most 0.25, so gradients shrink layer by layer"
    ],
    "picked": "Its derivative is at most 0.25, so gradients shrink layer by layer",
    "answer": "Its derivative is at most 0.25, so gradients shrink layer by layer",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Chain-rule products of small factors decay exponentially with depth. ReLU, residual connections and normalization fix this.",
    "secs": 19,
    "limit": 35
   },
   {
    "id": "underfit",
    "stage": "validation",
    "difficulty": "easy",
    "question": "Training error and validation error are both high. What does this suggest?",
    "code": "",
    "choices": [
     "A well-fitted model",
     "High variance (overfitting)",
     "Data leakage",
     "High bias (underfitting)"
    ],
    "picked": "High bias (underfitting)",
    "answer": "High bias (underfitting)",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Add capacity or better features, or reduce regularization.",
    "secs": 11,
    "limit": 20
   },
   {
    "id": "xgb-gamma",
    "stage": "trees",
    "difficulty": "hard",
    "question": "In XGBoost, what does the γ (gamma, min_split_loss) parameter control?",
    "code": "",
    "choices": [
     "The fraction of rows sampled when building each tree",
     "The minimum loss reduction a split needs to be kept",
     "The L1 penalty applied to the weights of every leaf",
     "The learning rate (shrinkage) applied to each new tree"
    ],
    "picked": "The minimum loss reduction a split needs to be kept",
    "answer": "The minimum loss reduction a split needs to be kept",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Gain is compared with γ, so a larger γ prunes splits with small gain. λ is the L2 penalty on leaf weights and α the L1.",
    "secs": 21,
    "limit": 60
   },
   {
    "id": "macro-f1",
    "stage": "metrics",
    "difficulty": "medium",
    "question": "In a multi-class problem, what does macro-averaged F1 do?",
    "code": "",
    "choices": [
     "Pools TP, FP and FN across all classes, then computes F1",
     "Averages per-class F1 equally, so rare classes count as much",
     "Weights each class's F1 by how many examples it has",
     "Returns exactly the same value as overall accuracy"
    ],
    "picked": "Pools TP, FP and FN across all classes, then computes F1",
    "answer": "Averages per-class F1 equally, so rare classes count as much",
    "status": "wrong",
    "endedBy": "answer",
    "learn": "Weighted-F1 weights by support. Micro-F1 pools counts and, for single-label problems, equals accuracy.",
    "secs": 33,
    "limit": 35
   }
  ]
 }
];
