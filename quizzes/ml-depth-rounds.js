// ML Depth Quiz rounds, written by tools/quiz_server.py when a round ends.
// quizzes/ml-depth-quiz-reports.html builds a report card for each entry. Do not edit by hand.
window.ML_DEPTH_ROUNDS = [
 {
  "uid": "1797937995444-5nqlei",
  "date": "2026-12-22T11:13:15.444Z",
  "round": "Lightning 5",
  "score": 3,
  "duration": 130,
  "limits": {
   "easy": 20,
   "medium": 35,
   "hard": 60
  },
  "items": [
   {
    "id": "ivf-probes",
    "stage": "retrieval",
    "difficulty": "medium",
    "question": "In an IVFFlat index, what does increasing probes (nprobe) do?",
    "code": "",
    "choices": [
     "Lowers recall but makes queries faster",
     "Searches more lists: higher recall, slower queries",
     "Compresses vectors to use less memory",
     "Builds more lists when the index is created"
    ],
    "picked": "Searches more lists: higher recall, slower queries",
    "answer": "Searches more lists: higher recall, slower queries",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Vectors are bucketed by their nearest k-means centroid. A query scans only the closest `probes` lists, so recall depends on how many.",
    "secs": 9,
    "limit": 35
   },
   {
    "id": "paged-attn",
    "stage": "inference",
    "difficulty": "hard",
    "question": "What does PagedAttention (vLLM) mainly fix?",
    "code": "",
    "choices": [
     "KV-cache fragmentation, using fixed-size blocks",
     "Slow tokenization of very long prompts",
     "Weight quantization error at low bit widths",
     "Accuracy loss in long-context attention"
    ],
    "picked": "",
    "answer": "KV-cache fragmentation, using fixed-size blocks",
    "status": "skip",
    "endedBy": "skip",
    "learn": "Pre-allocating the maximum length wastes most of the KV memory. Paging allows near-zero waste and prefix sharing between requests.",
    "secs": 15,
    "limit": 60
   },
   {
    "id": "int8-size",
    "stage": "deploy",
    "difficulty": "easy",
    "question": "Roughly how much smaller does a model get when fp32 weights are quantized to int8?",
    "code": "",
    "choices": [
     "2×",
     "32×",
     "8×",
     "4×"
    ],
    "picked": "4×",
    "answer": "4×",
    "status": "correct",
    "endedBy": "answer",
    "learn": "32 bits → 8 bits per weight. A small amount of overhead for scales and zero-points remains.",
    "secs": 19,
    "limit": 20
   },
   {
    "id": "precision-op",
    "stage": "detection",
    "difficulty": "medium",
    "question": "A detector flags staff for spoofing attendance. A false flag accuses an honest employee; misses can still be caught by later checks. How should you set its threshold?",
    "code": "",
    "choices": [
     "At the threshold that maximizes F1 on validation data",
     "At 0.5, since the classes are balanced in training",
     "At the threshold that maximizes recall on validation data",
     "At a very high-precision point; later layers recover recall"
    ],
    "picked": "At a very high-precision point; later layers recover recall",
    "answer": "At a very high-precision point; later layers recover recall",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Choose the operating point from the cost of each error. When false positives destroy trust, aim for near-100% precision and get recall from defence in depth or human review.",
    "secs": 28,
    "limit": 35
   },
   {
    "id": "dpo",
    "stage": "llm-training",
    "difficulty": "medium",
    "question": "How does DPO differ from PPO-based RLHF?",
    "code": "",
    "choices": [
     "It only works for vision models, not language models",
     "It trains a separate value network alongside the policy",
     "It fits preference pairs directly, with no reward model",
     "It needs far more human labels to reach the same quality"
    ],
    "picked": "",
    "answer": "It fits preference pairs directly, with no reward model",
    "status": "skip",
    "endedBy": "skip",
    "learn": "DPO's loss is a logistic loss on the log-ratio of policy to reference for the chosen and rejected responses. The KL constraint is implicit.",
    "secs": 12,
    "limit": 35
   }
  ]
 }
];
