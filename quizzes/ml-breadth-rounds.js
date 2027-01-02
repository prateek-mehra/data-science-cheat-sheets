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
 },
 {
  "uid": "1798608609452-gdqlrf",
  "date": "2026-12-30T05:30:09.452Z",
  "round": "Quick 10",
  "score": 3,
  "duration": 320,
  "limits": {
   "easy": 20,
   "medium": 35,
   "hard": 60
  },
  "items": [
   {
    "id": "zero-cov",
    "stage": "probability",
    "difficulty": "hard",
    "question": "Random variables X and Y have covariance 0. Which statement is always true?",
    "code": "",
    "choices": [
     "They are uncorrelated, but may still be dependent",
     "They must be statistically independent",
     "Var(X − Y) exceeds Var(X) + Var(Y)",
     "E[XY] = 0, whatever their means are"
    ],
    "picked": "They must be statistically independent",
    "answer": "They are uncorrelated, but may still be dependent",
    "status": "wrong",
    "endedBy": "answer",
    "learn": "Zero covariance only rules out a linear relationship: Y = X² with X symmetric around 0 has Cov = 0 but full dependence. Var(X − Y) = Var(X) + Var(Y) here.",
    "secs": 16,
    "limit": 60
   },
   {
    "id": "laplace",
    "stage": "classic",
    "difficulty": "medium",
    "question": "Why use Laplace (add-one) smoothing in multinomial Naive Bayes?",
    "code": "",
    "choices": [
     "So an unseen word–class pair doesn't zero out that class",
     "To make prediction faster on very long documents",
     "To reduce the bias toward the most frequent class label",
     "To rescale every document's word counts to unit length"
    ],
    "picked": "",
    "answer": "So an unseen word–class pair doesn't zero out that class",
    "status": "skip",
    "endedBy": "skip",
    "learn": "One zero factor wipes out the whole product. Adding a pseudo-count keeps every likelihood positive.",
    "secs": 29,
    "limit": 35
   },
   {
    "id": "pc1",
    "stage": "unsupervised",
    "difficulty": "easy",
    "question": "The first principal component of PCA points in the direction of what?",
    "code": "",
    "choices": [
     "Maximum correlation with the target",
     "Maximum variance in the data",
     "Minimum variance in the data",
     "The feature with the largest values"
    ],
    "picked": "Maximum variance in the data",
    "answer": "Maximum variance in the data",
    "status": "correct",
    "endedBy": "answer",
    "learn": "PCs are eigenvectors of the covariance matrix, ordered by eigenvalue (variance explained). PCA is unsupervised.",
    "secs": 7,
    "limit": 20
   },
   {
    "id": "zero-init",
    "stage": "deep-learning",
    "difficulty": "medium",
    "question": "Why not initialize all of a network's weights to zero?",
    "code": "",
    "choices": [
     "All neurons in a layer get identical gradients and stay alike",
     "The bias terms can no longer be learned at all",
     "The gradients explode on the very first update step",
     "The loss becomes NaN immediately in the forward pass"
    ],
    "picked": "The gradients explode on the very first update step",
    "answer": "All neurons in a layer get identical gradients and stay alike",
    "status": "wrong",
    "endedBy": "answer",
    "learn": "Random initialization breaks the symmetry between units. Biases can safely start at zero.",
    "secs": 25,
    "limit": 35
   },
   {
    "id": "scale-penalty",
    "stage": "linear",
    "difficulty": "medium",
    "question": "Why standardize features before fitting Ridge or Lasso?",
    "code": "",
    "choices": [
     "Scaling removes the multicollinearity between correlated features",
     "Scaling makes the fitted model nonlinear in the original features",
     "Without scaling, the closed-form Ridge solution does not exist at all",
     "The penalty treats all coefficients alike, so units would decide how hard each is penalized"
    ],
    "picked": "",
    "answer": "The penalty treats all coefficients alike, so units would decide how hard each is penalized",
    "status": "skip",
    "endedBy": "timeout",
    "learn": "A feature measured in millimetres needs a big coefficient and gets punished more than the same feature in metres.",
    "secs": 35,
    "limit": 35
   },
   {
    "id": "rf-variance",
    "stage": "trees",
    "difficulty": "easy",
    "question": "Compared with a single deep decision tree, which part of the error does a random forest mainly reduce?",
    "code": "",
    "choices": [
     "Irreducible noise",
     "Bias",
     "Variance",
     "Label noise"
    ],
    "picked": "Variance",
    "answer": "Variance",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Averaging many high-variance, low-bias trees cuts variance while keeping bias roughly the same.",
    "secs": 15,
    "limit": 20
   },
   {
    "id": "auc-thresh",
    "stage": "metrics",
    "difficulty": "hard",
    "question": "You move the classification threshold from 0.5 to 0.3. What happens to ROC AUC?",
    "code": "",
    "choices": [
     "It decreases, because precision goes down",
     "It stays the same; AUC spans all thresholds",
     "It increases, because recall goes up",
     "It becomes undefined for thresholds below 0.5"
    ],
    "picked": "It stays the same; AUC spans all thresholds",
    "answer": "It stays the same; AUC spans all thresholds",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Thresholds change precision, recall and F1, but not ranking metrics such as AUC.",
    "secs": 23,
    "limit": 60
   },
   {
    "id": "offline-online-gap",
    "stage": "validation",
    "difficulty": "medium",
    "question": "A new recommender beats the old one on offline NDCG@10 measured on logged clicks, but loses on purchases in an A/B test. What is the most likely reason?",
    "code": "",
    "choices": [
     "The A/B test ran on too few users to detect the true gain",
     "NDCG@10 is computed incorrectly whenever k is below 20",
     "Offline metrics always overstate gains by a fixed factor",
     "Logged data covers only items the old model showed (selection bias)"
    ],
    "picked": "Logged data covers only items the old model showed (selection bias)",
    "answer": "Logged data covers only items the old model showed (selection bias)",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Offline metrics are measured on data the old system generated, and their target (a click) is a proxy for the business goal (a purchase). Offline metrics pick candidates; the online A/B test decides.",
    "secs": 25,
    "limit": 35
   },
   {
    "id": "focal",
    "stage": "optimization",
    "difficulty": "hard",
    "question": "How does focal loss modify cross-entropy?",
    "code": "",
    "choices": [
     "Drops the minority class from the loss entirely",
     "Adds an L1 penalty on the logits to the loss",
     "Squares the logits before applying the softmax",
     "Scales it by (1 − p_t)^γ to down-weight easy examples"
    ],
    "picked": "Scales it by (1 − p_t)^γ to down-weight easy examples",
    "answer": "Scales it by (1 − p_t)^γ to down-weight easy examples",
    "status": "correct",
    "endedBy": "answer",
    "learn": "With γ around 2 the flood of easy negatives stops dominating the gradient. RetinaNet introduced it for dense detection.",
    "secs": 16,
    "limit": 60
   },
   {
    "id": "type2",
    "stage": "statistics",
    "difficulty": "medium",
    "question": "What is a Type II error?",
    "code": "",
    "choices": [
     "Failing to reject a null hypothesis that is false",
     "Choosing the significance level after seeing the data",
     "Rejecting a null hypothesis that is true",
     "Using a one-sided test where a two-sided one was needed"
    ],
    "picked": "",
    "answer": "Failing to reject a null hypothesis that is false",
    "status": "skip",
    "endedBy": "skip",
    "learn": "Type I = false positive (rate α). Type II = false negative (rate β); power is 1 − β.",
    "secs": 11,
    "limit": 35
   }
  ]
 },
 {
  "uid": "1798789243219-27hzms",
  "date": "2027-01-01T07:40:43.219Z",
  "round": "Quick 10",
  "score": 7,
  "duration": 392,
  "limits": {
   "easy": 20,
   "medium": 35,
   "hard": 60
  },
  "items": [
   {
    "id": "curse-dim",
    "stage": "classic",
    "difficulty": "hard",
    "question": "As the number of dimensions grows with a fixed number of points, what happens to k-NN distances?",
    "code": "",
    "choices": [
     "Distances stop obeying the triangle inequality",
     "All pairwise distances shrink toward zero",
     "Nearest and farthest distances become nearly equal",
     "Neighbours get more reliable as information grows"
    ],
    "picked": "Nearest and farthest distances become nearly equal",
    "answer": "Nearest and farthest distances become nearly equal",
    "status": "correct",
    "endedBy": "answer",
    "learn": "In high dimensions distances concentrate. Reduce dimensions or learn a metric before relying on neighbours.",
    "secs": 25,
    "limit": 60
   },
   {
    "id": "zero-cov",
    "stage": "probability",
    "difficulty": "hard",
    "question": "Random variables X and Y have covariance 0. Which statement is always true?",
    "code": "",
    "choices": [
     "E[XY] = 0, whatever their means are",
     "They must be statistically independent",
     "Var(X − Y) exceeds Var(X) + Var(Y)",
     "They are uncorrelated, but may still be dependent"
    ],
    "picked": "They are uncorrelated, but may still be dependent",
    "answer": "They are uncorrelated, but may still be dependent",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Zero covariance only rules out a linear relationship: Y = X² with X symmetric around 0 has Cov = 0 but full dependence. Var(X − Y) = Var(X) + Var(Y) here.",
    "secs": 8,
    "limit": 60
   },
   {
    "id": "lr-diverge",
    "stage": "optimization",
    "difficulty": "easy",
    "question": "Early in training the loss oscillates wildly and then diverges. What should you try first?",
    "code": "",
    "choices": [
     "Add more layers",
     "Remove regularization",
     "Lower the learning rate",
     "Train for more epochs"
    ],
    "picked": "Lower the learning rate",
    "answer": "Lower the learning rate",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Steps that are too large overshoot the minimum. Also check the data for NaNs and consider gradient clipping.",
    "secs": 15,
    "limit": 20
   },
   {
    "id": "bn-infer",
    "stage": "deep-learning",
    "difficulty": "medium",
    "question": "Which statistics does batch normalization use at inference time?",
    "code": "",
    "choices": [
     "A fixed mean of 0 and a variance of 1",
     "The mean and variance of the current batch",
     "Statistics computed over the whole test set",
     "Running mean and variance from training"
    ],
    "picked": "Running mean and variance from training",
    "answer": "Running mean and variance from training",
    "status": "correct",
    "endedBy": "answer",
    "learn": "That's why model.eval() matters: in training mode BN would use the batch's own statistics and change with the batch.",
    "secs": 14,
    "limit": 35
   },
   {
    "id": "rf-variance",
    "stage": "trees",
    "difficulty": "easy",
    "question": "Compared with a single deep decision tree, which part of the error does a random forest mainly reduce?",
    "code": "",
    "choices": [
     "Variance",
     "Bias",
     "Irreducible noise",
     "Label noise"
    ],
    "picked": "Variance",
    "answer": "Variance",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Averaging many high-variance, low-bias trees cuts variance while keeping bias roughly the same.",
    "secs": 7,
    "limit": 20
   },
   {
    "id": "simpson",
    "stage": "statistics",
    "difficulty": "hard",
    "question": "Treatment A has a higher success rate than B inside every hospital, but a lower success rate when all hospitals are pooled. What best explains this?",
    "code": "",
    "choices": [
     "Survivorship bias in which patients get recorded",
     "A confounder such as case severity is spread unevenly across the groups (Simpson's paradox)",
     "An arithmetic error, since pooled rates must lie between the group rates in the same order",
     "Regression to the mean in the hospitals with the most patients"
    ],
    "picked": "",
    "answer": "A confounder such as case severity is spread unevenly across the groups (Simpson's paradox)",
    "status": "skip",
    "endedBy": "timeout",
    "learn": "If A mostly treats hard cases, pooling mixes severity into the comparison. Stratify or adjust for the confounder.",
    "secs": 60,
    "limit": 60
   },
   {
    "id": "kmeanspp",
    "stage": "unsupervised",
    "difficulty": "medium",
    "question": "What does k-means++ improve?",
    "code": "",
    "choices": [
     "Initialization: it spreads starting centroids apart",
     "Support for categorical and mixed features",
     "The choice of the number of clusters k",
     "The distance metric used to assign points"
    ],
    "picked": "",
    "answer": "Initialization: it spreads starting centroids apart",
    "status": "skip",
    "endedBy": "skip",
    "learn": "Seeding each new centroid with probability ∝ D(x)² gives faster convergence and better local optima.",
    "secs": 21,
    "limit": 35
   },
   {
    "id": "scale-penalty",
    "stage": "linear",
    "difficulty": "medium",
    "question": "Why standardize features before fitting Ridge or Lasso?",
    "code": "",
    "choices": [
     "The penalty treats all coefficients alike, so units would decide how hard each is penalized",
     "Scaling removes the multicollinearity between correlated features",
     "Without scaling, the closed-form Ridge solution does not exist at all",
     "Scaling makes the fitted model nonlinear in the original features"
    ],
    "picked": "",
    "answer": "The penalty treats all coefficients alike, so units would decide how hard each is penalized",
    "status": "skip",
    "endedBy": "timeout",
    "learn": "A length in millimetres has values 1000× larger than in metres, so it needs a 1000× smaller coefficient and is barely penalized, while the same feature in metres is shrunk hard.",
    "secs": 35,
    "limit": 35
   },
   {
    "id": "prauc-rare",
    "stage": "metrics",
    "difficulty": "medium",
    "question": "For a rare positive class, why is PR-AUC often preferred to ROC-AUC?",
    "code": "",
    "choices": [
     "ROC-AUC can look optimistic when negatives vastly outnumber positives",
     "ROC-AUC simply cannot be computed on imbalanced data",
     "PR-AUC is always the higher of the two, so it reads better",
     "PR-AUC does not depend on the threshold, while ROC-AUC does"
    ],
    "picked": "ROC-AUC can look optimistic when negatives vastly outnumber positives",
    "answer": "ROC-AUC can look optimistic when negatives vastly outnumber positives",
    "status": "correct",
    "endedBy": "answer",
    "learn": "With huge numbers of negatives, many false positives still give a tiny FPR; precision exposes them. Both metrics sweep thresholds.",
    "secs": 12,
    "limit": 35
   },
   {
    "id": "ts-cv",
    "stage": "validation",
    "difficulty": "medium",
    "question": "What is the right way to validate a model that forecasts next week's sales?",
    "code": "",
    "choices": [
     "Stratified k-fold on the binned sales value",
     "Leave-one-out cross-validation on shuffled rows",
     "Randomly shuffled k-fold over all the weeks",
     "Train on the past, validate on later periods"
    ],
    "picked": "Train on the past, validate on later periods",
    "answer": "Train on the past, validate on later periods",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Shuffling lets the model peek at the future. Use expanding or rolling windows (e.g. TimeSeriesSplit).",
    "secs": 12,
    "limit": 35
   }
  ]
 }
];
