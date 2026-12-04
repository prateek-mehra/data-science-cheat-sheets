/* Statistics question bank, loaded by statistics-quiz.html (shared engine: mcq-quiz.js).

   Each entry: { id, stage, difficulty, q, code?, choices, learn }
   - stage and difficulty are internal: they drive sampling and the timer and are never shown.
   - choices: exactly four. choices[0] is the correct answer; the quiz shuffles the order on screen.
     Keep distractors plausible and about as long as the answer. No "all/none of the above".
   - code: optional snippet shown under the question.
   - learn: one or two sentences explaining the concept, shown after answering and in the report.
   Run `python3 tools/check_mcq_banks.py statistics` after editing.
   Keep the mix at about 25% easy / 50% medium / 25% hard and the stages roughly even; banks may grow (see AGENTS.md). */
window.STATISTICS_BANK = 
[
 {
  "id": "mode-categorical",
  "stage": "descriptive",
  "difficulty": "easy",
  "q": "Which measure of centre makes sense for a categorical column such as payment method (card, cash, wallet)?",
  "choices": [
   "The mode",
   "The mean",
   "The median",
   "The geometric mean"
  ],
  "learn": "Unordered categories have no arithmetic or ordering, so only the most frequent value (the mode) is meaningful."
 },
 {
  "id": "right-skew-order",
  "stage": "descriptive",
  "difficulty": "easy",
  "q": "Household income has a long right tail. How do the mean and median typically compare?",
  "choices": [
   "The mean is above the median",
   "The median is above the mean",
   "They are equal, since both measure the centre",
   "The mode is above the mean"
  ],
  "learn": "A few very large values pull the mean toward the tail, while the median stays with the bulk of the data."
 },
 {
  "id": "z-score",
  "stage": "descriptive",
  "difficulty": "easy",
  "q": "Daily signups average 70 with standard deviation 8. Today there were 82. What is today's z-score?",
  "choices": [
   "1.5",
   "12",
   "0.67",
   "1.2"
  ],
  "learn": "z = (x − μ)/σ = (82 − 70)/8 = 1.5, so the score is 1.5 standard deviations above the mean."
 },
 {
  "id": "tukey-fence",
  "stage": "descriptive",
  "difficulty": "medium",
  "q": "Order values have Q1 = $20 and Q3 = $50. Using the 1.5·IQR rule, above what value is an order flagged as an outlier?",
  "choices": [
   "$95",
   "$75",
   "$80",
   "$125"
  ],
  "learn": "IQR = 50 − 20 = 30, so the upper fence is Q3 + 1.5·30 = 50 + 45 = 95. Values above it are flagged."
 },
 {
  "id": "scale-shift-sd",
  "stage": "descriptive",
  "difficulty": "medium",
  "q": "Order values have a standard deviation of $4. Every order is converted at 3 units of local currency per dollar, then a flat fee of 10 is added. What is the new standard deviation?",
  "choices": [
   "12",
   "22",
   "36",
   "4"
  ],
  "learn": "Adding a constant shifts the data without changing spread; multiplying by c scales the SD by |c|. So 3·4 = 12 (the variance becomes 9·16 = 144)."
 },
 {
  "id": "numpy-ddof",
  "stage": "descriptive",
  "difficulty": "medium",
  "q": "What does this print?",
  "code": "import numpy as np\nx = np.array([1, 3, 5, 7, 9])\nprint(np.var(x), np.var(x, ddof=1))",
  "choices": [
   "8.0 10.0",
   "10.0 8.0",
   "8.0 8.0",
   "10.0 10.0"
  ],
  "learn": "NumPy's np.var defaults to ddof=0 (divide by n = 5 → 40/5 = 8); ddof=1 divides by n − 1 = 4 → 10. pandas' .var() defaults to ddof=1."
 },
 {
  "id": "normal-tail",
  "stage": "descriptive",
  "difficulty": "medium",
  "q": "Delivery times are roughly normal with mean 170 minutes and SD 10 minutes. About what share of deliveries take longer than 190 minutes?",
  "choices": [
   "About 2.3%",
   "About 5%",
   "About 16%",
   "About 0.3%"
  ],
  "learn": "190 is z = 2. About 95% lie within ±2σ, leaving about 5% across both tails, so 2.5% by the rule of thumb; exactly P(Z > 2) ≈ 2.3%."
 },
 {
  "id": "log-transform",
  "stage": "descriptive",
  "difficulty": "medium",
  "q": "Order values are strongly right-skewed. Which transformation most often makes them closer to symmetric?",
  "choices": [
   "Taking the logarithm",
   "Standardising to z-scores",
   "Min–max scaling to [0, 1]",
   "Squaring each value"
  ],
  "learn": "A log compresses large values and so reduces right skew. Z-scoring and min–max scaling are linear, so they change location and scale but not shape; squaring makes skew worse."
 },
 {
  "id": "pooled-variance",
  "stage": "descriptive",
  "difficulty": "hard",
  "q": "Free users (10 of them) have mean session length 4 with variance 1; paid users (10) have mean 8 with variance 1. What is the population variance of session length across all 20 users?",
  "choices": [
   "5",
   "1",
   "2",
   "4"
  ],
  "learn": "Law of total variance: average within-group variance (1) plus variance of the group means around the overall mean 6 ((2² + 2²)/2 = 4), giving 5."
 },
 {
  "id": "percentile-merge",
  "stage": "descriptive",
  "difficulty": "hard",
  "q": "Two API servers each report their own p99 latency for the day: 120 ms and 300 ms. What is the p99 latency across all requests?",
  "choices": [
   "It can't be found from these two numbers alone",
   "210 ms, the simple average of the two p99 values",
   "300 ms, the larger of the two p99 values",
   "120 ms, the smaller of the two p99 values"
  ],
  "learn": "Percentiles don't average or combine: the fleet p99 depends on each server's traffic share and full distribution. Merge raw data or use a mergeable sketch (t-digest, HDR histogram)."
 },
 {
  "id": "se-of-mean",
  "stage": "sampling",
  "difficulty": "easy",
  "q": "Order values have σ = $20. What is the standard error of the mean order value in a random sample of 100 orders?",
  "choices": [
   "2",
   "0.2",
   "20",
   "0.4"
  ],
  "learn": "SE = σ/√n = 20/√100 = 2. It measures how much the sample mean varies from sample to sample."
 },
 {
  "id": "survivorship",
  "stage": "sampling",
  "difficulty": "easy",
  "q": "To learn what makes startups succeed, an analyst studies only companies that went public. What is the main flaw?",
  "choices": [
   "Survivorship bias",
   "Regression to the mean",
   "Simpson's paradox",
   "Measurement error"
  ],
  "learn": "Failed startups that shared the same traits are invisible, so traits common to everyone can look like causes of success."
 },
 {
  "id": "clt-statement",
  "stage": "sampling",
  "difficulty": "medium",
  "q": "For i.i.d. data with finite variance and large n, what does the central limit theorem say?",
  "choices": [
   "The sample mean is approximately normally distributed",
   "The raw data themselves become approximately normal",
   "The sample variance converges to exactly zero",
   "The sample mean equals the population mean exactly"
  ],
  "learn": "The CLT is about the sampling distribution of the mean (≈ N(μ, σ²/n)); the raw data keep whatever shape they had."
 },
 {
  "id": "se-proportion",
  "stage": "sampling",
  "difficulty": "medium",
  "q": "In a sample of 400 users, the true conversion rate is 0.5. What is the standard error of the sample proportion?",
  "choices": [
   "0.025",
   "0.05",
   "0.000625",
   "0.0354"
  ],
  "learn": "SE = √(p(1 − p)/n) = √(0.25/400) = 0.5/20 = 0.025."
 },
 {
  "id": "stratified-audit",
  "stage": "sampling",
  "difficulty": "medium",
  "q": "You have budget to hand-label 2,000 predictions to estimate a fraud model's precision and recall. Fraud is 0.5% of traffic. What sampling plan works best?",
  "choices": [
   "Stratify by model score, oversample rare strata, then reweight",
   "Take a simple random sample of 2,000 predictions from all traffic",
   "Label only the 2,000 highest-scoring predictions from the model",
   "Label the first 2,000 predictions of the day, in arrival order"
  ],
  "learn": "A simple random sample would contain about 10 fraud cases. Stratifying puts labels where they are informative, and weighting by inverse sampling rates keeps the estimates unbiased."
 },
 {
  "id": "nonresponse",
  "stage": "sampling",
  "difficulty": "medium",
  "q": "A satisfaction survey is emailed to 50,000 users and 8% reply. What is the main threat to the estimate of average satisfaction?",
  "choices": [
   "Non-response bias, since repliers may differ from non-repliers",
   "Too small a sample for the central limit theorem to apply",
   "Random sampling error, which emailing more users would fix",
   "Survivorship bias, since only current users received the email"
  ],
  "learn": "4,000 replies is plenty for precision; the problem is that self-selected repliers (often very happy or very angry) differ systematically. More emails don't remove that bias."
 },
 {
  "id": "clt-skew-n",
  "stage": "sampling",
  "difficulty": "medium",
  "q": "For which population does the sample mean need the largest n before its distribution looks normal?",
  "choices": [
   "A heavily right-skewed one, such as purchase amounts",
   "A uniform distribution on an interval",
   "A normal distribution with a large variance",
   "A symmetric distribution with two equal, well-separated peaks"
  ],
  "learn": "Convergence is fastest for symmetric populations and slowest for skewed or heavy-tailed ones; a normal population gives an exactly normal mean for any n."
 },
 {
  "id": "whale-revenue",
  "stage": "sampling",
  "difficulty": "hard",
  "q": "In an A/B test on revenue per user, a handful of 'whale' customers spend 1,000× the median. What is the main practical problem?",
  "choices": [
   "The variance is huge, so the mean is noisy and the test has little power",
   "The CLT stops applying, so no test on mean revenue can ever be trusted",
   "The whales bias the treatment effect upward in both groups equally",
   "The median and mean become equal, so either can be tested instead"
  ],
  "learn": "Heavy tails inflate σ², and with it the SE and the n needed. Common fixes are winsorising/capping, CUPED, or a log or trimmed metric (agreed before the test)."
 },
 {
  "id": "se-difference",
  "stage": "sampling",
  "difficulty": "hard",
  "q": "In an A/B test, the control and treatment mean revenues have standard errors 3 and 4. What is the standard error of the difference between them?",
  "choices": [
   "5",
   "7",
   "1",
   "3.5"
  ],
  "learn": "Variances of independent quantities add: √(3² + 4²) = √25 = 5. Standard errors themselves do not add."
 },
 {
  "id": "regression-mean",
  "stage": "sampling",
  "difficulty": "hard",
  "q": "The 50 worst-selling stores last quarter got a coaching programme, and their sales rose next quarter. With no control group, what could explain the rise even if coaching did nothing?",
  "choices": [
   "Regression to the mean",
   "Survivorship bias",
   "A novelty effect from coaching",
   "Simpson's paradox"
  ],
  "learn": "Stores picked for an extreme low score were partly unlucky; on remeasurement their noise averages out and they drift back up. A randomised control group separates this from a real effect."
 },
 {
  "id": "unbiased-def",
  "stage": "estimation",
  "difficulty": "easy",
  "q": "What does it mean for an estimator to be unbiased?",
  "choices": [
   "Its expected value equals the true parameter",
   "Its variance is the smallest possible",
   "It hits the true parameter exactly in every sample",
   "It approaches the parameter as n grows"
  ],
  "learn": "Unbiased: E[θ̂] = θ on average over samples. Approaching θ as n → ∞ is consistency, a different property."
 },
 {
  "id": "n-minus-one",
  "stage": "estimation",
  "difficulty": "easy",
  "q": "Why does the sample variance divide by n − 1 instead of n?",
  "choices": [
   "Deviations are taken from the sample mean, so dividing by n underestimates σ²",
   "Deviations are taken from the sample mean, so dividing by n overestimates σ²",
   "It makes the sample standard deviation s an exactly unbiased estimate of σ",
   "It is needed only when the data are not normally distributed"
  ],
  "learn": "The sample mean sits closer to the data than μ does, shrinking the squared deviations; Bessel's correction (n − 1) makes s² unbiased for σ²."
 },
 {
  "id": "mle-coin",
  "stage": "estimation",
  "difficulty": "easy",
  "q": "An ad gets 7 clicks in 10 impressions. Modelling clicks as independent Bernoulli trials, what is the maximum likelihood estimate of its click-through rate?",
  "choices": [
   "0.7",
   "0.5",
   "0.667",
   "0.75"
  ],
  "learn": "For a binomial, the likelihood p⁷(1 − p)³ peaks at the sample proportion 7/10."
 },
 {
  "id": "mse-numeric",
  "stage": "estimation",
  "difficulty": "medium",
  "q": "An estimator has bias 2 and variance 5. What is its mean squared error?",
  "choices": [
   "9",
   "7",
   "29",
   "3"
  ],
  "learn": "MSE = bias² + variance = 2² + 5 = 9."
 },
 {
  "id": "consistent-def",
  "stage": "estimation",
  "difficulty": "medium",
  "q": "What does it mean for an estimator to be consistent?",
  "choices": [
   "It converges in probability to the true value as n → ∞",
   "Its expected value equals the true value for every sample size n",
   "It gives the same estimate in repeated samples",
   "It has the smallest variance among unbiased estimators"
  ],
  "learn": "Consistency is a large-sample property. An estimator can be biased yet consistent (the MLE of σ²), or unbiased yet inconsistent (using only the first observation)."
 },
 {
  "id": "poisson-overdispersion",
  "stage": "estimation",
  "difficulty": "medium",
  "q": "Daily support tickets are modelled as Poisson. Over a year, the sample mean is 12 and the sample variance is 30. What does this suggest?",
  "choices": [
   "Overdispersion: a negative binomial fits better than a Poisson",
   "A good Poisson fit, with the rate estimated as λ = 30 per day",
   "Underdispersion: the counts are more regular than a Poisson",
   "A good Poisson fit, with the rate estimated as λ = 12 per day"
  ],
  "learn": "A Poisson has variance equal to its mean (method of moments gives λ = 12 from either). Variance 2.5× the mean points to extra variation, e.g. weekday effects; a negative binomial adds a dispersion parameter."
 },
 {
  "id": "separation",
  "stage": "estimation",
  "difficulty": "medium",
  "q": "In a logistic regression, one binary feature perfectly predicts the label in the training data. What happens to its maximum likelihood coefficient?",
  "choices": [
   "It diverges toward ±∞, so the MLE doesn't exist",
   "It is exactly 1, the maximum possible log-odds",
   "It shrinks to 0, since the feature has no variance left",
   "It converges normally, but its p-value is 0"
  ],
  "learn": "Under perfect separation the likelihood keeps rising as the coefficient grows, so fitting never converges and SEs blow up. Regularisation (L2) or Firth's penalised likelihood gives finite estimates."
 },
 {
  "id": "mle-exponential",
  "stage": "estimation",
  "difficulty": "medium",
  "q": "Gaps between a user's purchases are 2, 3, 5 and 6 days, modelled as Exponential with rate λ. What is the maximum likelihood estimate of λ?",
  "choices": [
   "0.25 per day",
   "4 per day",
   "0.5 per day",
   "0.2 per day"
  ],
  "learn": "The exponential MLE is λ̂ = 1/x̄. Here x̄ = 16/4 = 4 days, so λ̂ = 0.25 purchases per day."
 },
 {
  "id": "shrinkage-mse",
  "stage": "estimation",
  "difficulty": "hard",
  "q": "An unbiased estimate X̄ of a true lift μ = 10 has Var(X̄) = 4. You report the shrunk estimate 0.8·X̄ instead. What is its MSE?",
  "choices": [
   "6.56",
   "4",
   "3.2",
   "2.56"
  ],
  "learn": "Bias = 0.8·10 − 10 = −2, so bias² = 4; variance = 0.8²·4 = 2.56; MSE = 6.56 > 4. Shrinkage (as in ridge) trades bias for variance and pays off only when the truth is near the shrinkage target."
 },
 {
  "id": "best-of-many",
  "stage": "estimation",
  "difficulty": "hard",
  "q": "You try 200 hyperparameter settings and report the best validation AUC, 0.91, as the model's expected AUC on new data. How good is that estimate?",
  "choices": [
   "Optimistically biased, since you picked the maximum of noisy scores",
   "Unbiased, since each validation score is unbiased on its own",
   "Pessimistically biased, since validation sets are small and very noisy",
   "Unbiased as long as the validation set has over 1,000 rows"
  ],
  "learn": "The maximum of many noisy estimates overstates the truth (winner's curse). Report performance on an untouched test set, or use nested cross-validation."
 },
 {
  "id": "ci-confidence-width",
  "stage": "intervals",
  "difficulty": "easy",
  "q": "With the same data, how does a 99% confidence interval compare with a 95% one?",
  "choices": [
   "It is wider",
   "It is narrower",
   "It is the same width",
   "It shifts but keeps its width"
  ],
  "learn": "More confidence needs a larger critical value (≈2.58 vs 1.96), so the interval widens."
 },
 {
  "id": "ci-contains-zero",
  "stage": "intervals",
  "difficulty": "easy",
  "q": "The 95% confidence interval for a difference in means is [−1.2, 3.5]. What does a two-sided test at α = 0.05 conclude?",
  "choices": [
   "Fail to reject H0, since 0 is inside the interval",
   "Reject H0, since most of the interval is above 0",
   "Reject H0, since the point estimate is positive",
   "Nothing, since a CI says nothing about a test"
  ],
  "learn": "A 95% CI contains exactly the null values a two-sided 5% test would not reject. Zero is inside, so no significant difference."
 },
 {
  "id": "ci-mean-calc",
  "stage": "intervals",
  "difficulty": "medium",
  "q": "A sample of 100 orders has mean value $50 and standard deviation $10. Which is closest to the 95% confidence interval for the mean order value?",
  "choices": [
   "About $48 to $52",
   "About $30 to $70",
   "About $49.8 to $50.2",
   "About $40 to $60"
  ],
  "learn": "SE = 10/√100 = 1, so 50 ± 1.96·1 ≈ [48.0, 52.0]. ±1.96·s (30 to 70) would describe individual values, not the mean."
 },
 {
  "id": "ci-prop-calc",
  "stage": "intervals",
  "difficulty": "medium",
  "q": "60 of 200 users convert. Which is closest to the 95% Wald confidence interval for the conversion rate?",
  "choices": [
   "About 0.24 to 0.36",
   "About 0.29 to 0.31",
   "About 0.20 to 0.40",
   "About 0.27 to 0.33"
  ],
  "learn": "p̂ = 0.3, SE = √(0.3·0.7/200) ≈ 0.032, so 0.3 ± 1.96·0.032 ≈ 0.3 ± 0.064. (0.27 to 0.33 is only ±1 SE.)"
 },
 {
  "id": "prediction-vs-ci",
  "stage": "intervals",
  "difficulty": "medium",
  "q": "In a regression, how does a 95% prediction interval for one new observation at x₀ compare with the 95% confidence interval for the mean response at x₀?",
  "choices": [
   "The prediction interval is wider, since it adds one new point's own noise",
   "The confidence interval is wider, since it covers the whole regression line",
   "They have the same width but are centred at different predicted values",
   "The prediction interval shrinks to zero width as the sample size grows"
  ],
  "learn": "The CI only reflects uncertainty in the fitted line, which shrinks with n. The PI adds the residual variance σ², so it never shrinks below about ±1.96σ."
 },
 {
  "id": "t-vs-z-small",
  "stage": "intervals",
  "difficulty": "medium",
  "q": "You have only 8 weekly measurements of a metric and σ is unknown. You build a 95% interval with 1.96 instead of the t critical value (≈2.36). What happens?",
  "choices": [
   "It is too narrow, so its true coverage falls below 95%",
   "It is too wide, so its true coverage rises above the nominal 95%",
   "Nothing, because t and z agree once n is above 5",
   "It is too narrow, yet its true coverage stays at 95%"
  ],
  "learn": "The t distribution has heavier tails to account for estimating σ. Using z understates the uncertainty and under-covers, badly so for small n."
 },
 {
  "id": "ci-overlap",
  "stage": "intervals",
  "difficulty": "medium",
  "q": "In an A/B test, the 95% confidence intervals for the two arms' conversion rates overlap slightly. What can you conclude about the difference at α = 0.05?",
  "choices": [
   "It may still be significant; overlap isn't a valid test",
   "It cannot be significant, since the intervals overlap",
   "It is significant at exactly α = 0.05, no more or less",
   "The two group means must be equal to each other"
  ],
  "learn": "The SE of a difference is √(SE₁² + SE₂²), smaller than SE₁ + SE₂. Intervals can overlap by a fair amount while the difference is still significant."
 },
 {
  "id": "margin-sample-size",
  "stage": "intervals",
  "difficulty": "hard",
  "q": "You want a 95% margin of error of ±3 percentage points for a proportion, assuming the worst case p = 0.5. Roughly how large must the sample be?",
  "choices": [
   "About 1,070",
   "About 330",
   "About 540",
   "About 2,130"
  ],
  "learn": "n = z²·p(1 − p)/E² = 1.96²·0.25/0.03² ≈ 1,067."
 },
 {
  "id": "rule-of-three",
  "stage": "intervals",
  "difficulty": "hard",
  "q": "A new feature has 0 errors in 300 independent uses. Which is a sensible 95% confidence interval for its error rate?",
  "choices": [
   "About 0% to 1%",
   "Exactly 0% to 0%",
   "About 0% to 0.3%",
   "About 0% to 3%"
  ],
  "learn": "The Wald interval collapses to [0, 0] when p̂ = 0. The rule of three gives an upper bound ≈ 3/n = 3/300 = 1% (exact: 1 − 0.05^(1/300) ≈ 0.99%)."
 },
 {
  "id": "ci-diff-means",
  "stage": "intervals",
  "difficulty": "hard",
  "q": "An A/B test has 100 users per arm, SD 10 in each, and mean spend 52 (treatment) vs 50 (control). Which is closest to the 95% CI for the lift?",
  "choices": [
   "About −0.8 to 4.8",
   "About −1.9 to 5.9",
   "About 0.6 to 3.4",
   "About 0.0 to 4.0"
  ],
  "learn": "Each SE is 10/√100 = 1, so the SE of the difference is √(1 + 1) ≈ 1.41, and 2 ± 1.96·1.41 ≈ 2 ± 2.77. Adding the SEs (2) gives the too-wide −1.9 to 5.9."
 },
 {
  "id": "alpha-meaning",
  "stage": "testing",
  "difficulty": "easy",
  "q": "What does choosing α = 0.05 mean?",
  "choices": [
   "When H0 is true, it is rejected 5% of the time",
   "There is a 5% chance that H0 is true",
   "The test has 95% power against any effect, however small",
   "The Type II error rate is fixed at 5%"
  ],
  "learn": "α is the Type I error rate, P(reject H0 | H0 true), fixed before seeing data."
 },
 {
  "id": "null-statement",
  "stage": "testing",
  "difficulty": "easy",
  "q": "You test whether a new checkout flow changes conversion. Which is the null hypothesis?",
  "choices": [
   "True conversion is the same under both flows",
   "True conversion is higher with the new flow",
   "The two sample conversion rates are equal",
   "The p-value will come out above 0.05"
  ],
  "learn": "Hypotheses are about population parameters, not sample statistics; H0 is the no-effect statement the data must argue against."
 },
 {
  "id": "power-meaning",
  "stage": "testing",
  "difficulty": "easy",
  "q": "What is the statistical power of a test?",
  "choices": [
   "P(reject H0) when a specific alternative is true",
   "P(reject H0) when the null hypothesis is true",
   "P(H0 is false) given the data that were seen",
   "One minus the p-value of the result that was actually observed"
  ],
  "learn": "Power = 1 − β: the chance of detecting an effect of a given size. It depends on effect size, n, variance and α."
 },
 {
  "id": "one-sided-p",
  "stage": "testing",
  "difficulty": "medium",
  "q": "A pre-registered one-sided A/B test predicts that conversion rises. It does rise, and the two-sided p-value is 0.08. What is the one-sided p-value?",
  "choices": [
   "0.04",
   "0.16",
   "0.08",
   "0.92"
  ],
  "learn": "For a symmetric test statistic, the one-sided p-value in the predicted direction is half the two-sided one. Had the effect gone the other way it would be 0.96."
 },
 {
  "id": "big-n-tiny-effect",
  "stage": "testing",
  "difficulty": "medium",
  "q": "An A/B test with 4 million users finds a 0.01% lift in revenue with p < 0.001. What is the right reading?",
  "choices": [
   "The lift is real but may be too small to be worth shipping",
   "The lift must be large, given how tiny the p-value is",
   "The test is invalid, since n is too large for a t-test",
   "There is a 99.9% probability that the treatment really helps revenue"
  ],
  "learn": "With huge n, very small effects become significant. Significance says the effect is probably non-zero; effect size and its CI say whether it matters."
 },
 {
  "id": "alpha-tradeoff",
  "stage": "testing",
  "difficulty": "medium",
  "q": "With the sample size fixed, you lower α from 0.05 to 0.01. What happens?",
  "choices": [
   "Fewer false positives, but more false negatives",
   "Fewer false positives and fewer false negatives",
   "More false positives, but fewer false negatives",
   "Same error rates, just a stricter cut-off value"
  ],
  "learn": "A stricter threshold rejects less often under both H0 and H1, so Type I errors fall and Type II errors rise (power drops)."
 },
 {
  "id": "aa-pvalues",
  "stage": "testing",
  "difficulty": "medium",
  "q": "Your team runs 1,000 A/A tests (both arms identical) through the experiment platform. If the platform is correct, what should the histogram of p-values look like?",
  "choices": [
   "Roughly flat between 0 and 1",
   "Piled up near 1",
   "Bell-shaped, centred around 0.5",
   "Piled up near 0"
  ],
  "learn": "Under H0 a valid p-value is uniform, so about 5% fall below 0.05. A spike near 0 points to a broken variance estimate (e.g. wrong randomisation unit); a spike near 1 to an overly conservative one."
 },
 {
  "id": "nonsignificant",
  "stage": "testing",
  "difficulty": "medium",
  "q": "A well-run test returns p = 0.30. What is the correct conclusion?",
  "choices": [
   "The data aren't strong evidence against H0, which is not proof of H0",
   "There is a 30% probability that the null hypothesis is actually true",
   "The study has shown that there is no effect at all",
   "There is a 70% probability that the effect is real"
  ],
  "learn": "Absence of evidence is not evidence of absence: an underpowered test often misses real effects. Report the CI to show which effect sizes remain plausible."
 },
 {
  "id": "power-calc",
  "stage": "testing",
  "difficulty": "hard",
  "q": "An A/B test uses a one-sided z-test at α = 0.05 (critical value 1.645). At the true lift, the test statistic is centred at 2.5. Roughly what is the power?",
  "choices": [
   "About 80%",
   "About 50%",
   "About 95%",
   "About 99%"
  ],
  "learn": "Power = P(Z > 1.645 − 2.5) = P(Z > −0.855) = Φ(0.855) ≈ 0.80."
 },
 {
  "id": "false-positive-risk",
  "stage": "testing",
  "difficulty": "hard",
  "q": "Only 10% of tested product ideas truly work. Tests use α = 0.05 with 80% power. Among significant results, what share are false positives?",
  "choices": [
   "About 36%",
   "About 5%",
   "About 20%",
   "About 64%"
  ],
  "learn": "Per 1,000 ideas: 900·0.05 = 45 false positives and 100·0.8 = 80 true positives, so 45/125 = 36%. α is not the share of 'wins' that are wrong."
 },
 {
  "id": "paired-t",
  "stage": "tests",
  "difficulty": "easy",
  "q": "The same 30 users complete a task before and after a redesign, and you compare their completion times. Which test fits?",
  "choices": [
   "Paired t-test",
   "Welch's two-sample t-test",
   "Chi-squared test",
   "One-way ANOVA"
  ],
  "learn": "Each user gives two linked measurements, so test the mean of the within-user differences."
 },
 {
  "id": "chi2-independence",
  "stage": "tests",
  "difficulty": "easy",
  "q": "Is device type (mobile, desktop, tablet) associated with the plan chosen (free, pro)? Which test fits?",
  "choices": [
   "Chi-squared test of independence",
   "Paired t-test on the plan counts",
   "Shapiro–Wilk test on device type",
   "Pearson correlation test on the counts"
  ],
  "learn": "Two categorical variables in a contingency table → compare observed counts with those expected under independence."
 },
 {
  "id": "welch",
  "stage": "tests",
  "difficulty": "medium",
  "q": "Two independent groups have very different variances and unequal sizes. Which test compares their means most safely?",
  "choices": [
   "Welch's t-test",
   "Student's pooled t-test",
   "Paired t-test",
   "One-sample t-test"
  ],
  "learn": "Welch's t-test does not assume equal variances and adjusts the degrees of freedom; the pooled test can be badly off when the smaller group has the larger variance."
 },
 {
  "id": "anova-why",
  "stage": "tests",
  "difficulty": "medium",
  "q": "You compare the means of 4 groups. Why run one ANOVA rather than all 6 pairwise t-tests at α = 0.05?",
  "choices": [
   "One overall test keeps the Type I error at α",
   "ANOVA shows exactly which pairs of groups differ",
   "Pairwise t-tests cannot handle unequal group sizes",
   "ANOVA needs no assumptions about the residuals"
  ],
  "learn": "Six tests at 0.05 inflate the chance of a false positive. ANOVA tests 'all means equal' once; a significant F is then followed up with corrected post-hoc tests (e.g. Tukey)."
 },
 {
  "id": "mann-whitney",
  "stage": "tests",
  "difficulty": "medium",
  "q": "Two small independent groups have heavily skewed values with outliers. Which test compares them without assuming normality?",
  "choices": [
   "Mann–Whitney U test",
   "Wilcoxon signed-rank test",
   "Paired t-test",
   "Shapiro–Wilk test"
  ],
  "learn": "Mann–Whitney (Wilcoxon rank-sum) works on ranks of two independent samples. The signed-rank test is its paired counterpart."
 },
 {
  "id": "fisher-exact",
  "stage": "tests",
  "difficulty": "medium",
  "q": "A 2×2 table of treatment vs outcome has several expected counts below 5. Which test is most appropriate?",
  "choices": [
   "Fisher's exact test",
   "Pearson's chi-squared test",
   "Two-sample t-test",
   "Kolmogorov–Smirnov test"
  ],
  "learn": "The chi-squared approximation is unreliable with small expected counts; Fisher's test computes the exact hypergeometric p-value."
 },
 {
  "id": "shapiro-large-n",
  "stage": "tests",
  "difficulty": "medium",
  "q": "Shapiro–Wilk on 50,000 residuals gives p < 0.001. What is the most sensible next step?",
  "choices": [
   "Judge how large the departure is with a Q-Q plot",
   "Drop the t-test, since the data must be far from normal",
   "Treat the result as proof that the data are skewed",
   "Conclude that the sample was not drawn at random"
  ],
  "learn": "With huge n, normality tests flag trivial departures. The CLT also makes mean-based tests robust at that size, so look at the size and type of the deviation."
 },
 {
  "id": "revenue-mann-whitney",
  "stage": "tests",
  "difficulty": "hard",
  "q": "You run an A/B test on mean revenue per user with 200,000 users per arm and very skewed data. Why might a Mann–Whitney U test be the wrong choice?",
  "choices": [
   "It tests whether ranks differ, not whether mean revenue differs",
   "It needs normal data, so skewed revenue breaks its assumptions",
   "It can only be used when each group has fewer than 50 users",
   "It is a paired test, so it needs the same users in both arms"
  ],
  "learn": "Mann–Whitney can be significant while mean revenue is unchanged (or vice versa), e.g. if treatment shifts many small spenders but no whales. With large n, Welch's t-test on the mean is valid by the CLT."
 },
 {
  "id": "paired-vs-unpaired",
  "stage": "tests",
  "difficulty": "hard",
  "q": "The same before/after data give p = 0.40 with a two-sample t-test but p = 0.002 with a paired t-test. Why?",
  "choices": [
   "Pairing removes between-user variation, shrinking the SE",
   "The paired test counts each user twice, doubling n",
   "The paired test assumes a larger effect size from the start",
   "The two-sample test is one-sided, so it loses half its power"
  ],
  "learn": "When users differ a lot but each changes consistently, the variance of within-user differences is far smaller than the pooled variance. Ignoring pairing also violates independence."
 },
 {
  "id": "mcnemar",
  "stage": "tests",
  "difficulty": "hard",
  "q": "Two classifiers are scored on the same 5,000 test examples: 91.0% vs 92.2% accuracy. Which test fits for whether their error rates differ?",
  "choices": [
   "McNemar's test on the examples where the two models disagree",
   "A two-proportion z-test treating the models as independent groups",
   "A chi-squared test on the 2×2 table of model by correct/incorrect",
   "Welch's t-test comparing the two models' mean predicted probability"
  ],
  "learn": "The predictions are paired by example, so only discordant pairs (one right, one wrong) carry information. Unpaired tests ignore that pairing and are usually far too conservative."
 },
 {
  "id": "randomization-unit",
  "stage": "experiments",
  "difficulty": "easy",
  "q": "You test a new feed ranking, and users often switch between phone and laptop. What should you randomise on?",
  "choices": [
   "User account",
   "Page view",
   "Session",
   "Device"
  ],
  "learn": "Randomise on the unit that experiences the treatment consistently; finer units let one person see both variants and contaminate the comparison."
 },
 {
  "id": "guardrail",
  "stage": "experiments",
  "difficulty": "easy",
  "q": "What is a guardrail metric in an A/B test?",
  "choices": [
   "A metric that must not get worse, such as latency or crash rate",
   "The primary metric that the whole test is designed to improve",
   "A metric used to stop the test once it turns significant",
   "The metric whose variance sets the required sample size"
  ],
  "learn": "Guardrails catch harmful side effects: a change can lift the primary metric while hurting page speed, errors or unsubscribes."
 },
 {
  "id": "novelty",
  "stage": "experiments",
  "difficulty": "easy",
  "q": "A redesign shows a big engagement lift in week one that fades steadily over the next three weeks. What is the most likely cause?",
  "choices": [
   "A novelty effect",
   "Sample ratio mismatch",
   "Simpson's paradox",
   "Network effects"
  ],
  "learn": "Users explore anything new at first. Run long enough to see the steady state, or compare new and returning users."
 },
 {
  "id": "srm",
  "stage": "experiments",
  "difficulty": "medium",
  "q": "A 50/50 test ends with 50,000 users in control and 48,500 in treatment. What does this most likely indicate?",
  "choices": [
   "A sample ratio mismatch; check assignment and logging first",
   "Normal noise at this scale; analyse the results as planned",
   "Proof that the treatment makes users more likely to leave",
   "An underpowered test that just needs to run for another week or two"
  ],
  "learn": "A chi-squared test of the split gives χ² ≈ 22.8, p ≈ 2·10⁻⁶. Such an imbalance signals a bug (redirects, bot filtering, crashes) that can bias every metric."
 },
 {
  "id": "mde-sample-size",
  "stage": "experiments",
  "difficulty": "medium",
  "q": "Holding α and power fixed, roughly how much larger must an A/B test be to detect an effect half as large?",
  "choices": [
   "About 4×",
   "About 2×",
   "About √2×",
   "About 8×"
  ],
  "learn": "Required n ∝ σ²/δ², so halving the minimum detectable effect δ quadruples n."
 },
 {
  "id": "network-effects",
  "stage": "experiments",
  "difficulty": "medium",
  "q": "In a ride-sharing marketplace, treatment riders get a discount and book more, which leaves fewer drivers for control riders. What does this do?",
  "choices": [
   "It biases the estimate; randomise by region or time slice instead",
   "It only adds random noise, which a bigger sample will average away",
   "It inflates false positives but keeps the estimate unbiased",
   "Nothing, as long as the split is a balanced 50/50 by user"
  ],
  "learn": "Interference between units breaks SUTVA: control is affected by treatment, so the difference overstates the true effect. Cluster or switchback designs contain spillover."
 },
 {
  "id": "cuped",
  "stage": "experiments",
  "difficulty": "medium",
  "q": "What does CUPED do in an A/B test?",
  "choices": [
   "Uses a pre-experiment covariate to cut variance and raise power",
   "Removes the bias caused by assignment that was not fully random",
   "Corrects the p-values for checking results every day",
   "Reweights the groups when their sizes are unequal"
  ],
  "learn": "CUPED adjusts each user's metric by θ·(pre-period value − its mean). Randomisation keeps it unbiased, and the variance drops by a factor of 1 − ρ²."
 },
 {
  "id": "ratio-metric",
  "stage": "experiments",
  "difficulty": "medium",
  "q": "You randomise by user but compute click-through rate as total clicks / total page views, treating each page view as independent. What happens to the standard error?",
  "choices": [
   "It is understated, since one user's page views are correlated",
   "It is overstated, since page views far outnumber the randomised users",
   "It is correct, since the page view is the analysis unit",
   "It is understated, but only when the split is unequal"
  ],
  "learn": "When the analysis unit is finer than the randomisation unit, use the delta method or a user-level bootstrap, or false positives will be inflated."
 },
 {
  "id": "sample-size-calc",
  "stage": "experiments",
  "difficulty": "hard",
  "q": "Baseline conversion is 10%. You want 80% power to detect a lift to 11% with a two-sided α = 0.05. Roughly how many users per group do you need?",
  "choices": [
   "About 15,000",
   "About 1,500",
   "About 150,000",
   "About 3,700"
  ],
  "learn": "n ≈ (1.96 + 0.84)²·(0.10·0.90 + 0.11·0.89)/0.01² ≈ 7.84·0.188/0.0001 ≈ 14,700. The 16σ²/δ² rule of thumb gives 16·0.09/0.0001 ≈ 14,400."
 },
 {
  "id": "cuped-calc",
  "stage": "experiments",
  "difficulty": "hard",
  "q": "A user's pre-experiment metric has correlation ρ = 0.6 with the in-experiment metric. By about how much can CUPED reduce the variance of the estimate?",
  "choices": [
   "36%",
   "60%",
   "40%",
   "64%"
  ],
  "learn": "With the optimal θ, the variance is multiplied by 1 − ρ² = 1 − 0.36 = 0.64: a 36% reduction, worth the same as about 1/0.64 ≈ 1.56× the sample."
 },
 {
  "id": "slope-meaning",
  "stage": "regression",
  "difficulty": "easy",
  "q": "A fitted model is price = 50,000 + 200·sqft. What does the 200 mean?",
  "choices": [
   "Each extra sq ft adds $200 to the predicted price",
   "A 1% larger home has a 200% higher predicted price",
   "Every home costs at least $200 per square foot",
   "Doubling the size adds $200 to the predicted price"
  ],
  "learn": "In a linear model the slope is the change in the predicted outcome per one-unit change in the predictor (holding any other predictors fixed)."
 },
 {
  "id": "adopters-retain",
  "stage": "regression",
  "difficulty": "easy",
  "q": "Users who adopted a new feature retain at twice the rate of non-adopters. What is the main problem with saying the feature causes retention?",
  "choices": [
   "Engaged users are likelier to both adopt and retain",
   "Retention rates can't be compared across groups of different size",
   "The effect is too large to be statistically real",
   "Adoption should be measured after retention instead"
  ],
  "learn": "Self-selection confounds the comparison: already-engaged users seek out new features. A randomised rollout (or a holdout) isolates the feature's causal effect."
 },
 {
  "id": "adjusted-r2",
  "stage": "regression",
  "difficulty": "medium",
  "q": "You add a pure-noise predictor to an OLS model. What typically happens?",
  "choices": [
   "R² rises slightly while adjusted R² usually falls",
   "R² and adjusted R² both fall by a small amount",
   "R² falls while adjusted R² rises slightly",
   "R² and adjusted R² both rise by the same amount"
  ],
  "learn": "R² can never decrease when a predictor is added. Adjusted R² penalises the extra parameter and rises only if the new term improves fit by more than chance."
 },
 {
  "id": "vif",
  "stage": "regression",
  "difficulty": "medium",
  "q": "A predictor has a variance inflation factor (VIF) of 10. What does that tell you?",
  "choices": [
   "Its coefficient's variance is 10× what it would be without collinearity",
   "It explains 10% of the variance of the outcome variable y on its own",
   "Its coefficient is 10 times larger than its true value",
   "It should be multiplied by 10 to standardise its scale"
  ],
  "learn": "VIF = 1/(1 − R²ⱼ), where R²ⱼ comes from regressing that predictor on the others. VIF 10 means R²ⱼ = 0.9 and an SE about √10 ≈ 3.2× larger."
 },
 {
  "id": "heteroscedasticity",
  "stage": "regression",
  "difficulty": "medium",
  "q": "In an OLS model of order value, residual spread grows with the fitted values. What is the main consequence?",
  "choices": [
   "Coefficients stay unbiased, but usual SEs are wrong",
   "Coefficients become biased toward zero",
   "R² becomes meaningless and can even go negative",
   "Nothing changes as long as n is large"
  ],
  "learn": "Heteroscedasticity breaks the constant-variance assumption behind the usual SEs and p-values. Use robust (HC) standard errors, WLS or a transformation such as log(y)."
 },
 {
  "id": "log-y-coef",
  "stage": "regression",
  "difficulty": "medium",
  "q": "A model fits log(revenue) = a + 0.05·x, where x is the number of emails sent. Roughly what happens to revenue for each extra email?",
  "choices": [
   "y rises by about 5%",
   "y rises by 0.05 units",
   "y rises by about 0.05%",
   "y rises by about 50%"
  ],
  "learn": "A one-unit change multiplies y by e^0.05 ≈ 1.051, about a 5% increase. The approximation 100·β% works for small β."
 },
 {
  "id": "interaction-slope",
  "stage": "regression",
  "difficulty": "medium",
  "q": "A model fits revenue = 2 + 3x + 4d + 5·x·d, where x is ad spend and d = 1 for mobile users, 0 otherwise. What is the slope of revenue on x for mobile users?",
  "choices": [
   "8",
   "3",
   "5",
   "12"
  ],
  "learn": "∂y/∂x = 3 + 5d, which is 3 when d = 0 and 8 when d = 1. The interaction term lets the slope differ by group."
 },
 {
  "id": "omitted-variable",
  "stage": "regression",
  "difficulty": "hard",
  "q": "You regress salary on years of experience but omit education, which raises salary and is positively correlated with experience. What happens to the experience coefficient?",
  "choices": [
   "It is biased upward",
   "It is biased downward",
   "It stays unbiased but noisier",
   "It is shrunk toward zero"
  ],
  "learn": "Omitted-variable bias = β_edu·Cov(exp, edu)/Var(exp), positive here: experience gets credit for some of education's effect."
 },
 {
  "id": "collinear-joint",
  "stage": "regression",
  "difficulty": "hard",
  "q": "Two highly correlated predictors are each significant alone. Together in one model, neither t-test is significant, yet the overall F-test is highly significant. Why?",
  "choices": [
   "Collinearity inflates each SE, though jointly they still predict y",
   "Neither predictor really matters, so the F-test is a false positive",
   "Adding the second predictor creates heteroscedastic residuals",
   "The F-test is invalid whenever predictors are correlated"
  ],
  "learn": "The model cannot apportion credit between near-duplicate predictors, so individual SEs balloon while their joint contribution is clear. Combine them, drop one or regularise."
 },
 {
  "id": "slope-from-r",
  "stage": "regression",
  "difficulty": "hard",
  "q": "Ad spend and revenue have correlation 0.6, with SD(spend) = 2 and SD(revenue) = 10. What is the OLS slope from regressing revenue on spend?",
  "choices": [
   "3",
   "1.2",
   "0.12",
   "6"
  ],
  "learn": "β = r·SD(y)/SD(x) = 0.6·10/2 = 3. Regressing x on y would give 0.6·2/10 = 0.12."
 },
 {
  "id": "bonferroni-threshold",
  "stage": "multiple-testing",
  "difficulty": "easy",
  "q": "You run 10 tests and want the family-wise error rate at 0.05. What per-test threshold does Bonferroni use?",
  "choices": [
   "0.005",
   "0.05",
   "0.5",
   "0.0005"
  ],
  "learn": "Bonferroni divides α by the number of tests: 0.05/10 = 0.005."
 },
 {
  "id": "fdr-def",
  "stage": "multiple-testing",
  "difficulty": "easy",
  "q": "What does the false discovery rate (FDR) control?",
  "choices": [
   "The expected share of false positives among rejections",
   "The chance of making at least one false positive",
   "The share of all true null hypotheses that end up being rejected",
   "The chance that each individual p-value is correct"
  ],
  "learn": "FDR = E[false rejections / all rejections]. 'At least one false positive' is the family-wise error rate (FWER)."
 },
 {
  "id": "p-hacking",
  "stage": "multiple-testing",
  "difficulty": "easy",
  "q": "An analyst tries many subgroups and metric definitions and reports only the one with p < 0.05. What is this called?",
  "choices": [
   "P-hacking",
   "Pre-registration",
   "Bonferroni correction",
   "Bootstrapping"
  ],
  "learn": "Selective reporting makes p < 0.05 almost guaranteed by chance. Pre-registering the analysis plan or correcting for every comparison guards against it."
 },
 {
  "id": "fdr-vs-fwer-choice",
  "stage": "multiple-testing",
  "difficulty": "medium",
  "q": "You screen 20,000 genes to pick candidates for follow-up lab work, accepting a few false leads. Which correction fits best?",
  "choices": [
   "Benjamini–Hochberg, controlling the share of false leads",
   "Bonferroni, keeping the chance of any false lead at 5%",
   "None, since each gene is its own separate question",
   "Raising α to 0.10 for each test to keep enough power"
  ],
  "learn": "For exploratory screening, FDR control keeps far more power than FWER control while bounding the share of false hits; Bonferroni at 0.05/20,000 would miss most real signals."
 },
 {
  "id": "holm-vs-bonferroni",
  "stage": "multiple-testing",
  "difficulty": "medium",
  "q": "How does the Holm step-down procedure compare with plain Bonferroni?",
  "choices": [
   "It controls the same FWER and is never less powerful",
   "It controls the FDR instead of the family-wise error",
   "It is more conservative, so it rejects fewer hypotheses",
   "It is valid only when all tests are independent"
  ],
  "learn": "Holm compares the k-th smallest p-value to α/(m − k + 1), so after the first threshold the cut-offs loosen. It needs no independence assumption, like Bonferroni."
 },
 {
  "id": "holm-calc",
  "stage": "multiple-testing",
  "difficulty": "medium",
  "q": "Three tests give p = 0.004, 0.02 and 0.03. How many does Holm's method reject at FWER α = 0.05?",
  "choices": [
   "3",
   "1",
   "2",
   "0"
  ],
  "learn": "Holm: 0.004 ≤ 0.05/3 ≈ 0.0167, 0.02 ≤ 0.05/2 = 0.025, 0.03 ≤ 0.05/1, so all three. Bonferroni (0.0167 for all) rejects only one."
 },
 {
  "id": "forking-paths",
  "stage": "multiple-testing",
  "difficulty": "medium",
  "q": "What is the 'garden of forking paths' problem?",
  "choices": [
   "Data-dependent analysis choices make one test act like many",
   "Reporting every test that was run, including failures",
   "Splitting the data into train and test sets too often",
   "Testing several metrics that are almost perfectly correlated with each other"
  ],
  "learn": "Even with a single reported test, choices about exclusions, subgroups or transformations made after seeing the data create hidden multiplicity and inflate false positives."
 },
 {
  "id": "expected-false-positives",
  "stage": "multiple-testing",
  "difficulty": "medium",
  "q": "An experiment dashboard tests 100 independent metrics at α = 0.05, and the treatment truly changes none of them. How many 'significant' metrics do you expect?",
  "choices": [
   "5",
   "1",
   "0.05",
   "64"
  ],
  "learn": "Each test is a false positive with probability 0.05, so the expected count is 100·0.05 = 5 (and the chance of at least one is ≈ 99.4%)."
 },
 {
  "id": "bh-calc",
  "stage": "multiple-testing",
  "difficulty": "hard",
  "q": "Five sorted p-values are 0.001, 0.008, 0.035, 0.038 and 0.20. How many does Benjamini–Hochberg reject at q = 0.05?",
  "choices": [
   "4",
   "2",
   "3",
   "5"
  ],
  "learn": "Thresholds k·q/m are 0.01, 0.02, 0.03, 0.04, 0.05. The largest k with p₍ₖ₎ ≤ k·q/m is k = 4 (0.038 ≤ 0.04), so the four smallest are rejected, including 0.035 although it misses its own threshold."
 },
 {
  "id": "bonferroni-correlated",
  "stage": "multiple-testing",
  "difficulty": "hard",
  "q": "An A/B test tracks 20 engagement metrics that are almost perfectly correlated with each other, and you apply Bonferroni. How does it behave?",
  "choices": [
   "Too conservative, since there are far fewer than 20 real tests",
   "Too liberal, since correlated tests inflate the error rate",
   "Exactly right, since Bonferroni assumes positive correlation",
   "Invalid, since Bonferroni requires fully independent tests"
  ],
  "learn": "Bonferroni is valid under any dependence but assumes the worst case. With near-duplicate tests the actual FWER is close to 0.05/20; permutation-based max-T methods recover power."
 },
 {
  "id": "credible-interval",
  "stage": "bayes-resampling",
  "difficulty": "easy",
  "q": "A Bayesian analysis reports a 95% credible interval of [0.10, 0.30] for a conversion rate. What does it mean?",
  "choices": [
   "Given the model and prior, the rate is in [0.10, 0.30] with probability 95%",
   "95% of intervals made this way in repeated samples would contain the true rate",
   "95% of individual users have a conversion rate between 0.10 and 0.30",
   "The conversion rate is 0.20, plus or minus a 5% chance of error"
  ],
  "learn": "A credible interval is a direct probability statement about the parameter under the posterior, which is what people often wrongly read into a confidence interval."
 },
 {
  "id": "bootstrap-def",
  "stage": "bayes-resampling",
  "difficulty": "easy",
  "q": "How does the nonparametric bootstrap estimate the standard error of a metric such as median order value?",
  "choices": [
   "Resample the data with replacement and recompute it many times",
   "Resample the data without replacement and recompute it many times",
   "Fit a normal to the data and simulate new samples from that fit",
   "Split the data into k folds and recompute it on each fold"
  ],
  "learn": "Each bootstrap sample has the original n, drawn with replacement; the SD of the recomputed statistics estimates its standard error."
 },
 {
  "id": "beta-binomial-update",
  "stage": "bayes-resampling",
  "difficulty": "medium",
  "q": "A conversion rate has a Beta(2, 2) prior. You then see 8 conversions in 10 trials. What is the posterior?",
  "choices": [
   "Beta(10, 4)",
   "Beta(8, 2)",
   "Beta(10, 12)",
   "Beta(4, 10)"
  ],
  "learn": "The beta is conjugate to the binomial: add successes to α and failures to β, giving Beta(2 + 8, 2 + 2)."
 },
 {
  "id": "posterior-mean",
  "stage": "bayes-resampling",
  "difficulty": "medium",
  "q": "A new ad's CTR has a uniform Beta(1, 1) prior. It gets 3 clicks in 4 impressions. What is the posterior mean CTR?",
  "choices": [
   "0.667",
   "0.75",
   "0.6",
   "0.8"
  ],
  "learn": "The posterior is Beta(4, 2), whose mean is α/(α + β) = 4/6 ≈ 0.667: pulled from the MLE 0.75 toward the prior mean 0.5."
 },
 {
  "id": "permutation-test",
  "stage": "bayes-resampling",
  "difficulty": "medium",
  "q": "How does a permutation test compare mean revenue between the two arms of an A/B test?",
  "choices": [
   "Shuffle the group labels to build the null distribution",
   "Resample each group with replacement to get an interval",
   "Simulate both groups from a normal fitted to the data",
   "Shuffle the values within each group and recompute"
  ],
  "learn": "Under H0 the labels are exchangeable, so recomputing the difference across many label shuffles gives its null distribution; the p-value is the share as extreme as the observed one."
 },
 {
  "id": "prior-vs-n",
  "stage": "bayes-resampling",
  "difficulty": "medium",
  "q": "With a fixed, reasonable prior, what happens to the posterior as the sample size grows large?",
  "choices": [
   "The likelihood dominates and the prior matters less",
   "It stays close to the prior, whatever the data happen to say",
   "It flattens out into a uniform distribution",
   "It always centres on the prior mean exactly"
  ],
  "learn": "Prior information is worth a fixed number of pseudo-observations, so with lots of data the posterior concentrates around the MLE (Bernstein–von Mises)."
 },
 {
  "id": "jackknife",
  "stage": "bayes-resampling",
  "difficulty": "medium",
  "q": "How does the jackknife estimate the bias or variance of a statistic?",
  "choices": [
   "Recompute it leaving out one observation at a time",
   "Recompute it on n draws taken from the data with replacement",
   "Recompute it after shuffling the group labels",
   "Recompute it on random halves of the dataset"
  ],
  "learn": "With n leave-one-out estimates θ₍ᵢ₎, the jackknife variance is (n − 1)/n · Σ(θ₍ᵢ₎ − θ̄)². It is cheap but fails for non-smooth statistics such as the median."
 },
 {
  "id": "bootstrap-failure",
  "stage": "bayes-resampling",
  "difficulty": "hard",
  "q": "For which statistic does the ordinary nonparametric bootstrap give an unreliable sampling distribution?",
  "choices": [
   "The maximum of a Uniform(0, θ) sample",
   "The mean of a skewed sample with n = 500",
   "The median of a continuous sample, n = 200",
   "An OLS slope estimated with n = 1,000"
  ],
  "learn": "The bootstrap maximum equals the sample maximum with probability 1 − (1 − 1/n)ⁿ ≈ 63%, so it cannot mimic the continuous distribution of the true maximum. Extremes and boundary parameters break it."
 },
 {
  "id": "bootstrap-left-out",
  "stage": "bayes-resampling",
  "difficulty": "hard",
  "q": "In a bootstrap sample of size n = 100 drawn from 100 observations, about what share of the original observations are left out?",
  "choices": [
   "About 37%",
   "About 50%",
   "About 63%",
   "About 10%"
  ],
  "learn": "Each observation is missed with probability (1 − 1/n)ⁿ ≈ e⁻¹ ≈ 0.368, so about 63% appear at least once. These out-of-bag points are what random forests use for OOB error."
 },
 {
  "id": "bayesian-average",
  "stage": "bayes-resampling",
  "difficulty": "hard",
  "q": "A new product has 2 reviews averaging 5.0 stars; the site-wide average is 3.8. Using a Bayesian average that adds the equivalent of 8 prior reviews at the site mean, what score do you show?",
  "choices": [
   "About 4.04",
   "About 4.40",
   "About 5.00",
   "About 3.92"
  ],
  "learn": "(8·3.8 + 2·5.0)/(8 + 2) = 40.4/10 = 4.04. Shrinkage toward the prior keeps items with few ratings from topping the rankings; it fades as reviews accumulate."
 },
 {
  "id": "ipw-total",
  "stage": "sampling",
  "difficulty": "medium",
  "q": "A random 2% of the 450,000 listings in a middle score band are hand-reviewed, and 270 are found to violate policy. Using inverse probability weighting, about how many violating listings are in the band?",
  "choices": [
   "13,500",
   "270",
   "5,400",
   "1,350"
  ],
  "learn": "Each reviewed item had probability π = 0.02 of being picked, so it stands for 1/π = 50 items: 270 × 50 = 13,500 (Horvitz–Thompson estimator, Σ y/π)."
 },
 {
  "id": "ipw-recall",
  "stage": "sampling",
  "difficulty": "hard",
  "q": "All 50,000 listings a model flags are reviewed and 20,000 are bad. A random 0.1% audit of the 4.95 million unflagged listings finds 9 bad ones. What is the model's estimated recall?",
  "choices": [
   "About 69%",
   "About 99.9%",
   "About 40%",
   "About 0.4%"
  ],
  "learn": "Weight the audit finds by 1/0.001 = 1,000: about 9,000 bad listings were missed. Recall ≈ 20,000 / (20,000 + 9,000) ≈ 69%. Counting only what was seen (20,000 / 20,009) wrongly suggests 99.9%."
 },
 {
  "id": "psi-calc",
  "stage": "descriptive",
  "difficulty": "medium",
  "q": "A feature's four training bins each held 25% of rows. This week they hold 10%, 20%, 30% and 40%. What is the Population Stability Index, PSI = Σ (A − E)·ln(A / E)?",
  "choices": [
   "≈ 0.23, a moderate shift",
   "≈ 0.02, stable",
   "≈ 0.60, a major shift",
   "≈ −0.23, a downward shift"
  ],
  "learn": "Terms: −0.15·ln 0.4 = 0.137, −0.05·ln 0.8 = 0.011, 0.05·ln 1.2 = 0.009, 0.15·ln 1.6 = 0.071, total 0.228. Every term is ≥ 0, so PSI can't be negative. Rule of thumb: < 0.1 stable, 0.1–0.25 moderate, > 0.25 major."
 },
 {
  "id": "psi-tail",
  "stage": "descriptive",
  "difficulty": "hard",
  "q": "A fraud model's top score band grows from 1% to 2.5% of listings while the other bins barely move, and the score PSI is about 0.03. How should you read this?",
  "choices": [
   "PSI looks stable, but review volume grew 2.5×; alert on the tail share",
   "PSI is below 0.1, so the distribution is stable and nothing needs doing",
   "Any PSI above 0.01 is major drift, so the model must be retrained now",
   "PSI measures change in P(y | x), so this is concept drift in the labels"
  ],
  "learn": "PSI is dominated by the large bins, so a big relative change in a small tail bin barely moves it. Alert directly on tail metrics such as the share above the review threshold. PSI only compares input or score distributions; concept drift needs fresh labels."
 }
];
