#!/usr/bin/env python3
"""Checks the multiple-choice quiz banks (ML breadth, ML depth, Probability, Statistics).

    python3 tools/check_mcq_banks.py            # all banks
    python3 tools/check_mcq_banks.py probability

For each bank it checks: the file parses, ids are unique, every entry has the required fields,
exactly four distinct choices (choices[0] is the correct one; the quiz shuffles them), a known stage
and difficulty, the 25% easy / 50% medium / 25% hard mix, and an even spread over stages. It also
warns when the correct answer is too often the longest choice, which gives answers away.
"""
import collections
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BANKS = {
    "ml-breadth": ("ML_BREADTH_BANK", ["probability", "statistics", "linear", "trees", "classic", "unsupervised",
                                       "metrics", "validation", "optimization", "deep-learning"]),
    "ml-depth": ("ML_DEPTH_BANK", ["pytorch", "cnn", "cv-training", "detection", "deploy", "ocr-vlm",
                                   "transformers", "llm-training", "inference", "retrieval"]),
    "probability": ("PROBABILITY_BANK", ["counting", "rules", "conditional", "expectation", "discrete",
                                         "continuous", "joint", "limits", "markov", "puzzles"]),
    "statistics": ("STATISTICS_BANK", ["descriptive", "sampling", "estimation", "intervals", "testing",
                                       "tests", "experiments", "regression", "multiple-testing", "bayes-resampling"]),
}
MIX = {"easy": 0.25, "medium": 0.50, "hard": 0.25}
REQUIRED = ("id", "stage", "difficulty", "q", "choices", "learn")
LONGEST_LIMIT = 0.40


def load(name):
    var = BANKS[name][0]
    path = os.path.join(ROOT, "quizzes", name + "-question-bank.js")
    text = open(path, encoding="utf-8").read()
    marker = "window.%s =" % var
    body = text[text.index(marker) + len(marker):].strip().rstrip(";")
    return json.loads(body)


def check(name):
    stages = BANKS[name][1]
    problems, warnings = [], []
    try:
        bank = load(name)
    except Exception as e:  # missing file or bad JSON
        return ["cannot load: %s" % e], [], 0
    for dup, n in collections.Counter(q.get("id") for q in bank).items():
        if n > 1:
            problems.append("duplicate id %r" % dup)
    longest = 0
    for q in bank:
        qid = q.get("id", "?")
        for k in REQUIRED:
            if not q.get(k):
                problems.append("%s: missing %s" % (qid, k))
        if q.get("stage") not in stages:
            problems.append("%s: unknown stage %r" % (qid, q.get("stage")))
        if q.get("difficulty") not in MIX:
            problems.append("%s: unknown difficulty %r" % (qid, q.get("difficulty")))
        ch = q.get("choices") or []
        if len(ch) != 4 or len(set(c.strip().lower() for c in ch)) != 4:
            problems.append("%s: needs exactly 4 distinct choices" % qid)
        if any(c.lower().startswith(("all of", "none of", "both ")) for c in ch):
            problems.append("%s: choices are shuffled, so avoid 'all/none of the above' or 'both'" % qid)
        if len(ch) == 4 and len(ch[0]) > max(len(c) for c in ch[1:]) * 1.25 and len(ch[0]) > 20:
            longest += 1
    n = len(bank)
    diff = collections.Counter(q.get("difficulty") for q in bank)
    for d, share in MIX.items():
        if abs(diff[d] - share * n) > max(1, 0.02 * n):
            problems.append("difficulty mix: %d %s of %d (want about %d)" % (diff[d], d, n, share * n))
    st = collections.Counter(q.get("stage") for q in bank)
    if st and max(st.values()) - min(st.get(s, 0) for s in stages) > 3:
        warnings.append("uneven stages: %s" % dict(st))
    if n and longest / n > LONGEST_LIMIT:
        warnings.append("correct answer is clearly the longest in %d of %d questions; lengthen distractors" % (longest, n))
    return problems, warnings, n


def main():
    names = sys.argv[1:] or list(BANKS)
    failed = False
    for name in names:
        problems, warnings, n = check(name)
        print("%s: %d questions, %s" % (name, n, "OK" if not problems else "%d problem(s)" % len(problems)))
        for p in problems:
            print("  ERROR", p)
        for w in warnings:
            print("  warn ", w)
        failed |= bool(problems)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
