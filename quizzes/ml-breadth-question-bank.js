/* ML Breadth question bank, loaded by ml-breadth-quiz.html (shared engine: mcq-quiz.js).

   Each entry: { id, stage, difficulty, q, code?, choices, learn }
   - stage and difficulty are internal: they drive sampling and the timer and are never shown.
   - choices: exactly four. choices[0] is the correct answer; the quiz shuffles the order on screen.
     Keep distractors plausible and about as long as the answer. No "all/none of the above".
   - code: optional snippet shown under the question.
   - learn: one or two sentences explaining the concept, shown after answering and in the report.
   Run `python3 tools/check_mcq_banks.py ml-breadth` after editing.
   Keep the mix at about 25% easy / 50% medium / 25% hard and the stages roughly even; banks may grow (see AGENTS.md). */
window.ML_BREADTH_BANK = [
 {
  "id": "indep-and",
  "stage": "probability",
  "difficulty": "easy",
  "q": "Events A and B are independent, with P(A) = 0.3 and P(B) = 0.5. What is P(A and B)?",
  "choices": [
   "0.15",
   "0.8",
   "0.65",
   "0.2"
  ],
  "learn": "Independence means P(A ∩ B) = P(A)·P(B)."
 },
 {
  "id": "union",
  "stage": "probability",
  "difficulty": "easy",
  "q": "P(A) = 0.4, P(B) = 0.5 and P(A and B) = 0.2. What is P(A or B)?",
  "choices": [
   "0.7",
   "0.9",
   "0.2",
   "0.5"
  ],
  "learn": "Inclusion–exclusion: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."
 },
 {
  "id": "die-mean",
  "stage": "probability",
  "difficulty": "easy",
  "q": "What is the expected value of one roll of a fair six-sided die?",
  "choices": [
   "3.5",
   "3",
   "4",
   "6"
  ],
  "learn": "E[X] = (1+2+3+4+5+6)/6 = 3.5; an expectation need not be a possible outcome."
 },
 {
  "id": "bayes-test",
  "stage": "probability",
  "difficulty": "medium",
  "q": "A condition affects 1% of people. A test catches 90% of true cases and gives a false positive for 9% of healthy people. Roughly what is P(condition | positive test)?",
  "choices": [
   "About 9%",
   "About 90%",
   "About 50%",
   "About 1%"
  ],
  "learn": "Bayes: 0.01·0.9 / (0.01·0.9 + 0.99·0.09) ≈ 0.009 / 0.098 ≈ 9%. A low base rate swamps a decent test."
 },
 {
  "id": "binom-var",
  "stage": "probability",
  "difficulty": "medium",
  "q": "X ~ Binomial(n = 100, p = 0.2). What is Var(X)?",
  "choices": [
   "16",
   "20",
   "4",
   "80"
  ],
  "learn": "Binomial variance is n·p·(1 − p) = 100 · 0.2 · 0.8 = 16 (the standard deviation is 4)."
 },
 {
  "id": "poisson-fit",
  "stage": "probability",
  "difficulty": "medium",
  "q": "Which distribution best models the number of support tickets that arrive in an hour, at a steady average rate?",
  "choices": [
   "Poisson",
   "Exponential",
   "Geometric",
   "Uniform"
  ],
  "learn": "Counts of events in a fixed window at a constant rate are Poisson; the time between those events is Exponential."
 },
 {
  "id": "memoryless",
  "stage": "probability",
  "difficulty": "medium",
  "q": "Which continuous distribution is memoryless, so P(X > s + t | X > s) = P(X > t)?",
  "choices": [
   "Exponential",
   "Normal",
   "Uniform",
   "Beta"
  ],
  "learn": "The Exponential is the only memoryless continuous distribution (the Geometric is its discrete twin)."
 },
 {
  "id": "two-kids",
  "stage": "probability",
  "difficulty": "medium",
  "q": "A family has two children and you learn at least one is a boy. Each child is independently a boy or girl with probability 1/2. What is the probability both are boys?",
  "choices": [
   "1/3",
   "1/2",
   "1/4",
   "2/3"
  ],
  "learn": "Condition on the sample space {BB, BG, GB}: only one of the three equally likely cases is BB."
 },
 {
  "id": "hh-wait",
  "stage": "probability",
  "difficulty": "hard",
  "q": "What is the expected number of fair coin flips until you first see two heads in a row?",
  "choices": [
   "6",
   "4",
   "3",
   "8"
  ],
  "learn": "Set up states: E0 = 1 + ½E1 + ½E0 and E1 = 1 + ½·0 + ½E0, which solve to E0 = 6."
 },
 {
  "id": "zero-cov",
  "stage": "probability",
  "difficulty": "hard",
  "q": "Random variables X and Y have covariance 0. Which statement is always true?",
  "choices": [
   "They are uncorrelated, but may still be dependent",
   "They must be statistically independent",
   "E[XY] = 0, whatever their means are",
   "Var(X − Y) exceeds Var(X) + Var(Y)"
  ],
  "learn": "Zero covariance only rules out a linear relationship: Y = X² with X symmetric around 0 has Cov = 0 but full dependence. Var(X − Y) = Var(X) + Var(Y) here."
 },
 {
  "id": "pvalue",
  "stage": "statistics",
  "difficulty": "easy",
  "q": "A test returns p = 0.03. What does that mean?",
  "choices": [
   "If H0 were true, data this extreme would occur about 3% of the time",
   "There is a 3% chance that the null hypothesis is true",
   "There is a 97% chance that the alternative hypothesis is true",
   "The effect is 3% of the baseline, so it is practically small"
  ],
  "learn": "A p-value is P(data this extreme | H0), not P(H0 | data)."
 },
 {
  "id": "robust-center",
  "stage": "statistics",
  "difficulty": "easy",
  "q": "Which summary statistic is most robust to a few extreme outliers?",
  "choices": [
   "Median",
   "Mean",
   "Standard deviation",
   "Range"
  ],
  "learn": "The median depends only on the middle order statistics, so a handful of outliers barely moves it."
 },
 {
  "id": "type2",
  "stage": "statistics",
  "difficulty": "medium",
  "q": "What is a Type II error?",
  "choices": [
   "Failing to reject a null hypothesis that is false",
   "Rejecting a null hypothesis that is true",
   "Choosing the significance level after seeing the data",
   "Using a one-sided test where a two-sided one was needed"
  ],
  "learn": "Type I = false positive (rate α). Type II = false negative (rate β); power is 1 − β."
 },
 {
  "id": "power-n",
  "stage": "statistics",
  "difficulty": "medium",
  "q": "Holding the effect size and α fixed, what happens to a test's power as the sample size grows?",
  "choices": [
   "It increases",
   "It decreases",
   "It stays the same",
   "It converges to α"
  ],
  "learn": "More data shrinks the standard error, so a real effect is more likely to clear the threshold."
 },
 {
  "id": "se-halve",
  "stage": "statistics",
  "difficulty": "medium",
  "q": "Roughly how many times larger must the sample be to halve the standard error of a sample mean?",
  "choices": [
   "4×",
   "2×",
   "√2×",
   "8×"
  ],
  "learn": "SE = σ/√n, so halving it needs √n to double, i.e. n to quadruple."
 },
 {
  "id": "ci-read",
  "stage": "statistics",
  "difficulty": "medium",
  "q": "Which is the correct reading of a 95% confidence interval?",
  "choices": [
   "About 95% of intervals built this way, over repeated samples, would contain the true value",
   "There is a 95% probability that the true value lies inside this particular interval",
   "About 95% of the individual data points fall somewhere inside this interval",
   "The sample mean will land inside this same interval in 95% of future samples"
  ],
  "learn": "The 95% describes the procedure. Once computed, a specific frequentist interval either contains the parameter or it doesn't."
 },
 {
  "id": "ab-test",
  "stage": "statistics",
  "difficulty": "medium",
  "q": "You compare conversion (converted: yes/no) between two large, independent A/B groups. Which test fits?",
  "choices": [
   "A two-proportion z-test (or chi-squared on the 2×2 table)",
   "A paired t-test on the two groups' conversion rates",
   "A Shapiro–Wilk test on the binary conversion flags",
   "A Kolmogorov–Smirnov test comparing the two group sizes"
  ],
  "learn": "Two independent binary outcomes → compare proportions. Paired tests need matched units; Shapiro–Wilk tests normality."
 },
 {
  "id": "fwer-20",
  "stage": "statistics",
  "difficulty": "hard",
  "q": "You run 20 independent tests at α = 0.05 and every null hypothesis is true. Roughly what is the chance of at least one false positive?",
  "choices": [
   "64%",
   "5%",
   "100%",
   "20%"
  ],
  "learn": "1 − 0.95²⁰ ≈ 0.64. Control it with Bonferroni (α/m) or an FDR method such as Benjamini–Hochberg."
 },
 {
  "id": "peeking",
  "stage": "statistics",
  "difficulty": "hard",
  "q": "In an A/B test you check the p-value every day and stop the moment it drops below 0.05. What does this do?",
  "choices": [
   "Inflates the false positive rate well above 5%",
   "Keeps the false positive rate at exactly 5%",
   "Makes the test more conservative than planned",
   "Only lowers power, leaving false positives unchanged"
  ],
  "learn": "Repeated looks give the noise many chances to cross the line. Fix the sample size in advance or use a sequential design (alpha spending)."
 },
 {
  "id": "simpson",
  "stage": "statistics",
  "difficulty": "hard",
  "q": "Treatment A has a higher success rate than B inside every hospital, but a lower success rate when all hospitals are pooled. What best explains this?",
  "choices": [
   "A confounder such as case severity is spread unevenly across the groups (Simpson's paradox)",
   "Regression to the mean in the hospitals with the most patients",
   "Survivorship bias in which patients get recorded",
   "An arithmetic error, since pooled rates must lie between the group rates in the same order"
  ],
  "learn": "If A mostly treats hard cases, pooling mixes severity into the comparison. Stratify or adjust for the confounder."
 },
 {
  "id": "linear-in",
  "stage": "linear",
  "difficulty": "easy",
  "q": "Ordinary linear regression assumes the target is linear in what?",
  "choices": [
   "The parameters (so features like x² or log x are fine)",
   "The raw features only, with no transformed terms allowed",
   "The residuals",
   "The ranks of the features"
  ],
  "learn": "'Linear' refers to the coefficients; you may add any fixed transform of the inputs as a feature."
 },
 {
  "id": "l1-zero",
  "stage": "linear",
  "difficulty": "easy",
  "q": "Which penalty tends to set some coefficients exactly to zero?",
  "choices": [
   "L1 (Lasso)",
   "L2 (Ridge)",
   "Dropout",
   "Early stopping"
  ],
  "learn": "L1 performs feature selection; L2 shrinks coefficients smoothly toward zero but rarely to exactly zero."
 },
 {
  "id": "logit-link",
  "stage": "linear",
  "difficulty": "easy",
  "q": "Logistic regression turns its linear score into a probability with which function?",
  "choices": [
   "Sigmoid",
   "ReLU",
   "Identity",
   "Step function"
  ],
  "learn": "p = σ(wᵀx + b) = 1 / (1 + e^−(wᵀx + b)); the score itself is the log-odds."
 },
 {
  "id": "ridge-collinear",
  "stage": "linear",
  "difficulty": "medium",
  "q": "Two features are almost perfectly correlated. Compared with Lasso, what does Ridge tend to do with their coefficients?",
  "choices": [
   "Ridge shares the weight across both; Lasso tends to keep one",
   "Ridge sets both to zero; Lasso keeps both of them non-zero",
   "Ridge keeps exactly one and zeroes the other, like Lasso",
   "Ridge leaves both unchanged; it acts only on uncorrelated features"
  ],
  "learn": "L2's penalty is minimized by splitting weight across correlated features; L1's corners favour picking one. Elastic Net blends the two."
 },
 {
  "id": "odds-coef",
  "stage": "linear",
  "difficulty": "medium",
  "q": "In logistic regression a feature has coefficient 0.7. What does a one-unit increase in that feature do, holding the others fixed?",
  "choices": [
   "Multiplies the odds by e^0.7 ≈ 2.0",
   "Raises the probability by 0.7",
   "Raises the probability by 70%",
   "Multiplies the probability by e^0.7"
  ],
  "learn": "Coefficients add to the log-odds, so they multiply the odds by e^β. The change in probability depends on where you start."
 },
 {
  "id": "scale-penalty",
  "stage": "linear",
  "difficulty": "medium",
  "q": "Why standardize features before fitting Ridge or Lasso?",
  "choices": [
   "The penalty treats all coefficients alike, so units would decide how hard each is penalized",
   "Without scaling, the closed-form Ridge solution does not exist at all",
   "Scaling removes the multicollinearity between correlated features",
   "Scaling makes the fitted model nonlinear in the original features"
  ],
  "learn": "A length in millimetres has values 1000× larger than in metres, so it needs a 1000× smaller coefficient and is barely penalized, while the same feature in metres is shrunk hard."
 },
 {
  "id": "r2-junk",
  "stage": "linear",
  "difficulty": "medium",
  "q": "You add a purely random feature to an OLS model and refit on the same training data. What happens to the training R²?",
  "choices": [
   "It stays the same or goes up",
   "It goes down",
   "It becomes negative",
   "It becomes equal to adjusted R²"
  ],
  "learn": "Training R² never falls when you add a feature, since OLS can set its coefficient to 0. Adjusted R² and validation scores penalize junk features."
 },
 {
  "id": "logloss-why",
  "stage": "linear",
  "difficulty": "medium",
  "q": "Why is logistic regression trained with log loss rather than MSE on the sigmoid output?",
  "choices": [
   "Log loss is convex in the weights; MSE through a sigmoid is not",
   "MSE cannot be differentiated once a sigmoid is applied to it",
   "Log loss reaches the same optimum as MSE, just in fewer steps",
   "MSE requires the two classes to be perfectly balanced to work"
  ],
  "learn": "Log loss is the negative log-likelihood of a Bernoulli model: convex, with gradient (p − y)·x that stays large for confident mistakes."
 },
 {
  "id": "normal-eq",
  "stage": "linear",
  "difficulty": "hard",
  "q": "What is the closed-form OLS solution for the weights w?",
  "choices": [
   "w = (XᵀX)⁻¹ Xᵀy",
   "w = (XXᵀ)⁻¹ Xy",
   "w = Xᵀy / n",
   "w = (XᵀX) Xᵀy"
  ],
  "learn": "Setting the gradient of ‖y − Xw‖² to zero gives XᵀXw = Xᵀy. Ridge adds λI: w = (XᵀX + λI)⁻¹Xᵀy."
 },
 {
  "id": "l1-geometry",
  "stage": "linear",
  "difficulty": "hard",
  "q": "Geometrically, why does an L1 penalty give sparse solutions?",
  "choices": [
   "Its constraint region has corners on the axes, where loss contours tend to touch it",
   "Its penalty grows faster than L2's for large weights, pushing them to zero",
   "It makes the objective non-convex, so many local minima sit at zero",
   "It adds noise to the gradient that knocks small weights to exactly zero"
  ],
  "learn": "Corners of the L1 ball lie where some coordinates are exactly 0; the round L2 ball has no corners, so the touch point is rarely on an axis."
 },
 {
  "id": "rf-variance",
  "stage": "trees",
  "difficulty": "easy",
  "q": "Compared with a single deep decision tree, which part of the error does a random forest mainly reduce?",
  "choices": [
   "Variance",
   "Bias",
   "Irreducible noise",
   "Label noise"
  ],
  "learn": "Averaging many high-variance, low-bias trees cuts variance while keeping bias roughly the same."
 },
 {
  "id": "gini-half",
  "stage": "trees",
  "difficulty": "easy",
  "q": "What is the Gini impurity of a node that is 50% class A and 50% class B?",
  "choices": [
   "0.5",
   "1.0",
   "0",
   "0.25"
  ],
  "learn": "Gini = 1 − Σ pᵢ² = 1 − (0.25 + 0.25) = 0.5, the maximum for two classes."
 },
 {
  "id": "gb-fit",
  "stage": "trees",
  "difficulty": "medium",
  "q": "In gradient boosting, what is each new tree fit to?",
  "choices": [
   "The negative gradient of the loss for the current ensemble (residuals for MSE)",
   "A bootstrap sample of the rows, drawn independently of earlier trees",
   "The original labels, using a fresh random subset of the features",
   "Only the misclassified rows from the previous round, weighted equally"
  ],
  "learn": "Boosting is gradient descent in function space: every tree is a step toward lower loss. Bootstrapping is bagging."
 },
 {
  "id": "rf-mtry",
  "stage": "trees",
  "difficulty": "medium",
  "q": "Why does a random forest consider only a random subset of features at each split?",
  "choices": [
   "To decorrelate the trees, so averaging cuts variance further",
   "To lower the bias of each individual tree in the forest",
   "So the forest can handle missing values in any feature",
   "To let every tree grow deeper before it stops splitting"
  ],
  "learn": "If one feature is strong, every bagged tree would split on it first and the trees would be alike. Feature subsampling breaks that."
 },
 {
  "id": "shrinkage",
  "stage": "trees",
  "difficulty": "medium",
  "q": "In gradient boosting, lowering the learning rate (shrinkage) usually means you need what?",
  "choices": [
   "More trees, which usually generalize better in return",
   "Fewer trees, since each one now does more work",
   "Deeper trees, with the same number of rounds",
   "No change at all to the number of trees"
  ],
  "learn": "Smaller steps need more of them; tune n_estimators together with the learning rate, often via early stopping."
 },
 {
  "id": "tree-scale",
  "stage": "trees",
  "difficulty": "medium",
  "q": "Do decision trees need standardized features?",
  "choices": [
   "No: splits depend only on the order of a feature's values",
   "Yes, or features with large ranges dominate the splits",
   "Only for features with negative values",
   "Only when the target is continuous"
  ],
  "learn": "Any monotonic transform of a feature leaves the possible tree splits unchanged."
 },
 {
  "id": "oob",
  "stage": "trees",
  "difficulty": "medium",
  "q": "What is the out-of-bag (OOB) error of a random forest?",
  "choices": [
   "Each row's error using only trees whose bootstrap sample left it out",
   "The training error of the full forest on every row it saw",
   "The error on a separate holdout set chosen by the user",
   "The error of the single worst-performing tree in the forest"
  ],
  "learn": "Each bootstrap sample leaves out about 37% of rows, giving a free validation estimate."
 },
 {
  "id": "mdi-bias",
  "stage": "trees",
  "difficulty": "hard",
  "q": "Why can impurity-based (MDI) feature importance from a tree ensemble be misleading?",
  "choices": [
   "It favours high-cardinality features and is computed on training data",
   "It is always negative for features that carry no signal at all",
   "It cannot be computed for gradient-boosted tree ensembles",
   "It requires every feature to be standardized before fitting"
  ],
  "learn": "Features with many possible split points get more chances to reduce impurity by luck. Permutation importance on held-out data, or SHAP, is safer."
 },
 {
  "id": "xgb-gamma",
  "stage": "trees",
  "difficulty": "hard",
  "q": "In XGBoost, what does the γ (gamma, min_split_loss) parameter control?",
  "choices": [
   "The minimum loss reduction a split needs to be kept",
   "The learning rate (shrinkage) applied to each new tree",
   "The L1 penalty applied to the weights of every leaf",
   "The fraction of rows sampled when building each tree"
  ],
  "learn": "Gain is compared with γ, so a larger γ prunes splits with small gain. λ is the L2 penalty on leaf weights and α the L1."
 },
 {
  "id": "rf-extrap",
  "stage": "trees",
  "difficulty": "hard",
  "q": "A random forest regressor was trained on targets between 0 and 100. What does it predict for inputs far outside the training range?",
  "choices": [
   "Values that stay within roughly the training target range",
   "Values that keep growing along the trend in the data",
   "An error, because the inputs are out of range",
   "NaN for every such input"
  ],
  "learn": "Each leaf predicts an average of training targets, so trees can't extrapolate. Linear models or a trend term can."
 },
 {
  "id": "knn-k1",
  "stage": "classic",
  "difficulty": "easy",
  "q": "What bias and variance does k-NN with k = 1 typically have?",
  "choices": [
   "Low bias, high variance",
   "High bias, low variance",
   "Low bias, low variance",
   "High bias, high variance"
  ],
  "learn": "With k = 1 the boundary bends around every training point. A larger k smooths it: more bias, less variance."
 },
 {
  "id": "knn-scale",
  "stage": "classic",
  "difficulty": "easy",
  "q": "Why should you scale features before running k-NN?",
  "choices": [
   "Otherwise large-range features dominate the distance",
   "k-NN needs normally distributed features to work",
   "Scaling makes the training step run much faster",
   "Scaling prevents ties between equally distant neighbours"
  ],
  "learn": "Distance mixes all features; income in dollars would swamp age in years."
 },
 {
  "id": "nb-assume",
  "stage": "classic",
  "difficulty": "easy",
  "q": "What does Naive Bayes assume about the features?",
  "choices": [
   "They are conditionally independent given the class",
   "They are independent of the class",
   "They are all normally distributed",
   "They are uncorrelated with each other unconditionally"
  ],
  "learn": "P(x | y) = Π P(xᵢ | y). The assumption is rarely true but the rankings are often still useful."
 },
 {
  "id": "support-vectors",
  "stage": "classic",
  "difficulty": "medium",
  "q": "What are the support vectors of an SVM?",
  "choices": [
   "Training points on or inside the margin; they alone fix the boundary",
   "Every training point, each given equal weight in the solution",
   "The training points farthest away from the decision boundary",
   "The class centroids computed from the training data"
  ],
  "learn": "Points safely outside the margin have zero dual weight; removing them leaves the boundary unchanged."
 },
 {
  "id": "svm-c",
  "stage": "classic",
  "difficulty": "medium",
  "q": "In a soft-margin SVM, what does increasing C do?",
  "choices": [
   "Punishes margin violations more: narrower margin, higher variance",
   "Widens the margin and tolerates more training violations",
   "Strengthens the L2 regularization applied to the weights",
   "Switches the model from a linear to a nonlinear kernel"
  ],
  "learn": "C is the inverse of regularization strength: large C fits the training data tightly, small C prefers a wide margin."
 },
 {
  "id": "kernel-trick",
  "stage": "classic",
  "difficulty": "medium",
  "q": "What does the kernel trick let an SVM do?",
  "choices": [
   "Use dot products in a high-dimensional space without building it",
   "Train faster on data that is already linearly separable",
   "Handle missing feature values without any imputation",
   "Output calibrated class probabilities straight from the margin"
  ],
  "learn": "The dual form only needs ⟨φ(x), φ(z)⟩, which a kernel K(x, z) supplies directly; the RBF kernel's feature space is infinite."
 },
 {
  "id": "rbf-gamma",
  "stage": "classic",
  "difficulty": "medium",
  "q": "For an RBF-kernel SVM, what does a very large γ tend to do?",
  "choices": [
   "Overfit, since each point's influence becomes very local",
   "Underfit, since the boundary becomes nearly linear",
   "Make the model equivalent to a linear SVM",
   "Nothing, since only C changes how tightly it fits"
  ],
  "learn": "γ is the inverse width of the Gaussian: large γ → bumpy, memorizing boundaries; small γ → smooth ones."
 },
 {
  "id": "laplace",
  "stage": "classic",
  "difficulty": "medium",
  "q": "Why use Laplace (add-one) smoothing in multinomial Naive Bayes?",
  "choices": [
   "So an unseen word–class pair doesn't zero out that class",
   "To rescale every document's word counts to unit length",
   "To reduce the bias toward the most frequent class label",
   "To make prediction faster on very long documents"
  ],
  "learn": "One zero factor wipes out the whole product. Adding a pseudo-count keeps every likelihood positive."
 },
 {
  "id": "curse-dim",
  "stage": "classic",
  "difficulty": "hard",
  "q": "As the number of dimensions grows with a fixed number of points, what happens to k-NN distances?",
  "choices": [
   "Nearest and farthest distances become nearly equal",
   "All pairwise distances shrink toward zero",
   "Neighbours get more reliable as information grows",
   "Distances stop obeying the triangle inequality"
  ],
  "learn": "In high dimensions distances concentrate. Reduce dimensions or learn a metric before relying on neighbours."
 },
 {
  "id": "svm-proba",
  "stage": "classic",
  "difficulty": "hard",
  "q": "Why aren't raw SVM decision values good probabilities?",
  "choices": [
   "They are uncalibrated margin distances; use Platt or isotonic scaling",
   "They lie between 0 and 1 but are always skewed toward 0.5",
   "They already sum to one across classes, which hides uncertainty",
   "They are log-odds by construction, so only a sigmoid is missing"
  ],
  "learn": "The SVM objective never models likelihood. Calibrate the scores on held-out data."
 },
 {
  "id": "kmeans-obj",
  "stage": "unsupervised",
  "difficulty": "easy",
  "q": "What does k-means minimize?",
  "choices": [
   "Within-cluster squared distance to centroids",
   "The total distance between cluster centroids",
   "The number of clusters needed to fit the data",
   "One minus the average silhouette score"
  ],
  "learn": "This is called inertia. Lloyd's algorithm alternates assigning points and moving centroids."
 },
 {
  "id": "pc1",
  "stage": "unsupervised",
  "difficulty": "easy",
  "q": "The first principal component of PCA points in the direction of what?",
  "choices": [
   "Maximum variance in the data",
   "Maximum correlation with the target",
   "Minimum variance in the data",
   "The feature with the largest values"
  ],
  "learn": "PCs are eigenvectors of the covariance matrix, ordered by eigenvalue (variance explained). PCA is unsupervised."
 },
 {
  "id": "kmeans-shapes",
  "stage": "unsupervised",
  "difficulty": "medium",
  "q": "Which kind of clusters does k-means handle worst?",
  "choices": [
   "Non-convex shapes, like two interleaved crescents",
   "Spherical, well-separated clusters of similar size",
   "Clusters containing exactly equal numbers of points",
   "Clusters drawn from Gaussians with the same variance"
  ],
  "learn": "k-means carves space into Voronoi cells around centroids, which suits round, similar-size blobs. Use DBSCAN or spectral clustering for odd shapes."
 },
 {
  "id": "dbscan",
  "stage": "unsupervised",
  "difficulty": "medium",
  "q": "Which algorithm labels points in low-density regions as noise and doesn't need the number of clusters?",
  "choices": [
   "DBSCAN",
   "k-means",
   "Gaussian mixture model",
   "Agglomerative clustering with k fixed"
  ],
  "learn": "DBSCAN grows clusters from core points with at least min_samples neighbours within eps; unreachable points are noise."
 },
 {
  "id": "elbow",
  "stage": "unsupervised",
  "difficulty": "medium",
  "q": "You plot k-means inertia against k and pick the k where the curve bends. What is this called?",
  "choices": [
   "The elbow method",
   "The silhouette method",
   "The gap statistic",
   "The kernel trick"
  ],
  "learn": "Inertia always falls as k grows; you look for where adding clusters stops paying off."
 },
 {
  "id": "pca-scale",
  "stage": "unsupervised",
  "difficulty": "medium",
  "q": "Why standardize features before PCA when they are in different units?",
  "choices": [
   "PCA follows variance, so big-unit features would dominate",
   "PCA requires normally distributed inputs to be valid",
   "Standardizing is what makes the components orthogonal",
   "The eigendecomposition fails to converge without it"
  ],
  "learn": "PCA on raw features is PCA on the covariance matrix; standardizing first makes it PCA on the correlation matrix."
 },
 {
  "id": "kmeanspp",
  "stage": "unsupervised",
  "difficulty": "medium",
  "q": "What does k-means++ improve?",
  "choices": [
   "Initialization: it spreads starting centroids apart",
   "The choice of the number of clusters k",
   "The distance metric used to assign points",
   "Support for categorical and mixed features"
  ],
  "learn": "Seeding each new centroid with probability ∝ D(x)² gives faster convergence and better local optima."
 },
 {
  "id": "gmm",
  "stage": "unsupervised",
  "difficulty": "hard",
  "q": "How does a Gaussian mixture model differ from k-means?",
  "choices": [
   "Soft assignments and elliptical clusters, each with its own covariance",
   "It finds the number of clusters itself, with no k to choose",
   "It is deterministic and always reaches the global optimum",
   "It can only model clusters in a single dimension"
  ],
  "learn": "k-means is roughly a GMM with equal, spherical covariances and hard assignments. GMMs are fit with EM; pick k with BIC."
 },
 {
  "id": "tsne-caveat",
  "stage": "unsupervised",
  "difficulty": "hard",
  "q": "Which caution applies when reading a t-SNE plot?",
  "choices": [
   "The distances between clusters and the cluster sizes are not reliably meaningful",
   "It preserves global distances exactly, so far clusters are truly far",
   "It is a linear projection, so the axes can be interpreted like PCs",
   "The result does not depend on perplexity or the random seed"
  ],
  "learn": "t-SNE keeps local neighbourhoods, not global geometry. Try several perplexities and seeds before drawing conclusions."
 },
 {
  "id": "pca-ev",
  "stage": "unsupervised",
  "difficulty": "hard",
  "q": "The covariance matrix has eigenvalues 6, 3 and 1. What fraction of variance do the first two principal components explain?",
  "choices": [
   "90%",
   "60%",
   "30%",
   "67%"
  ],
  "learn": "Variance explained = (6 + 3) / (6 + 3 + 1) = 0.9."
 },
 {
  "id": "precision",
  "stage": "metrics",
  "difficulty": "easy",
  "q": "Which formula defines precision?",
  "choices": [
   "TP / (TP + FP)",
   "TP / (TP + FN)",
   "TN / (TN + FP)",
   "(TP + TN) / total"
  ],
  "learn": "Precision: of the predicted positives, how many are real. Recall is TP / (TP + FN)."
 },
 {
  "id": "recall-use",
  "stage": "metrics",
  "difficulty": "easy",
  "q": "When screening for a dangerous disease, missing a true case is very costly. Which metric matters most?",
  "choices": [
   "Recall",
   "Precision",
   "Specificity",
   "Accuracy"
  ],
  "learn": "Recall (sensitivity) counts how many real positives you catch; false negatives are the expensive error."
 },
 {
  "id": "acc-imbal",
  "stage": "metrics",
  "difficulty": "easy",
  "q": "Data is 99% negative. What accuracy does a model that always predicts 'negative' get?",
  "choices": [
   "99%",
   "1%",
   "50%",
   "0%"
  ],
  "learn": "Accuracy hides failure on rare classes. Look at recall, precision and PR-AUC for the minority class."
 },
 {
  "id": "f1-calc",
  "stage": "metrics",
  "difficulty": "medium",
  "q": "Precision is 0.5 and recall is 1.0. What is F1?",
  "choices": [
   "0.67",
   "0.75",
   "0.5",
   "1.0"
  ],
  "learn": "F1 is the harmonic mean: 2PR / (P + R) = 2·0.5·1 / 1.5 ≈ 0.67. It is pulled toward the smaller value."
 },
 {
  "id": "auc-meaning",
  "stage": "metrics",
  "difficulty": "medium",
  "q": "ROC AUC equals the probability of what?",
  "choices": [
   "A random positive gets a higher score than a random negative",
   "A random prediction is correct at the 0.5 threshold",
   "Precision exceeds recall at the best threshold",
   "The model ranks every positive above every negative"
  ],
  "learn": "AUC is a ranking metric (the Mann–Whitney U statistic). 0.5 is random and 1.0 is perfect ranking."
 },
 {
  "id": "prauc-rare",
  "stage": "metrics",
  "difficulty": "medium",
  "q": "For a rare positive class, why is PR-AUC often preferred to ROC-AUC?",
  "choices": [
   "ROC-AUC can look optimistic when negatives vastly outnumber positives",
   "PR-AUC does not depend on the threshold, while ROC-AUC does",
   "ROC-AUC simply cannot be computed on imbalanced data",
   "PR-AUC is always the higher of the two, so it reads better"
  ],
  "learn": "With huge numbers of negatives, many false positives still give a tiny FPR; precision exposes them. Both metrics sweep thresholds."
 },
 {
  "id": "rmse-mae",
  "stage": "metrics",
  "difficulty": "medium",
  "q": "Which regression metric penalizes a few large errors most heavily?",
  "choices": [
   "RMSE",
   "MAE",
   "Median absolute error",
   "MAPE on large targets"
  ],
  "learn": "Squaring makes one error of 10 count as much as a hundred errors of 1. MAE grows linearly."
 },
 {
  "id": "macro-f1",
  "stage": "metrics",
  "difficulty": "medium",
  "q": "In a multi-class problem, what does macro-averaged F1 do?",
  "choices": [
   "Averages per-class F1 equally, so rare classes count as much",
   "Weights each class's F1 by how many examples it has",
   "Pools TP, FP and FN across all classes, then computes F1",
   "Returns exactly the same value as overall accuracy"
  ],
  "learn": "Weighted-F1 weights by support. Micro-F1 pools counts and, for single-label problems, equals accuracy."
 },
 {
  "id": "calibration",
  "stage": "metrics",
  "difficulty": "hard",
  "q": "Among cases a model scores 0.8, only 50% are actually positive. What kind of problem is this?",
  "choices": [
   "Calibration; Platt or isotonic scaling fixes it, keeping ranking",
   "Discrimination, so the model's ROC AUC must be low",
   "Recall, which lowering the decision threshold would fix",
   "Class imbalance, which only resampling the data can fix"
  ],
  "learn": "A model can rank well (high AUC) and still be miscalibrated. Check with a reliability diagram or the Brier score."
 },
 {
  "id": "auc-thresh",
  "stage": "metrics",
  "difficulty": "hard",
  "q": "You move the classification threshold from 0.5 to 0.3. What happens to ROC AUC?",
  "choices": [
   "It stays the same; AUC spans all thresholds",
   "It increases, because recall goes up",
   "It decreases, because precision goes down",
   "It becomes undefined for thresholds below 0.5"
  ],
  "learn": "Thresholds change precision, recall and F1, but not ranking metrics such as AUC."
 },
 {
  "id": "underfit",
  "stage": "validation",
  "difficulty": "easy",
  "q": "Training error and validation error are both high. What does this suggest?",
  "choices": [
   "High bias (underfitting)",
   "High variance (overfitting)",
   "Data leakage",
   "A well-fitted model"
  ],
  "learn": "Add capacity or better features, or reduce regularization."
 },
 {
  "id": "overfit",
  "stage": "validation",
  "difficulty": "easy",
  "q": "Training error is low but validation error is much higher. What does this suggest?",
  "choices": [
   "High variance (overfitting)",
   "High bias (underfitting)",
   "Too little model capacity",
   "A bug in the validation metric only"
  ],
  "learn": "Regularize, get more data, simplify the model, or stop training earlier."
 },
 {
  "id": "kfold-why",
  "stage": "validation",
  "difficulty": "medium",
  "q": "Why use k-fold cross-validation instead of a single train/validation split?",
  "choices": [
   "Every row is validated once, giving a lower-variance estimate",
   "It is faster than fitting on a single train/validation split",
   "It prevents data leakage automatically, whatever the pipeline",
   "Each fit gets to train on the full dataset, so models are better"
  ],
  "learn": "A single split's score depends a lot on which rows landed where; averaging over k folds smooths that out."
 },
 {
  "id": "ts-cv",
  "stage": "validation",
  "difficulty": "medium",
  "q": "What is the right way to validate a model that forecasts next week's sales?",
  "choices": [
   "Train on the past, validate on later periods",
   "Randomly shuffled k-fold over all the weeks",
   "Leave-one-out cross-validation on shuffled rows",
   "Stratified k-fold on the binned sales value"
  ],
  "learn": "Shuffling lets the model peek at the future. Use expanding or rolling windows (e.g. TimeSeriesSplit)."
 },
 {
  "id": "scaler-leak",
  "stage": "validation",
  "difficulty": "medium",
  "q": "You fit a StandardScaler on the full dataset before splitting into train and test. What does this cause?",
  "choices": [
   "Leakage: test statistics shape training, so scores look optimistic",
   "Nothing, since scaling is unsupervised and uses no labels",
   "Underfitting, because the scaled features lose information",
   "A higher variance in the test score, but no bias in it"
  ],
  "learn": "Fit every preprocessing step on the training fold only; a scikit-learn Pipeline inside cross-validation does this for you."
 },
 {
  "id": "group-split",
  "stage": "validation",
  "difficulty": "medium",
  "q": "Several rows come from the same patient. How should you split for validation?",
  "choices": [
   "Group k-fold by patient, so none spans train and validation",
   "Random k-fold over the individual rows",
   "Stratified k-fold on the label, ignoring patients",
   "Shuffle the rows, then take a plain 80/20 split"
  ],
  "learn": "Rows from one patient are correlated. Letting the model see the patient in training inflates validation scores."
 },
 {
  "id": "smote-where",
  "stage": "validation",
  "difficulty": "medium",
  "q": "When using SMOTE oversampling with cross-validation, where should you apply it?",
  "choices": [
   "Only to the training folds, inside each split",
   "To the full dataset before splitting",
   "To the validation folds only",
   "To the final test set"
  ],
  "learn": "Synthetic points made from validation rows leak into training. imblearn's Pipeline applies resampling only during fit."
 },
 {
  "id": "nested-cv",
  "stage": "validation",
  "difficulty": "hard",
  "q": "Why use nested cross-validation?",
  "choices": [
   "Inner loop tunes, outer loop scores, so tuning doesn't bias the score",
   "It doubles the amount of training data available to each model",
   "It corrects class imbalance separately within each fold",
   "It is required whenever the data is a time series"
  ],
  "learn": "The best-of-many score on the tuning folds is biased upward. The outer folds never take part in tuning."
 },
 {
  "id": "target-enc",
  "stage": "validation",
  "difficulty": "hard",
  "q": "You target-encode a high-cardinality category using the mean label over all training rows, including each row's own label. What happens?",
  "choices": [
   "Leakage and overfitting; use out-of-fold, smoothed encoding",
   "Underfitting, because rare categories get averaged away",
   "No problem, as long as each category has at least one row",
   "Only the ordering information within the category is lost"
  ],
  "learn": "Rare categories effectively encode their own label. Compute each row's encoding without it (K-fold) and shrink toward the global mean."
 },
 {
  "id": "learning-curve",
  "stage": "validation",
  "difficulty": "hard",
  "q": "Training and validation error converge to the same high value as you add data. What will more data do?",
  "choices": [
   "Little: it's bias-limited, so add capacity or features",
   "Fix it, because more data always lowers error",
   "Increase the variance of the fitted model",
   "Cause leakage between the train and validation sets"
  ],
  "learn": "Converged, high curves mean underfitting. A gap between the curves is what more data closes."
 },
 {
  "id": "lr-diverge",
  "stage": "optimization",
  "difficulty": "easy",
  "q": "Early in training the loss oscillates wildly and then diverges. What should you try first?",
  "choices": [
   "Lower the learning rate",
   "Add more layers",
   "Remove regularization",
   "Train for more epochs"
  ],
  "learn": "Steps that are too large overshoot the minimum. Also check the data for NaNs and consider gradient clipping."
 },
 {
  "id": "ce-multiclass",
  "stage": "optimization",
  "difficulty": "easy",
  "q": "What is the standard loss for multi-class classification with softmax outputs?",
  "choices": [
   "Cross-entropy",
   "Mean squared error",
   "Hinge loss",
   "Huber loss"
  ],
  "learn": "Cross-entropy is the negative log-likelihood of the true class under the softmax distribution."
 },
 {
  "id": "mse-const",
  "stage": "optimization",
  "difficulty": "easy",
  "q": "If you predict a single constant for every row, which constant minimizes MSE?",
  "choices": [
   "The mean",
   "The median",
   "The mode",
   "The maximum"
  ],
  "learn": "d/dc Σ(yᵢ − c)² = 0 gives c = mean(y)."
 },
 {
  "id": "mae-const",
  "stage": "optimization",
  "difficulty": "medium",
  "q": "If you predict a single constant for every row, which constant minimizes MAE?",
  "choices": [
   "The median",
   "The mean",
   "The mode",
   "The midrange"
  ],
  "learn": "The subgradient of Σ|yᵢ − c| is zero when half the points lie on each side. Quantile (pinball) loss generalizes this."
 },
 {
  "id": "momentum",
  "stage": "optimization",
  "difficulty": "medium",
  "q": "What does momentum add to SGD?",
  "choices": [
   "A decaying average of past gradients that damps oscillation",
   "A separate learning rate for each parameter from its history",
   "Second-order curvature information from the Hessian",
   "A cap on the gradient norm applied at every step"
  ],
  "learn": "v ← βv + g; w ← w − ηv. Per-parameter rates are what AdaGrad, RMSProp and Adam add."
 },
 {
  "id": "adam",
  "stage": "optimization",
  "difficulty": "medium",
  "q": "What does Adam combine?",
  "choices": [
   "Momentum plus per-parameter scaling by squared-gradient averages",
   "L1 and L2 penalties applied together to every weight",
   "Newton's method with a backtracking line search",
   "SGD with dropout and averaging of the weights over time"
  ],
  "learn": "Adam keeps m (mean of gradients) and v (mean of squared gradients), bias-corrects both, and steps by m̂ / (√v̂ + ε)."
 },
 {
  "id": "huber",
  "stage": "optimization",
  "difficulty": "medium",
  "q": "Why is Huber loss useful?",
  "choices": [
   "Quadratic for small errors, linear for large ones: robust and smooth",
   "It ignores every error above a threshold, so outliers have no effect",
   "It pushes the weights toward sparsity, like an L1 penalty",
   "It is designed for classification problems with noisy labels"
  ],
  "learn": "Huber caps the gradient at ±δ for large residuals; MSE's gradient keeps growing with the error."
 },
 {
  "id": "adamw",
  "stage": "optimization",
  "difficulty": "medium",
  "q": "What does AdamW change compared with Adam plus an L2 term in the loss?",
  "choices": [
   "Weight decay is applied directly, not through Adam's scaling",
   "It removes the momentum term from Adam's update",
   "It adds a learning-rate warmup schedule to Adam",
   "It updates with only the sign of each gradient"
  ],
  "learn": "With plain Adam, an L2 gradient gets divided by √v, so heavily updated weights barely decay. AdamW decays all weights consistently."
 },
 {
  "id": "focal",
  "stage": "optimization",
  "difficulty": "hard",
  "q": "How does focal loss modify cross-entropy?",
  "choices": [
   "Scales it by (1 − p_t)^γ to down-weight easy examples",
   "Adds an L1 penalty on the logits to the loss",
   "Squares the logits before applying the softmax",
   "Drops the minority class from the loss entirely"
  ],
  "learn": "With γ around 2 the flood of easy negatives stops dominating the gradient. RetinaNet introduced it for dense detection."
 },
 {
  "id": "batch-lr",
  "stage": "optimization",
  "difficulty": "hard",
  "q": "You increase the SGD batch size 4×. What is a common heuristic for the learning rate?",
  "choices": [
   "Scale it up about 4× (the linear scaling rule), usually with a warmup",
   "Divide it by 4 to keep training stable",
   "Keep it unchanged, since batch size doesn't interact with it",
   "Set it to zero for the first epoch, then restore it"
  ],
  "learn": "A bigger batch gives a less noisy gradient, allowing bigger steps. Warmup avoids early instability; the rule breaks down at very large batches."
 },
 {
  "id": "relu",
  "stage": "deep-learning",
  "difficulty": "easy",
  "q": "What is ReLU(x)?",
  "choices": [
   "max(0, x)",
   "1 / (1 + e^−x)",
   "tanh(x)",
   "x²"
  ],
  "learn": "ReLU is cheap and doesn't saturate for x > 0. 'Dying ReLU' (units stuck at 0) is fixed by Leaky ReLU or GELU."
 },
 {
  "id": "dropout",
  "stage": "deep-learning",
  "difficulty": "easy",
  "q": "What does dropout do during training?",
  "choices": [
   "Randomly zeroes activations to regularize",
   "Permanently removes the least useful layers",
   "Lowers the learning rate as training goes on",
   "Drops a random subset of the training examples"
  ],
  "learn": "Each step trains a random sub-network. At inference dropout is off; with inverted dropout, activations are rescaled during training."
 },
 {
  "id": "vanish-sigmoid",
  "stage": "deep-learning",
  "difficulty": "medium",
  "q": "Why do deep networks with sigmoid activations suffer from vanishing gradients?",
  "choices": [
   "Its derivative is at most 0.25, so gradients shrink layer by layer",
   "The sigmoid is not differentiable at zero, so gradients break",
   "The sigmoid outputs negative values that cancel each other out",
   "The sigmoid makes the weights grow too large to train"
  ],
  "learn": "Chain-rule products of small factors decay exponentially with depth. ReLU, residual connections and normalization fix this."
 },
 {
  "id": "bn-infer",
  "stage": "deep-learning",
  "difficulty": "medium",
  "q": "Which statistics does batch normalization use at inference time?",
  "choices": [
   "Running mean and variance from training",
   "The mean and variance of the current batch",
   "A fixed mean of 0 and a variance of 1",
   "Statistics computed over the whole test set"
  ],
  "learn": "That's why model.eval() matters: in training mode BN would use the batch's own statistics and change with the batch."
 },
 {
  "id": "zero-init",
  "stage": "deep-learning",
  "difficulty": "medium",
  "q": "Why not initialize all of a network's weights to zero?",
  "choices": [
   "All neurons in a layer get identical gradients and stay alike",
   "The gradients explode on the very first update step",
   "The loss becomes NaN immediately in the forward pass",
   "The bias terms can no longer be learned at all"
  ],
  "learn": "Random initialization breaks the symmetry between units. Biases can safely start at zero."
 },
 {
  "id": "he-init",
  "stage": "deep-learning",
  "difficulty": "medium",
  "q": "He (Kaiming) initialization is designed for which activation?",
  "choices": [
   "ReLU",
   "Sigmoid",
   "Tanh",
   "Softmax"
  ],
  "learn": "Variance 2/fan_in makes up for ReLU zeroing half its inputs. Xavier/Glorot, 1/fan_avg, suits tanh."
 },
 {
  "id": "softmax-shift",
  "stage": "deep-learning",
  "difficulty": "medium",
  "q": "How does softmax([1, 2, 3]) compare with softmax([101, 102, 103])?",
  "choices": [
   "Identical: adding a constant to every input changes nothing",
   "The second is much more peaked on the largest value",
   "The second is nearly uniform across the three values",
   "The second is mathematically undefined (it overflows)"
  ],
  "learn": "e^(xᵢ+c) / Σ e^(xⱼ+c) = e^xᵢ / Σ e^xⱼ. Implementations subtract the max for numerical stability."
 },
 {
  "id": "residual",
  "stage": "deep-learning",
  "difficulty": "hard",
  "q": "Why do residual (skip) connections help train very deep networks?",
  "choices": [
   "The identity path carries gradients back; blocks learn corrections",
   "They cut the number of parameters in each block roughly in half",
   "They remove the need for any normalization layers in the network",
   "They act as a built-in form of dropout on each block's output"
  ],
  "learn": "With y = x + F(x), ∂y/∂x = I + ∂F/∂x, so the gradient doesn't vanish even when F's gradient is small."
 },
 {
  "id": "ln-vs-bn",
  "stage": "deep-learning",
  "difficulty": "hard",
  "q": "Why do transformers use LayerNorm rather than BatchNorm?",
  "choices": [
   "LayerNorm works per token, independent of batch size and padding",
   "LayerNorm is always faster than BatchNorm on modern GPUs",
   "BatchNorm cannot be backpropagated through attention layers",
   "LayerNorm also encodes each token's position in the sequence"
  ],
  "learn": "BatchNorm statistics are noisy with small or variable-length batches and awkward for autoregressive decoding. Many LLMs use RMSNorm."
 },
 {
  "id": "clip-grad",
  "stage": "deep-learning",
  "difficulty": "hard",
  "q": "What is the usual fix for exploding gradients when training an RNN?",
  "choices": [
   "Clip the gradient norm",
   "Raise the learning rate",
   "Remove the bias terms",
   "Switch the output layer to a sigmoid"
  ],
  "learn": "Rescaling g to at most a threshold norm caps the step size. Gated cells (LSTM/GRU) address vanishing gradients."
 },
 {
  "id": "precision-at-k",
  "stage": "metrics",
  "difficulty": "medium",
  "q": "Reviewers can check K = 50,000 listings a day, so you send them the 50,000 highest-scoring ones. 15,000 of those turn out to be violations, out of 25,000 violations in total that day. What is Precision@K?",
  "choices": [
   "0.30",
   "0.60",
   "0.50",
   "0.003"
  ],
  "learn": "Precision@K = positives in the top K / K = 15,000 / 50,000 = 0.30. Recall@K would be 15,000 / 25,000 = 0.60. With a fixed review capacity you rank and take the top K instead of picking a probability threshold."
 },
 {
  "id": "pk-ceiling",
  "stage": "metrics",
  "difficulty": "hard",
  "q": "Review capacity is K = 50,000 listings a day, but there are only 20,000 violating listings in total. What is the highest Precision@K even a perfect model can reach?",
  "choices": [
   "0.4",
   "1.0",
   "0.2",
   "0.04"
  ],
  "learn": "Even a perfect ranking puts all 20,000 positives in the top K and fills the rest with negatives: 20,000 / 50,000 = 0.4. When K exceeds the number of positives, report Recall@K, which can still reach 1.0."
 },
 {
  "id": "monotone",
  "stage": "trees",
  "difficulty": "medium",
  "q": "Your fraud GBDT scores sellers with 3 prior violations as lower risk than sellers with 2, a quirk of sparse data. How do you make more prior violations never lower the score?",
  "choices": [
   "Set a +1 monotone constraint on that feature",
   "Raise min_data_in_leaf for that one feature",
   "Drop the feature and retrain without it",
   "Increase scale_pos_weight for the positives"
  ],
  "learn": "A monotone constraint (+1) forces the score to be non-decreasing in that feature, holding others fixed: every split on it must give the higher-value leaf a value at least as large. It costs a little fit but makes the model explainable and hard to game."
 },
 {
  "id": "leaf-wise",
  "stage": "trees",
  "difficulty": "medium",
  "q": "How does LightGBM grow each tree by default, and what is the main risk?",
  "choices": [
   "Leaf-wise (best leaf first); overfits small data unless num_leaves is capped",
   "Level-wise (whole depth at once); underfits large data unless depth is raised",
   "Symmetric (same split per level); slow on sparse data unless features are bundled",
   "Random splits per node; high variance unless many trees are averaged"
  ],
  "learn": "LightGBM splits whichever leaf most reduces the loss, giving lower loss for the same number of leaves than XGBoost's level-wise default, but deep lopsided trees overfit small data. Cap num_leaves and raise min_data_in_leaf."
 },
 {
  "id": "embeddings-in-trees",
  "stage": "trees",
  "difficulty": "hard",
  "q": "Why turn a 512-dimensional image embedding into a few scores (classifier probability, similarity to banned items) before feeding it to a GBDT?",
  "choices": [
   "Each split tests one dimension, and single dimensions mean little alone",
   "Tree libraries cannot accept more than 255 input features per model",
   "Embedding values can be negative, and trees cannot split on negatives",
   "Raw embeddings would push GBDT inference latency above one second"
  ],
  "learn": "Trees split on one feature at a time, but an embedding's meaning lives in directions across many dimensions. A logistic head, cosine similarity to known-bad items or a kNN bad rate compress it into numbers that trees can combine with tabular features."
 },
 {
  "id": "offline-online-gap",
  "stage": "validation",
  "difficulty": "medium",
  "q": "A new recommender beats the old one on offline NDCG@10 measured on logged clicks, but loses on purchases in an A/B test. What is the most likely reason?",
  "choices": [
   "Logged data covers only items the old model showed (selection bias)",
   "NDCG@10 is computed incorrectly whenever k is below 20",
   "The A/B test ran on too few users to detect the true gain",
   "Offline metrics always overstate gains by a fixed factor"
  ],
  "learn": "Offline metrics are measured on data the old system generated, and their target (a click) is a proxy for the business goal (a purchase). Offline metrics pick candidates; the online A/B test decides."
 }
];
