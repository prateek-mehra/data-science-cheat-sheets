# Data Science Cheat Sheets

![Sheets](https://img.shields.io/badge/cheat%20sheets-14-0b67b2)
![HTML](https://img.shields.io/badge/built%20with-plain%20HTML%20%2B%20CSS-e34f26?logo=html5&logoColor=white)
![No build](https://img.shields.io/badge/build%20step-none-2ea44f)
![Printable](https://img.shields.io/badge/printable-yes-6f42c1)

Small, printable HTML pages covering the fundamentals of data science and ML interviews.
Every sheet uses the same plain, single-column layout of collapsible cards, ordered from fundamentals to advanced.
Open [`index.html`](index.html) in a browser to browse everything, or jump straight to a sheet below.

<p align="center"><img src="assets/previews/index.jpg" alt="Cheat sheet index" width="720"></p>

## Map of the sheets

The sheets are grouped by interview stage, the same way the index page groups them.

```mermaid
mindmap
  root((Cheat sheets))
    Python fundamentals
      Overview
      Python rapid fire quiz
    Coding round
      Python DSA
      NumPy
      Pandas
      ML pipeline: EDA to model
      Pandas rapid fire quiz
      Data Science Framework practice
    SQL
      Overview
    ML fundamentals
      Probability
      Statistics
      ML optimizers
      ML losses
      ML breadth quiz
      Probability quiz
      Statistics quiz
    Deep learning
      PyTorch
      YOLO architecture
      YOLO evolution timeline
      ML depth quiz
    System design round
      System design
    Quiz reports
      Python MCQ quiz reports
      Python rapid fire quiz reports
      Pandas quiz reports
      ML breadth, ML depth, probability and statistics quiz reports
```

## Sheets

| Stage | Sheet | What it covers |
| --- | --- | --- |
| 🐍 Python fundamentals | [Python fundamentals](sheets/python-fundamentals.html) | Python fundamentals overview |
| 🐍 Python fundamentals | [Python rapid fire quiz](quizzes/python-rapid-fire-quiz.html) | Timed quiz drawing from 163 questions: read a snippet and type what it prints (or write one line), from types and strings to closures, classes, generators and exceptions |
| 🧩 Coding round | [Python DSA](sheets/python-dsa-data-structures-cheatsheet.html) | Quick syntax, common moves and interview traps |
| 🧩 Coding round | [NumPy](sheets/numpy-basics-cheatsheet.html) | Creating, reshaping, indexing, math and combining arrays |
| 🧩 Coding round | [Pandas](sheets/pandas-cheatsheet.html) | Data wrangling syntax by stage: value counts, dates and times, map, pivot table, melt, concat, groupby, rolling means |
| 🧩 Coding round | [ML pipeline](sheets/ml-pipeline-cheatsheet.html) | Timed EDA → preprocess → model round: lines to remember |
| 🧩 Coding round | [Pandas rapid fire quiz](quizzes/pandas-rapid-fire-quiz.html) | Timed quiz drawing from 200 questions: type one line of pandas per question, from loading data to exporting it |
| 🗄️ SQL | [SQL](sheets/sql-cheatsheet.html) | `CASE WHEN`, joins, grouping, clause order, CTEs, window functions |
| 📐 ML fundamentals | [Probability](sheets/probability-cheatsheet.html) | Conditional probability, Bayes theorem, random variables |
| 📐 ML fundamentals | [Statistics](sheets/statistics-cheatsheet.html) | Descriptive stats, distributions, CLT, confidence intervals, hypothesis tests, A/B sample size |
| 📐 ML fundamentals | [ML optimizers](sheets/ml-optimizers-cheatsheet.html) | Core formulas, what each optimizer adds, and when it appeared |
| 📐 ML fundamentals | [ML losses](sheets/ml-losses-cheatsheet.html) | Picking a loss for the task, target structure and errors you care about |
| 📐 ML fundamentals | [ML breadth quiz](quizzes/ml-breadth-quiz.html) | Timed multiple-choice quiz from 100 questions: probability, statistics, linear models, trees, SVM/k-NN, clustering, metrics, validation, optimizers, DL basics |
| 📐 ML fundamentals | [Probability quiz](quizzes/probability-quiz.html) | Timed multiple-choice quiz from 100 questions: counting, Bayes, distributions, expectation, CLT, Markov chains and classic interview puzzles |
| 📐 ML fundamentals | [Statistics quiz](quizzes/statistics-quiz.html) | Timed multiple-choice quiz from 100 questions: estimation, intervals, hypothesis tests, A/B experiments, regression, multiple testing, bootstrap |
| 🧠 Deep learning | [PyTorch](sheets/pytorch-cheatsheet.html) | Update rule, batch vs mini-batch, training loop, a small CNN |
| 🧠 Deep learning | [YOLO architecture](sheets/yolo-architecture-cheatsheet.html) | Major architectural shifts from YOLOv1 to YOLO26 |
| 🧠 Deep learning | [YOLO evolution](sheets/yolo-architecture-evolution.html) | Interactive YOLO architecture timeline |
| 🧠 Deep learning | [ML depth quiz](quizzes/ml-depth-quiz.html) | Timed multiple-choice quiz from 100 questions: PyTorch, CNNs, CV training and face verification, detection, quantization, OCR/VLMs, transformers, LLM tuning and inference, RAG |
| 🏗️ System design round | [System design](sheets/system-design-cheatsheet.html) | Requirements, scaling, storage, reliability and trade-offs |
| 📝 Quiz reports | [Quiz reports](quizzes/quiz-reports.html) | Python MCQ quiz history with strengths and weaknesses |
| 📝 Quiz reports | [Python rapid fire reports](quizzes/python-quiz-reports.html) | Python Rapid Fire round history with strengths, weaknesses and learnings |
| 📝 Quiz reports | [Pandas quiz reports](quizzes/pandas-quiz-reports.html) | Pandas Rapid Fire round history with strengths, weaknesses and learnings |
| 📝 Quiz reports | [ML breadth](quizzes/ml-breadth-quiz-reports.html) · [ML depth](quizzes/ml-depth-quiz-reports.html) · [Probability](quizzes/probability-quiz-reports.html) · [Statistics](quizzes/statistics-quiz-reports.html) reports | Multiple-choice round history with strengths, weaknesses and learnings |

## Previews

<table>
  <tr>
    <td align="center"><a href="sheets/yolo-architecture-evolution.html"><img src="assets/previews/yolo-architecture-evolution.jpg" width="360" alt="YOLO evolution"></a><br><sub>YOLO evolution</sub></td>
    <td align="center"><a href="sheets/ml-pipeline-cheatsheet.html"><img src="assets/previews/ml-pipeline-cheatsheet.jpg" width="360" alt="ML pipeline"></a><br><sub>ML pipeline</sub></td>
  </tr>
  <tr>
    <td align="center"><a href="sheets/ml-optimizers-cheatsheet.html"><img src="assets/previews/ml-optimizers-cheatsheet.jpg" width="360" alt="ML optimizers"></a><br><sub>ML optimizers</sub></td>
    <td align="center"><a href="sheets/pytorch-cheatsheet.html"><img src="assets/previews/pytorch-cheatsheet.jpg" width="360" alt="PyTorch"></a><br><sub>PyTorch</sub></td>
  </tr>
</table>

<details>
<summary>More previews</summary>

| | |
| --- | --- |
| <img src="assets/previews/python-fundamentals.jpg" width="360" alt="Python fundamentals"><br><sub>Python fundamentals</sub> | <img src="assets/previews/python-dsa-data-structures-cheatsheet.jpg" width="360" alt="Python DSA"><br><sub>Python DSA</sub> |
| <img src="assets/previews/numpy-basics-cheatsheet.jpg" width="360" alt="NumPy"><br><sub>NumPy</sub> | <img src="assets/previews/sql-cheatsheet.jpg" width="360" alt="SQL"><br><sub>SQL</sub> |
| <img src="assets/previews/probability-cheatsheet.jpg" width="360" alt="Probability"><br><sub>Probability</sub> | <img src="assets/previews/ml-losses-cheatsheet.jpg" width="360" alt="ML losses"><br><sub>ML losses</sub> |
| <img src="assets/previews/yolo-architecture-cheatsheet.jpg" width="360" alt="YOLO architecture"><br><sub>YOLO architecture</sub> | <img src="assets/previews/system-design-cheatsheet.jpg" width="360" alt="System design"><br><sub>System design</sub> |
| <img src="assets/previews/quiz-reports.jpg" width="360" alt="Quiz reports"><br><sub>Quiz reports</sub> | <img src="assets/previews/statistics-cheatsheet.jpg" width="360" alt="Statistics"><br><sub>Statistics</sub> |
| <img src="assets/previews/pandas-cheatsheet.jpg" width="360" alt="Pandas"><br><sub>Pandas</sub> | |

</details>

## Repository layout

```text
.
├── index.html          # entry point: grouped index of every sheet
├── sheets/             # one self-contained HTML page per topic
├── quizzes/            # interactive quizzes, quiz history and per-quiz reports
├── tools/              # quiz_server.py saves quiz rounds into the repo; check_python_bank.py verifies the Python bank
├── assets/
│   ├── images/         # figures embedded in the sheets
│   └── previews/       # screenshots used in this README
├── AGENTS.md           # maintenance rules for quizzes and reports
└── README.md
```

## Rapid fire quizzes (Python and Pandas)

Start the local save server, then play. Every finished round is written into the repo (`quizzes/python-rounds.js` or `quizzes/pandas-rounds.js`) and appears on the [Python](quizzes/python-quiz-reports.html) or [Pandas](quizzes/pandas-quiz-reports.html) reports page as a full report.

```bash
python3 tools/quiz_server.py --open
```

It needs only the Python standard library, listens on `localhost:8000` (`--port` to change), and stops with Ctrl+C. Open http://localhost:8000/quizzes/python-rapid-fire-quiz.html for the Python quiz. Commit the `*-rounds.js` files to keep the reports in git. After editing the Python bank, run `python3 tools/check_python_bank.py`: it executes every snippet and checks the stored answers.

## Sheet format

- **Layout:** copy the `<style>` block of an existing sheet, such as [`sql-cheatsheet.html`](sheets/sql-cheatsheet.html). It gives one 900px column of bordered cards with plain headings, no colored header bars and no section numbers.
- **Cards:** each topic is a `<section>` holding a `<details class="card">`, with the card title as the `<h2>` inside `<summary>`. Cards start collapsed and open automatically when printing.
- **Order:** arrange cards as a learning path, from fundamentals to advanced, then gotchas or a recap at the end. [`ml-pipeline-cheatsheet.html`](sheets/ml-pipeline-cheatsheet.html) is the model.
- **Links:** a sheet links only back to the index (`← Back to cheat sheets`), never to other sheets. Every sheet is reached from [`index.html`](index.html).
- **Code:** one statement per line. Put intermediate results in named variables instead of chaining calls, and add a short comment where a step isn't obvious.
- **Formulas:** write LaTeX between `\(...\)` (inline) or `\[...\]` (display). MathJax renders it.

## Adding a sheet

1. Create `sheets/<topic>-cheatsheet.html` following the format above. Put images in `assets/images/` (referenced as `../assets/images/...`).
2. Add it to the right stage in [`index.html`](index.html) as `sheets/<topic>-cheatsheet.html`.
3. Add a row to the table above, a node to the map, and a preview screenshot (1100×700, first card open) in `assets/previews/`.
4. Add `<script src="../assets/card-link.js"></script>` before `</body>`, then run `python3 tools/build_search_index.py` so the sheet shows up in search. Run it after editing a sheet too.
