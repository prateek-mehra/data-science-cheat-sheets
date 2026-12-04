/* Probability question bank, loaded by probability-quiz.html (shared engine: mcq-quiz.js).

   Each entry: { id, stage, difficulty, q, code?, choices, learn }
   - stage and difficulty are internal: they drive sampling and the timer and are never shown.
   - choices: exactly four. choices[0] is the correct answer; the quiz shuffles the order on screen.
     Keep distractors plausible and about as long as the answer. No "all/none of the above".
   - code: optional snippet shown under the question.
   - learn: one or two sentences explaining the concept, shown after answering and in the report.
   Run `python3 tools/check_mcq_banks.py probability` after editing.
   Keep the mix at about 25% easy / 50% medium / 25% hard and the stages roughly even; banks may grow (see AGENTS.md). */
window.PROBABILITY_BANK =
[
 {
  "id": "shelf-5",
  "stage": "counting",
  "difficulty": "easy",
  "q": "In how many orders can 5 different ads fill 5 ranked slots on a results page?",
  "choices": [
   "120",
   "25",
   "60",
   "24"
  ],
  "learn": "Permutations of n distinct items: 5! = 5·4·3·2·1 = 120."
 },
 {
  "id": "committee-3",
  "stage": "counting",
  "difficulty": "easy",
  "q": "How many different 3-feature subsets can you pick from 8 candidate features?",
  "choices": [
   "56",
   "336",
   "24",
   "512"
  ],
  "learn": "Order doesn't matter, so use C(8,3) = 8·7·6 / 3! = 56. 336 = 8·7·6 counts ordered picks."
 },
 {
  "id": "codes-26",
  "stage": "counting",
  "difficulty": "easy",
  "q": "How many 3-letter promo codes can be made from the 26 letters if letters may repeat?",
  "choices": [
   "17,576",
   "15,600",
   "2,600",
   "78"
  ],
  "learn": "With repetition each slot has 26 options: 26³ = 17,576. Without repetition it would be 26·25·24 = 15,600."
 },
 {
  "id": "abn-pairs",
  "stage": "counting",
  "difficulty": "medium",
  "q": "An A/B/n test has 6 variants, and you compare every pair of variants once. How many comparisons is that?",
  "choices": [
   "15",
   "30",
   "36",
   "12"
  ],
  "learn": "Unordered pairs: C(6, 2) = 6·5/2 = 15. That many tests is why multiple-comparison corrections matter."
 },
 {
  "id": "cookies-bars",
  "stage": "counting",
  "difficulty": "medium",
  "q": "In how many ways can 10 identical batch jobs be split across 4 worker queues if a queue may get none?",
  "choices": [
   "286",
   "84",
   "210",
   "1,001"
  ],
  "learn": "Stars and bars: C(n + k − 1, k − 1) = C(13, 3) = 286. Requiring at least one job per queue gives C(9, 3) = 84."
 },
 {
  "id": "div-2-or-5",
  "stage": "counting",
  "difficulty": "medium",
  "q": "How many integers from 1 to 100 are divisible by 2 or by 5?",
  "choices": [
   "60",
   "70",
   "50",
   "40"
  ],
  "learn": "Inclusion–exclusion: 50 + 20 − 10 = 60, subtracting the multiples of 10 counted twice."
 },
 {
  "id": "grid-paths",
  "stage": "counting",
  "difficulty": "medium",
  "q": "On a grid, how many shortest paths go from (0, 0) to (4, 3) moving only right or up one unit at a time?",
  "choices": [
   "35",
   "12",
   "128",
   "21"
  ],
  "learn": "Each path is 7 moves with 3 of them up: C(7, 3) = 35."
 },
 {
  "id": "two-aces",
  "stage": "counting",
  "difficulty": "medium",
  "q": "How many 5-card hands from a standard 52-card deck contain exactly 2 aces?",
  "choices": [
   "C(4,2)·C(48,3)",
   "C(4,2)·C(52,3)",
   "C(52,5) − C(48,5)",
   "C(4,2)·C(50,3)"
  ],
  "learn": "Choose the 2 aces from 4, then the other 3 cards from the 48 non-aces: 6 · 17,296 = 103,776."
 },
 {
  "id": "derangement-5",
  "stage": "counting",
  "difficulty": "hard",
  "q": "Five teammates draw names for a gift swap uniformly at random. In how many of the 5! draws does nobody get their own name?",
  "choices": [
   "44",
   "76",
   "24",
   "30"
  ],
  "learn": "Derangements: !5 = 5!·(1 − 1/1! + 1/2! − 1/3! + 1/4! − 1/5!) = 44. The other 76 have at least one person drawing themselves."
 },
 {
  "id": "bounded-bars",
  "stage": "counting",
  "difficulty": "hard",
  "q": "10 identical tasks are split among 3 workers, and each worker can take at most 4 tasks. In how many ways can this be done?",
  "choices": [
   "6",
   "66",
   "3",
   "9"
  ],
  "learn": "Inclusion–exclusion: C(12,2) − 3·C(7,2) + 3·C(2,2) = 66 − 63 + 3 = 6, i.e. the orderings of (4,4,2) and (4,3,3). This is stars and bars with upper limits."
 },
 {
  "id": "one-six",
  "stage": "rules",
  "difficulty": "easy",
  "q": "Two fair dice are rolled. What is the probability that at least one shows a six?",
  "choices": [
   "11/36",
   "1/3",
   "25/36",
   "10/36"
  ],
  "learn": "Complement: 1 − P(no six) = 1 − (5/6)² = 11/36. Adding 1/6 + 1/6 double-counts the double six."
 },
 {
  "id": "disjoint-and",
  "stage": "rules",
  "difficulty": "easy",
  "q": "A session ends in a purchase with probability 0.2 and in a bounce with probability 0.5, never both. What is P(purchase and bounce)?",
  "choices": [
   "0",
   "0.1",
   "0.7",
   "0.3"
  ],
  "learn": "The events are mutually exclusive, so P(A ∩ B) = 0 and P(A ∪ B) = 0.7."
 },
 {
  "id": "disjoint-indep",
  "stage": "rules",
  "difficulty": "medium",
  "q": "Can two events, each with positive probability, be both mutually exclusive and independent?",
  "choices": [
   "No: if they are disjoint, knowing one happened rules out the other",
   "Yes, as long as their probabilities add up to at most 1",
   "Yes: disjoint events never affect each other, so they are independent",
   "Only when the two events have exactly the same probability"
  ],
  "learn": "Disjoint gives P(A ∩ B) = 0, but independence needs P(A)·P(B) > 0. So disjoint events with positive probability are always dependent."
 },
 {
  "id": "check-indep",
  "stage": "rules",
  "difficulty": "medium",
  "q": "P(A) = 0.6, P(B) = 0.5 and P(A ∪ B) = 0.8. What is P(A ∩ B), and are A and B independent?",
  "choices": [
   "0.3, and they are independent",
   "0.3, and they are dependent",
   "0.1, and they are dependent",
   "0.2, and they are independent"
  ],
  "learn": "P(A ∩ B) = 0.6 + 0.5 − 0.8 = 0.3, which equals P(A)·P(B) = 0.3, so they are independent."
 },
 {
  "id": "min-overlap",
  "stage": "rules",
  "difficulty": "medium",
  "q": "P(A) = 0.7 and P(B) = 0.6. What is the smallest possible value of P(A ∩ B)?",
  "choices": [
   "0.3",
   "0.42",
   "0",
   "0.1"
  ],
  "learn": "P(A ∩ B) = P(A) + P(B) − P(A ∪ B) ≥ 0.7 + 0.6 − 1 = 0.3. 0.42 holds only if they are independent."
 },
 {
  "id": "a-not-b",
  "stage": "rules",
  "difficulty": "medium",
  "q": "P(A ∪ B) = 0.7 and P(B) = 0.4. What is P(A and not B)?",
  "choices": [
   "0.3",
   "0.42",
   "0.1",
   "0.18"
  ],
  "learn": "A ∪ B splits into B and (A ∩ Bᶜ), which are disjoint, so P(A ∩ Bᶜ) = 0.7 − 0.4 = 0.3."
 },
 {
  "id": "parallel-servers",
  "stage": "rules",
  "difficulty": "medium",
  "q": "Three independent servers are each up with probability 0.9. The service stays up if at least one server is up. What is the chance it stays up?",
  "choices": [
   "0.999",
   "0.729",
   "0.99",
   "0.97"
  ],
  "learn": "Complement: 1 − P(all down) = 1 − 0.1³ = 0.999. 0.729 = 0.9³ is the chance all three are up."
 },
 {
  "id": "pairwise-only",
  "stage": "rules",
  "difficulty": "hard",
  "q": "Flip two fair coins. A = first is heads, B = second is heads, C = the two coins match. Which describes A, B and C?",
  "choices": [
   "Pairwise independent, but not mutually independent",
   "Mutually independent, since every pair is independent",
   "Not pairwise independent: A and C are dependent",
   "Independent only once you condition on the event C"
  ],
  "learn": "Each pair multiplies (e.g. P(A ∩ C) = 1/4 = ½·½), but P(A ∩ B ∩ C) = 1/4 ≠ 1/8. Pairwise independence doesn't imply mutual independence."
 },
 {
  "id": "three-union",
  "stage": "rules",
  "difficulty": "hard",
  "q": "Three fraud rules each flag 40% of a risky segment. Each pair of rules flags the same 15%, and all three flag 5%. What share is flagged by at least one rule?",
  "choices": [
   "0.8",
   "0.75",
   "0.85",
   "1.2"
  ],
  "learn": "Inclusion–exclusion: 3·0.4 − 3·0.15 + 0.05 = 1.2 − 0.45 + 0.05 = 0.8."
 },
 {
  "id": "max-is-five",
  "stage": "rules",
  "difficulty": "hard",
  "q": "A fair die is rolled 4 times. What is the probability that the highest roll is exactly 5?",
  "choices": [
   "≈ 0.285",
   "≈ 0.482",
   "≈ 0.518",
   "≈ 0.167"
  ],
  "learn": "P(max = 5) = P(max ≤ 5) − P(max ≤ 4) = (5/6)⁴ − (4/6)⁴ = 369/1296 ≈ 0.285."
 },
 {
  "id": "second-ace",
  "stage": "conditional",
  "difficulty": "easy",
  "q": "Two cards are dealt from a standard deck without replacement. Given the first is an ace, what is the probability the second is an ace?",
  "choices": [
   "3/51",
   "4/52",
   "4/51",
   "3/52"
  ],
  "learn": "After one ace leaves, 3 aces remain among 51 cards: 3/51 = 1/17."
 },
 {
  "id": "cond-def",
  "stage": "conditional",
  "difficulty": "easy",
  "q": "P(A ∩ B) = 0.12 and P(B) = 0.4. What is P(A | B)?",
  "choices": [
   "0.3",
   "0.048",
   "0.52",
   "0.12"
  ],
  "learn": "Definition: P(A | B) = P(A ∩ B) / P(B) = 0.12 / 0.4 = 0.3."
 },
 {
  "id": "even-six",
  "stage": "conditional",
  "difficulty": "easy",
  "q": "A fair die is rolled and you are told the result is even. What is the probability it is a 6?",
  "choices": [
   "1/3",
   "1/6",
   "1/2",
   "1/4"
  ],
  "learn": "Conditioning shrinks the sample space to {2, 4, 6}, and 6 is one of three equally likely outcomes."
 },
 {
  "id": "two-factories",
  "stage": "conditional",
  "difficulty": "medium",
  "q": "Plant A makes 60% of a part with a 2% defect rate; plant B makes 40% with a 5% defect rate. What share of all parts is defective?",
  "choices": [
   "3.2%",
   "3.5%",
   "7%",
   "3.8%"
  ],
  "learn": "Law of total probability: 0.6·0.02 + 0.4·0.05 = 0.012 + 0.020 = 0.032. 3.5% is the unweighted average."
 },
 {
  "id": "defect-from-b",
  "stage": "conditional",
  "difficulty": "medium",
  "q": "Same plants: A makes 60% of parts with 2% defective, B makes 40% with 5% defective. A part is defective. What is the chance it came from plant B?",
  "choices": [
   "0.625",
   "0.4",
   "0.05",
   "0.375"
  ],
  "learn": "Bayes: 0.4·0.05 / 0.032 = 0.02 / 0.032 = 0.625. B's higher defect rate pushes its share above its 40% prior."
 },
 {
  "id": "spam-word",
  "stage": "conditional",
  "difficulty": "medium",
  "q": "20% of email is spam. The word \"free\" appears in 50% of spam and 5% of other mail. An email contains \"free\". Roughly how likely is it to be spam?",
  "choices": [
   "≈ 71%",
   "≈ 50%",
   "≈ 91%",
   "≈ 29%"
  ],
  "learn": "Bayes: 0.2·0.5 / (0.2·0.5 + 0.8·0.05) = 0.10 / 0.14 ≈ 71%."
 },
 {
  "id": "dna-match",
  "stage": "conditional",
  "difficulty": "medium",
  "q": "A DNA profile matches 1 in 10,000 people at random. A suspect from a city of 500,000 matches, and there is no other evidence. Roughly what is the chance this suspect is the source?",
  "choices": [
   "About 2%",
   "About 99.99%",
   "About 50%",
   "About 0.01%"
  ],
  "learn": "About 50 other people in the city would also match, so the suspect is roughly 1 of 51 matches. Confusing P(match | innocent) with P(innocent | match) is the prosecutor's fallacy."
 },
 {
  "id": "reverse-cond",
  "stage": "conditional",
  "difficulty": "medium",
  "q": "P(A) = 0.2, P(B) = 0.5 and P(B | A) = 0.9. What is P(A | B)?",
  "choices": [
   "0.36",
   "0.9",
   "0.18",
   "0.45"
  ],
  "learn": "Bayes: P(A | B) = P(B | A)·P(A) / P(B) = 0.9·0.2 / 0.5 = 0.36. P(B | A) and P(A | B) are different quantities."
 },
 {
  "id": "two-positives",
  "stage": "conditional",
  "difficulty": "hard",
  "q": "A disease has 2% prevalence. A test has 95% sensitivity and a 5% false positive rate. A patient tests positive twice, with independent errors. Roughly what is P(disease)?",
  "choices": [
   "≈ 88%",
   "≈ 28%",
   "≈ 99.75%",
   "≈ 56%"
  ],
  "learn": "Odds form: prior odds 2/98, each positive has likelihood ratio 0.95/0.05 = 19, so posterior odds = (2/98)·19² ≈ 7.4, i.e. P ≈ 88%. One positive alone gives about 28%."
 },
 {
  "id": "coin-next-head",
  "stage": "conditional",
  "difficulty": "hard",
  "q": "A bag holds one fair coin and one two-headed coin. You pick one at random and flip it 3 times, getting 3 heads. What is the probability the next flip is heads?",
  "choices": [
   "17/18",
   "8/9",
   "15/16",
   "3/4"
  ],
  "learn": "P(two-headed | HHH) = ½ / (½ + ½·⅛) = 8/9. Then P(H) = 8/9·1 + 1/9·½ = 17/18."
 },
 {
  "id": "lin-shift",
  "stage": "expectation",
  "difficulty": "easy",
  "q": "E[X] = 3. What is E[2X + 5]?",
  "choices": [
   "11",
   "8",
   "6",
   "16"
  ],
  "learn": "Linearity: E[aX + b] = a·E[X] + b = 2·3 + 5 = 11."
 },
 {
  "id": "var-scale",
  "stage": "expectation",
  "difficulty": "easy",
  "q": "Var(X) = 4. What is Var(3X − 2)?",
  "choices": [
   "36",
   "12",
   "10",
   "34"
  ],
  "learn": "Var(aX + b) = a²·Var(X): the shift drops out and the scale is squared, 9·4 = 36."
 },
 {
  "id": "var-diff",
  "stage": "expectation",
  "difficulty": "medium",
  "q": "X and Y are independent with Var(X) = 4 and Var(Y) = 9. What is Var(X − Y)?",
  "choices": [
   "13",
   "5",
   "√13",
   "36"
  ],
  "learn": "Variances add for independent variables even when you subtract: Var(X − Y) = Var(X) + (−1)²·Var(Y) = 13."
 },
 {
  "id": "hat-check",
  "stage": "expectation",
  "difficulty": "medium",
  "q": "Ten guests' hats are handed back in a uniformly random order. What is the expected number of guests who get their own hat?",
  "choices": [
   "1",
   "1/10",
   "1 − 1/e",
   "1/e"
  ],
  "learn": "Indicators: each guest gets their own hat with probability 1/10, and linearity gives 10·(1/10) = 1, dependence and all."
 },
 {
  "id": "second-moment",
  "stage": "expectation",
  "difficulty": "medium",
  "q": "E[X] = 2 and Var(X) = 5. What is E[X²]?",
  "choices": [
   "9",
   "4",
   "1",
   "7"
  ],
  "learn": "Rearrange Var(X) = E[X²] − (E[X])²: E[X²] = 5 + 4 = 9."
 },
 {
  "id": "square-game",
  "stage": "expectation",
  "difficulty": "medium",
  "q": "You roll a fair die and are paid the square of the face in dollars. What entry fee makes the game fair?",
  "choices": [
   "≈ $15.17",
   "$12.25",
   "$21.00",
   "$6.00"
  ],
  "learn": "E[X²] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 ≈ 15.17, which is more than (E[X])² = 12.25 (Jensen)."
 },
 {
  "id": "always-linear",
  "stage": "expectation",
  "difficulty": "medium",
  "q": "Which identity holds for any random variables X and Y, dependent or not?",
  "choices": [
   "E[X + Y] = E[X] + E[Y]",
   "E[XY] = E[X]·E[Y]",
   "Var(X + Y) = Var(X) + Var(Y)",
   "E[X / Y] = E[X] / E[Y]"
  ],
  "learn": "Linearity of expectation needs no independence. The product and variance rules need X and Y uncorrelated; the ratio rule is false in general."
 },
 {
  "id": "distinct-faces",
  "stage": "expectation",
  "difficulty": "hard",
  "q": "A fair die is rolled 6 times. What is the expected number of distinct faces that appear?",
  "choices": [
   "≈ 3.99",
   "≈ 3.50",
   "≈ 4.50",
   "6.00"
  ],
  "learn": "Indicator per face: P(face appears) = 1 − (5/6)⁶, so E = 6·(1 − (5/6)⁶) ≈ 6·0.665 ≈ 3.99."
 },
 {
  "id": "max-two-dice",
  "stage": "expectation",
  "difficulty": "hard",
  "q": "Two fair dice are rolled. What is the expected value of the larger of the two?",
  "choices": [
   "≈ 4.47",
   "3.50",
   "≈ 4.17",
   "5.00"
  ],
  "learn": "P(max = k) = (2k − 1)/36, so E = Σ k·(2k − 1)/36 = 161/36 ≈ 4.47."
 },
 {
  "id": "hh-pairs-10",
  "stage": "expectation",
  "difficulty": "hard",
  "q": "A fair coin is flipped 10 times. What is the expected number of positions i where flips i and i + 1 are both heads (overlaps count)?",
  "choices": [
   "2.25",
   "2.5",
   "4.5",
   "2"
  ],
  "learn": "There are 9 adjacent pairs, each HH with probability 1/4. Linearity gives 9/4 = 2.25, even though the pairs overlap."
 },
 {
  "id": "bern-var",
  "stage": "discrete",
  "difficulty": "easy",
  "q": "Each impression is clicked with probability 0.3, so the click flag X ~ Bernoulli(0.3). What is Var(X)?",
  "choices": [
   "0.21",
   "0.3",
   "0.09",
   "0.49"
  ],
  "learn": "Bernoulli variance is p(1 − p) = 0.3·0.7 = 0.21."
 },
 {
  "id": "first-six",
  "stage": "discrete",
  "difficulty": "easy",
  "q": "On average, how many rolls of a fair die does it take to roll the first 6?",
  "choices": [
   "6",
   "5",
   "3.5",
   "3"
  ],
  "learn": "The number of trials to the first success is Geometric with mean 1/p = 6."
 },
 {
  "id": "pois-sd",
  "stage": "discrete",
  "difficulty": "easy",
  "q": "Support tickets per hour follow a Poisson distribution with mean 4. What is the standard deviation of the hourly count?",
  "choices": [
   "2",
   "4",
   "16",
   "1/4"
  ],
  "learn": "A Poisson's variance equals its mean λ = 4, so the SD is √4 = 2."
 },
 {
  "id": "two-of-five",
  "stage": "discrete",
  "difficulty": "medium",
  "q": "A fair coin is flipped 5 times. What is the probability of exactly 2 heads?",
  "choices": [
   "10/32",
   "2/5",
   "5/32",
   "1/4"
  ],
  "learn": "Binomial: C(5, 2)·(½)⁵ = 10/32 ≈ 0.31."
 },
 {
  "id": "pois-zero",
  "stage": "discrete",
  "difficulty": "medium",
  "q": "Errors arrive as a Poisson process at 3 per hour. What is the chance of an hour with no errors?",
  "choices": [
   "≈ 0.050",
   "≈ 0.224",
   "≈ 0.149",
   "≈ 0.333"
  ],
  "learn": "P(0) = e^(−λ) = e^(−3) ≈ 0.050. 0.149 = 3e^(−3) is P(exactly one)."
 },
 {
  "id": "hyper-two",
  "stage": "discrete",
  "difficulty": "medium",
  "q": "A box of 10 chips has 3 defective. You draw 2 without replacement. What is the probability both are defective?",
  "choices": [
   "1/15",
   "9/100",
   "3/50",
   "1/10"
  ],
  "learn": "Hypergeometric: C(3, 2) / C(10, 2) = 3/45 = 1/15. 9/100 would be drawing with replacement."
 },
 {
  "id": "geo-third",
  "stage": "discrete",
  "difficulty": "medium",
  "q": "Each sales call succeeds independently with probability 0.2. What is the chance the first success is on the 3rd call?",
  "choices": [
   "0.128",
   "0.096",
   "0.008",
   "0.488"
  ],
  "learn": "Geometric: two failures then a success, 0.8²·0.2 = 0.128. 0.488 = 1 − 0.8³ is success within 3 calls."
 },
 {
  "id": "rare-approx",
  "stage": "discrete",
  "difficulty": "medium",
  "q": "Each of 1,000 independent transactions is fraudulent with probability 0.002. Roughly what is the chance none is fraudulent?",
  "choices": [
   "≈ 0.135",
   "≈ 0.002",
   "≈ 0.368",
   "≈ 0.271"
  ],
  "learn": "Poisson approximation with λ = np = 2: P(0) ≈ e^(−2) ≈ 0.135 (exact 0.998¹⁰⁰⁰ ≈ 0.135)."
 },
 {
  "id": "third-head-fifth",
  "stage": "discrete",
  "difficulty": "hard",
  "q": "A fair coin is flipped until the third head appears. What is the probability that this happens on flip 5?",
  "choices": [
   "3/16",
   "5/16",
   "1/8",
   "1/4"
  ],
  "learn": "Negative binomial: flip 5 is heads and flips 1–4 hold exactly 2 heads, C(4, 2)·(½)⁵ = 6/32 = 3/16."
 },
 {
  "id": "pois-merge",
  "stage": "discrete",
  "difficulty": "hard",
  "q": "Calls arrive as Poisson at 2 per hour and emails independently as Poisson at 3 per hour. What is the chance of exactly one message (call or email) in an hour?",
  "choices": [
   "≈ 0.034",
   "≈ 0.007",
   "≈ 0.149",
   "≈ 0.084"
  ],
  "learn": "Independent Poissons add: the total is Poisson(5), so P(1) = 5e^(−5) ≈ 0.034."
 },
 {
  "id": "unif-tail",
  "stage": "continuous",
  "difficulty": "easy",
  "q": "X ~ Uniform(0, 10). What is P(X > 7)?",
  "choices": [
   "0.3",
   "0.7",
   "0.1",
   "0"
  ],
  "learn": "For a uniform, probability is length over total length: (10 − 7)/10 = 0.3."
 },
 {
  "id": "z-score",
  "stage": "continuous",
  "difficulty": "easy",
  "q": "Scores are normal with mean 100 and standard deviation 15. What is the z-score of 130?",
  "choices": [
   "2",
   "30",
   "1.5",
   "0.5"
  ],
  "learn": "z = (x − μ)/σ = (130 − 100)/15 = 2."
 },
 {
  "id": "third-arrival",
  "stage": "continuous",
  "difficulty": "medium",
  "q": "Requests arrive as a Poisson process at 2 per minute. What is the distribution of the time until the 3rd request?",
  "choices": [
   "Gamma with shape 3 and rate 2, mean 1.5 minutes",
   "Exponential with rate 6, mean 1/6 of a minute",
   "Poisson with mean 6, counted in whole minutes",
   "Gamma with shape 2 and rate 3, mean 0.67 minutes"
  ],
  "learn": "The sum of k independent Exponential(λ) gaps is Gamma(k, λ), with mean k/λ = 3/2 minutes."
 },
 {
  "id": "pdf-above-1",
  "stage": "continuous",
  "difficulty": "medium",
  "q": "A continuous random variable has density f(0.1) = 4. What does this tell you?",
  "choices": [
   "Nothing is wrong: a density can exceed 1 over a short range",
   "The density is invalid, because probabilities cannot exceed 1",
   "P(X = 0.1) = 4, so the density must be rescaled first",
   "The CDF at 0.1 equals 4, so the distribution is improper"
  ],
  "learn": "A density is probability per unit length; only its integral must be 1. For continuous X, P(X = 0.1) = 0, and the CDF always stays in [0, 1]."
 },
 {
  "id": "tall-tail",
  "stage": "continuous",
  "difficulty": "medium",
  "q": "Heights are normal with mean 170 cm and SD 10 cm. Roughly what share of people are taller than 190 cm?",
  "choices": [
   "≈ 2.3%",
   "≈ 5%",
   "≈ 16%",
   "≈ 0.15%"
  ],
  "learn": "190 is z = 2, and P(Z > 2) ≈ 0.023. Use the 68–95–99.7 rule: (1 − 0.95)/2 ≈ 2.5%."
 },
 {
  "id": "unif-var",
  "stage": "continuous",
  "difficulty": "medium",
  "q": "X ~ Uniform(0, 1). What is Var(X)?",
  "choices": [
   "1/12",
   "1/2",
   "1/3",
   "1/4"
  ],
  "learn": "Var = E[X²] − (E[X])² = 1/3 − 1/4 = 1/12. In general Uniform(a, b) has variance (b − a)²/12."
 },
 {
  "id": "beta-update",
  "stage": "continuous",
  "difficulty": "medium",
  "q": "Your prior for a conversion rate is Beta(2, 2). You then see 3 conversions in 4 trials. What is the posterior mean?",
  "choices": [
   "5/8",
   "3/4",
   "1/2",
   "4/7"
  ],
  "learn": "Beta is conjugate to the binomial: Beta(2 + 3, 2 + 1) = Beta(5, 3), with mean 5/(5 + 3) = 5/8."
 },
 {
  "id": "exp-median",
  "stage": "continuous",
  "difficulty": "hard",
  "q": "Session lengths are Exponential with a mean of 10 minutes. What is the median session length?",
  "choices": [
   "≈ 6.9 minutes",
   "10 minutes",
   "5 minutes",
   "≈ 14.4 minutes"
  ],
  "learn": "Solve 1 − e^(−m/10) = ½: m = 10·ln 2 ≈ 6.9. The right skew puts the median below the mean."
 },
 {
  "id": "sum-normals",
  "stage": "continuous",
  "difficulty": "hard",
  "q": "Two independent model errors are each standard normal. Roughly what is the chance their sum exceeds 2?",
  "choices": [
   "≈ 0.079",
   "≈ 0.023",
   "≈ 0.159",
   "≈ 0.046"
  ],
  "learn": "X + Y ~ N(0, 2), so P = P(Z > 2/√2) = P(Z > 1.41) ≈ 0.079. Standard deviations don't add; variances do."
 },
 {
  "id": "min-exp",
  "stage": "continuous",
  "difficulty": "hard",
  "q": "Two machines fail independently after Exponential times with means 10 and 15 hours. What is the expected time until the first failure?",
  "choices": [
   "6 hours",
   "10 hours",
   "12.5 hours",
   "5 hours"
  ],
  "learn": "The minimum of independent exponentials is exponential with summed rates: 1/10 + 1/15 = 1/6, so the mean is 6 hours."
 },
 {
  "id": "cov-self",
  "stage": "joint",
  "difficulty": "easy",
  "q": "What is Cov(X, X) equal to?",
  "choices": [
   "Var(X)",
   "0",
   "1",
   "(E[X])²"
  ],
  "learn": "Cov(X, X) = E[X²] − (E[X])², which is the definition of Var(X)."
 },
 {
  "id": "corr-linear",
  "stage": "joint",
  "difficulty": "easy",
  "q": "Y = −2X + 3, where X has positive variance. What is Corr(X, Y)?",
  "choices": [
   "−1",
   "−2",
   "1",
   "−0.5"
  ],
  "learn": "Any exact linear relation with a negative slope gives correlation −1; the size of the slope doesn't matter."
 },
 {
  "id": "marginal",
  "stage": "joint",
  "difficulty": "easy",
  "q": "X = clicked and Y = converted are binary, with P(X=1, Y=1) = 0.2, P(X=1, Y=0) = 0.3, P(X=0, Y=1) = 0.1 and P(X=0, Y=0) = 0.4. What is P(X = 1)?",
  "choices": [
   "0.5",
   "0.2",
   "0.3",
   "0.6"
  ],
  "learn": "Marginalise by summing the joint over Y: 0.2 + 0.3 = 0.5."
 },
 {
  "id": "cov-table",
  "stage": "joint",
  "difficulty": "medium",
  "q": "X = clicked and Y = converted are binary, with P(X=1, Y=1) = 0.2, P(X=1, Y=0) = 0.3, P(X=0, Y=1) = 0.1 and P(X=0, Y=0) = 0.4. What is Cov(X, Y)?",
  "choices": [
   "0.05",
   "0.2",
   "0.15",
   "−0.05"
  ],
  "learn": "E[XY] = 0.2, E[X] = 0.5, E[Y] = 0.3, so Cov = 0.2 − 0.15 = 0.05. It is nonzero, so X and Y are dependent."
 },
 {
  "id": "cov-scale",
  "stage": "joint",
  "difficulty": "medium",
  "q": "Cov(X, Y) = 1.5. What is Cov(2X + 1, 3Y − 4)?",
  "choices": [
   "9",
   "4.5",
   "1.5",
   "5"
  ],
  "learn": "Covariance is bilinear and ignores shifts: Cov(aX + b, cY + d) = a·c·Cov(X, Y) = 6·1.5 = 9."
 },
 {
  "id": "var-sum-corr",
  "stage": "joint",
  "difficulty": "medium",
  "q": "Var(X) = 4, Var(Y) = 9 and Corr(X, Y) = 0.5. What is Var(X + Y)?",
  "choices": [
   "19",
   "13",
   "16",
   "25"
  ],
  "learn": "Var(X + Y) = Var(X) + Var(Y) + 2·Cov, with Cov = ρ·σx·σy = 0.5·2·3 = 3, so 4 + 9 + 6 = 19."
 },
 {
  "id": "tower-heads",
  "stage": "joint",
  "difficulty": "medium",
  "q": "Roll a fair die. If it is even, flip 2 fair coins; if it is odd, flip 1. What is the expected number of heads?",
  "choices": [
   "0.75",
   "1",
   "1.5",
   "0.5"
  ],
  "learn": "Law of total expectation: E[H] = ½·E[H | even] + ½·E[H | odd] = ½·1 + ½·½ = 0.75."
 },
 {
  "id": "random-sum-mean",
  "stage": "joint",
  "difficulty": "medium",
  "q": "A store gets N customers a day with E[N] = 50, and each spends an independent amount with mean $20, independent of N. What is the expected daily revenue?",
  "choices": [
   "$1,000",
   "$70",
   "$2,500",
   "$400"
  ],
  "learn": "Tower property: E[Σ Sᵢ] = E[ E[Σ Sᵢ | N] ] = E[N]·E[S] = 50·20 = $1,000."
 },
 {
  "id": "random-sum-var",
  "stage": "joint",
  "difficulty": "hard",
  "q": "N ~ Poisson(10) customers arrive, each spending an independent amount with mean $20 and SD $5, independent of N. What is the variance of the total spend?",
  "choices": [
   "4,250",
   "4,000",
   "250",
   "4,500"
  ],
  "learn": "Law of total variance: E[N]·Var(S) + Var(N)·(E[S])² = 10·25 + 10·400 = 4,250."
 },
 {
  "id": "abs-diff-unif",
  "stage": "joint",
  "difficulty": "hard",
  "q": "Two users each log in at an independent, uniformly random time within the same hour. What is the expected gap between their logins?",
  "choices": [
   "20 minutes",
   "30 minutes",
   "15 minutes",
   "10 minutes"
  ],
  "learn": "E[|X − Y|] for independent Uniform(0, 1) is 2·∫∫(x>y) (x − y) dy dx = 1/3, i.e. 20 of the 60 minutes."
 },
 {
  "id": "lln-says",
  "stage": "limits",
  "difficulty": "easy",
  "q": "What does the law of large numbers say about the average of n iid draws with a finite mean μ?",
  "choices": [
   "It converges to μ as n grows",
   "It becomes normally distributed",
   "It equals μ once n reaches 30",
   "Its variance grows in step with n"
  ],
  "learn": "The LLN is about where the average settles (μ); the CLT is about the shape of its fluctuations around μ."
 },
 {
  "id": "clt-what",
  "stage": "limits",
  "difficulty": "easy",
  "q": "For large n, what does the central limit theorem say is approximately normal?",
  "choices": [
   "The distribution of the sample mean",
   "The distribution of the raw data",
   "Each individual observation",
   "The population it is drawn from"
  ],
  "learn": "The CLT concerns the sampling distribution of the mean (or sum). The raw data keep whatever shape they have."
 },
 {
  "id": "markov-bound",
  "stage": "limits",
  "difficulty": "medium",
  "q": "A non-negative random variable has mean 10. What is the best bound Markov's inequality gives on P(X ≥ 50)?",
  "choices": [
   "≤ 0.2",
   "≤ 0.04",
   "≤ 0.8",
   "≤ 0.1"
  ],
  "learn": "Markov: P(X ≥ a) ≤ E[X]/a = 10/50 = 0.2. It needs only non-negativity and the mean."
 },
 {
  "id": "chebyshev-3",
  "stage": "limits",
  "difficulty": "medium",
  "q": "For any distribution with finite variance, what is Chebyshev's bound on P(|X − μ| ≥ 3σ)?",
  "choices": [
   "≤ 1/9",
   "≤ 0.003",
   "≤ 1/3",
   "≤ 0.05"
  ],
  "learn": "Chebyshev: P(|X − μ| ≥ kσ) ≤ 1/k² = 1/9 ≈ 0.11. 0.003 is the normal tail, which needs the normality assumption."
 },
 {
  "id": "sixty-heads",
  "stage": "limits",
  "difficulty": "medium",
  "q": "A fair coin is flipped 100 times. Roughly what is the chance of 60 or more heads?",
  "choices": [
   "≈ 3%",
   "≈ 16%",
   "≈ 10%",
   "≈ 0.3%"
  ],
  "learn": "Heads ≈ N(50, 5²), so 60 is z = 2 (1.9 with the continuity correction): about 2–3%. The exact value is 2.8%."
 },
 {
  "id": "unif-sum-sd",
  "stage": "limits",
  "difficulty": "medium",
  "q": "What is the standard deviation of the sum of 100 independent Uniform(0, 1) variables?",
  "choices": [
   "≈ 2.9",
   "≈ 0.29",
   "≈ 8.3",
   "≈ 10"
  ],
  "learn": "Variances add: 100·(1/12) ≈ 8.33, so the SD is √8.33 ≈ 2.9. The sum is close to N(50, 2.9²)."
 },
 {
  "id": "poll-size",
  "stage": "limits",
  "difficulty": "medium",
  "q": "A poll should estimate a proportion near 50% within ±3 points at 95% confidence. Roughly how many respondents are needed?",
  "choices": [
   "≈ 1,070",
   "≈ 330",
   "≈ 4,270",
   "≈ 110"
  ],
  "learn": "Solve 1.96·√(0.25/n) = 0.03: n = 1.96²·0.25 / 0.03² ≈ 1,067."
 },
 {
  "id": "roulette-run",
  "stage": "limits",
  "difficulty": "hard",
  "q": "You bet $1 on red 10,000 times; each bet wins $1 with probability 18/38 and otherwise loses $1. What are the mean and SD of your net winnings?",
  "choices": [
   "Mean ≈ −$526, SD ≈ $100",
   "Mean ≈ −$526, SD ≈ $10,000",
   "Mean ≈ −$53, SD ≈ $100",
   "Mean ≈ −$526, SD ≈ $1,000"
  ],
  "learn": "Per bet the mean is −2/38 ≈ −0.053 and the SD ≈ 1. Over n bets the mean scales with n (−526) and the SD with √n (100), so you end ahead with probability ≈ 0."
 },
 {
  "id": "chebyshev-n",
  "stage": "limits",
  "difficulty": "hard",
  "q": "Using only Chebyshev's inequality, how large must n be to guarantee P(|X̄ − μ| ≥ 0.1σ) ≤ 0.05?",
  "choices": [
   "2,000",
   "385",
   "100",
   "20,000"
  ],
  "learn": "Var(X̄) = σ²/n, so the bound is (σ²/n)/(0.01σ²) = 100/n ≤ 0.05, giving n ≥ 2,000. The CLT would suggest about 385."
 },
 {
  "id": "ctr-sample",
  "stage": "limits",
  "difficulty": "hard",
  "q": "A click-through rate is about 2%. Roughly how many impressions do you need to estimate it within ±0.1 percentage point at 95% confidence?",
  "choices": [
   "≈ 75,000",
   "≈ 7,500",
   "≈ 750,000",
   "≈ 3,800"
  ],
  "learn": "Solve 1.96·√(p(1 − p)/n) = 0.001 with p = 0.02: n = 1.96²·0.0196 / 0.001² ≈ 75,300. Rare rates need large samples for tight intervals."
 },
 {
  "id": "row-sum",
  "stage": "markov",
  "difficulty": "easy",
  "q": "In a transition matrix where P[i][j] = P(next state is j | current state is i), what must each row sum to?",
  "choices": [
   "1",
   "0",
   "The number of states",
   "The stationary probability"
  ],
  "learn": "Each row is a probability distribution over next states, so it sums to 1. Columns need not."
 },
 {
  "id": "markov-property",
  "stage": "markov",
  "difficulty": "easy",
  "q": "What is the Markov property?",
  "choices": [
   "The next state depends only on the current state",
   "Every state is visited equally often over time",
   "The chain eventually stops in an absorbing state",
   "Transition probabilities shrink at every step"
  ],
  "learn": "Given the present, the future is independent of the past: P(Xₙ₊₁ | Xₙ, …, X₀) = P(Xₙ₊₁ | Xₙ)."
 },
 {
  "id": "absorbing",
  "stage": "markov",
  "difficulty": "easy",
  "q": "What makes a state of a Markov chain absorbing?",
  "choices": [
   "Its probability of staying put is 1",
   "Every other state can reach it",
   "It has the largest stationary probability",
   "The chain starts there with probability 1"
  ],
  "learn": "An absorbing state has P(i → i) = 1, so once entered it is never left."
 },
 {
  "id": "weather-2",
  "stage": "markov",
  "difficulty": "medium",
  "q": "If today is sunny, tomorrow is sunny with probability 0.8; if today is rainy, tomorrow is sunny with probability 0.4. Today is sunny. What is P(sunny in two days)?",
  "choices": [
   "0.72",
   "0.64",
   "0.8",
   "0.68"
  ],
  "learn": "Sum over tomorrow's state: 0.8·0.8 + 0.2·0.4 = 0.64 + 0.08 = 0.72, the (sunny, sunny) entry of P²."
 },
 {
  "id": "two-state-pi",
  "stage": "markov",
  "difficulty": "medium",
  "q": "Each week an active user goes dormant with probability 0.2, and a dormant user comes back with probability 0.3. In the long run, what share of users is active?",
  "choices": [
   "0.6",
   "0.4",
   "0.5",
   "0.2"
  ],
  "learn": "Balance the flows: π_active·0.2 = π_dormant·0.3 with the two summing to 1, so π_active = 0.3/(0.2 + 0.3) = 0.6."
 },
 {
  "id": "fair-ruin",
  "stage": "markov",
  "difficulty": "medium",
  "q": "You start with $3 and bet $1 on fair coin flips until you have $0 or $10. What is the chance you reach $10?",
  "choices": [
   "0.3",
   "0.5",
   "0.7",
   "0.03"
  ],
  "learn": "A fair game's wealth is a martingale, so P(reach N) = start/N = 3/10."
 },
 {
  "id": "ruin-duration",
  "stage": "markov",
  "difficulty": "medium",
  "q": "Same fair game: start with $3 and play $1 coin flips until you hit $0 or $10. What is the expected number of flips?",
  "choices": [
   "21",
   "30",
   "10",
   "7"
  ],
  "learn": "For a fair walk between 0 and N started at k, E[steps] = k·(N − k) = 3·7 = 21."
 },
 {
  "id": "return-time",
  "stage": "markov",
  "difficulty": "medium",
  "q": "In a Markov model of site navigation, users are on the Home page 25% of the time in the long run. Starting on Home, what is the expected number of clicks until the first return to Home?",
  "choices": [
   "4",
   "0.25",
   "3",
   "8"
  ],
  "learn": "Expected return time is 1/π_S = 1/0.25 = 4 for a positive recurrent chain."
 },
 {
  "id": "biased-ruin",
  "stage": "markov",
  "difficulty": "hard",
  "q": "You start with $2 and bet $1 per round, winning each round with probability 0.6, until you have $0 or $4. Roughly what is the chance you reach $4?",
  "choices": [
   "≈ 0.69",
   "0.60",
   "0.50",
   "≈ 0.84"
  ],
  "learn": "With r = q/p = 2/3: P = (1 − r²)/(1 − r⁴) = (5/9)/(65/81) = 9/13 ≈ 0.69."
 },
 {
  "id": "walk-exit",
  "stage": "markov",
  "difficulty": "hard",
  "q": "A symmetric random walk starts at 0 and steps ±1 with equal probability. What is the expected number of steps until it first reaches +3 or −3?",
  "choices": [
   "9",
   "3",
   "6",
   "27"
  ],
  "learn": "Shift to a fair walk from 3 on [0, 6]: E = k·(N − k) = 3·3 = 9, matching the general a² rule for exiting (−a, a)."
 },
 {
  "id": "three-boxes",
  "stage": "puzzles",
  "difficulty": "easy",
  "q": "A prize is in one of three boxes. You pick one; the host, who knows where it is, opens an empty box from the other two and offers a swap. What is your win probability if you swap?",
  "choices": [
   "2/3",
   "1/2",
   "1/3",
   "3/4"
  ],
  "learn": "Your first pick wins 1/3 of the time. Switching wins whenever it was wrong, which is 2/3."
 },
 {
  "id": "birthday-23",
  "stage": "puzzles",
  "difficulty": "easy",
  "q": "With 365 equally likely birthdays, what is the smallest group with a better-than-even chance that two people share one?",
  "choices": [
   "23",
   "183",
   "57",
   "366"
  ],
  "learn": "The number of pairs grows like n²/2: at 23 people there are 253 pairs and P(shared) ≈ 50.7%."
 },
 {
  "id": "wait-ht",
  "stage": "puzzles",
  "difficulty": "medium",
  "q": "What is the expected number of fair coin flips until you first see heads immediately followed by tails?",
  "choices": [
   "4",
   "6",
   "3",
   "8"
  ],
  "learn": "Wait for the first H (2 flips on average), then for the first T after it (2 more): 4. HT can't restart, unlike HH, which needs 6."
 },
 {
  "id": "all-faces",
  "stage": "puzzles",
  "difficulty": "medium",
  "q": "What is the expected number of rolls of a fair die until every face has appeared at least once?",
  "choices": [
   "≈ 14.7",
   "≈ 21.0",
   "36",
   "≈ 10.5"
  ],
  "learn": "Coupon collector: 6·(1 + ½ + ⅓ + ¼ + ⅕ + ⅙) = 6·2.45 = 14.7."
 },
 {
  "id": "ants-triangle",
  "stage": "puzzles",
  "difficulty": "medium",
  "q": "Three ants sit at the corners of a triangle and each walks along an edge in a random direction at the same speed. What is the chance that no two meet?",
  "choices": [
   "1/4",
   "1/8",
   "1/2",
   "3/4"
  ],
  "learn": "Only the two cases where all three go the same way (all clockwise or all counter-clockwise) avoid a collision: 2/8."
 },
 {
  "id": "stick-triangle",
  "stage": "puzzles",
  "difficulty": "medium",
  "q": "A stick is broken at two independent, uniformly random points. What is the probability the three pieces can form a triangle?",
  "choices": [
   "1/4",
   "1/2",
   "1/3",
   "1/8"
  ],
  "learn": "A triangle needs every piece shorter than half; in the unit square of break points that region has area 1/4."
 },
 {
  "id": "two-sided-cards",
  "stage": "puzzles",
  "difficulty": "medium",
  "q": "One card is red on both sides, one is blue on both sides, and one is red on one side and blue on the other. You draw a card at random and see a red face. What is the chance the other side is red?",
  "choices": [
   "2/3",
   "1/2",
   "1/3",
   "3/4"
  ],
  "learn": "Count faces, not cards: of the three red faces, two belong to the red–red card."
 },
 {
  "id": "wait-hth",
  "stage": "puzzles",
  "difficulty": "hard",
  "q": "What is the expected number of fair coin flips until the pattern heads, tails, heads first appears?",
  "choices": [
   "10",
   "8",
   "6",
   "14"
  ],
  "learn": "Self-overlap adds time: E = 2³ + 2¹ = 10 because HTH ends with its own prefix H. HHT has no overlap and needs 8; HHH needs 14."
 },
 {
  "id": "shared-month",
  "stage": "puzzles",
  "difficulty": "hard",
  "q": "Four people each have a birth month chosen uniformly from 12. What is the probability that at least two share a month?",
  "choices": [
   "≈ 0.43",
   "≈ 0.50",
   "≈ 0.33",
   "≈ 0.57"
  ],
  "learn": "Complement: 1 − (12·11·10·9)/12⁴ = 1 − 11,880/20,736 ≈ 0.43."
 },
 {
  "id": "semicircle-3",
  "stage": "puzzles",
  "difficulty": "hard",
  "q": "Three points are placed independently and uniformly on a circle. What is the probability that all three lie in some semicircle?",
  "choices": [
   "3/4",
   "1/2",
   "1/4",
   "2/3"
  ],
  "learn": "For each point, the others fall in the semicircle clockwise from it with probability ¼, and these 3 events are disjoint: 3·¼ = 3/4."
 }
];
