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
 },
 {
  "uid": "1798695445076-5891pn",
  "date": "2026-12-31T05:37:25.076Z",
  "round": "Quick 10",
  "score": 4,
  "duration": 330,
  "limits": {
   "easy": 20,
   "medium": 35,
   "hard": 60
  },
  "items": [
   {
    "id": "cross-encoder",
    "stage": "retrieval",
    "difficulty": "hard",
    "question": "Cross-encoder rerankers beat bi-encoders on accuracy, so why are they only run on the top-k?",
    "code": "",
    "choices": [
     "Each query–doc pair needs its own forward pass",
     "They can't handle queries over a few words",
     "They are less accurate on longer documents",
     "They need GPUs that most servers don't have"
    ],
    "picked": "",
    "answer": "Each query–doc pair needs its own forward pass",
    "status": "skip",
    "endedBy": "skip",
    "learn": "Bi-encoders precompute document vectors for fast ANN search; a cross-encoder attends jointly over query and document. Retrieve broadly, then rerank around 50–100.",
    "secs": 27,
    "limit": 60
   },
   {
    "id": "clip-zeroshot",
    "stage": "ocr-vlm",
    "difficulty": "medium",
    "question": "How does CLIP do zero-shot classification?",
    "code": "",
    "choices": [
     "Picks the class prompt closest to the image embedding",
     "Fine-tunes a new head on a few labelled examples",
     "Clusters the images and names each cluster",
     "Reads the class name from the image using OCR"
    ],
    "picked": "Picks the class prompt closest to the image embedding",
    "answer": "Picks the class prompt closest to the image embedding",
    "status": "correct",
    "endedBy": "answer",
    "learn": "Embed 'a photo of a {class}' for each class and take the highest cosine similarity. Prompt ensembling helps.",
    "secs": 28,
    "limit": 35
   },
   {
    "id": "ear-blink",
    "stage": "cv-training",
    "difficulty": "easy",
    "question": "A liveness check uses the eye aspect ratio (EAR) from six eye landmarks. What signals a blink?",
    "code": "",
    "choices": [
     "EAR rises sharply above its open-eye value for one frame",
     "The face embedding distance spikes between two frames",
     "EAR dips below a threshold for a few frames, then recovers",
     "The head turns past a set yaw angle and back again"
    ],
    "picked": "EAR dips below a threshold for a few frames, then recovers",
    "answer": "EAR dips below a threshold for a few frames, then recovers",
    "status": "correct",
    "endedBy": "answer",
    "learn": "EAR = vertical eye distances / horizontal distance, and it collapses when the eye closes. A printed photo can't blink, but a phone replay can, so pair it with a phone/screen detector.",
    "secs": 10,
    "limit": 20
   },
   {
    "id": "bert-vs-gpt",
    "stage": "transformers",
    "difficulty": "medium",
    "question": "How do the pretraining objectives of BERT and GPT differ?",
    "code": "",
    "choices": [
     "Each is trained contrastively on sentence pairs",
     "BERT predicts the next token; GPT predicts masked ones",
     "Each is trained only on next-token prediction",
     "BERT predicts masked tokens; GPT predicts the next one"
    ],
    "picked": "BERT predicts masked tokens; GPT predicts the next one",
    "answer": "BERT predicts masked tokens; GPT predicts the next one",
    "status": "correct",
    "endedBy": "answer",
    "learn": "BERT is an encoder with bidirectional attention, good for understanding tasks. GPT is a causal decoder, good for generation.",
    "secs": 10,
    "limit": 35
   },
   {
    "id": "dilation",
    "stage": "cnn",
    "difficulty": "hard",
    "question": "A 3×3 convolution with dilation 2 covers what extent, with how many weights?",
    "code": "",
    "choices": [
     "3×3 extent, 18 weights",
     "6×6 extent, 36 weights",
     "9×9 extent, 9 weights",
     "5×5 extent, 9 weights"
    ],
    "picked": "",
    "answer": "5×5 extent, 9 weights",
    "status": "skip",
    "endedBy": "skip",
    "learn": "Effective size = K + (K − 1)(d − 1) = 3 + 2 = 5. Dilation widens context without adding parameters or downsampling (used in DeepLab).",
    "secs": 32,
    "limit": 60
   },
   {
    "id": "coco-map",
    "stage": "detection",
    "difficulty": "medium",
    "question": "COCO's mAP@0.5:0.95 averages AP over what?",
    "code": "",
    "choices": [
     "Input image sizes from 50% to 95% scale",
     "A single IoU threshold of 0.5 for every class",
     "IoU thresholds 0.5 to 0.95 in steps of 0.05",
     "Confidence thresholds from 0.5 to 0.95"
    ],
    "picked": "",
    "answer": "IoU thresholds 0.5 to 0.95 in steps of 0.05",
    "status": "skip",
    "endedBy": "timeout",
    "learn": "It averages across ten IoU thresholds and all classes, so it rewards precise localization, unlike mAP@0.5.",
    "secs": 35,
    "limit": 35
   },
   {
    "id": "openvino",
    "stage": "deploy",
    "difficulty": "easy",
    "question": "Which inference runtime is built for Intel CPUs and integrated GPUs?",
    "code": "",
    "choices": [
     "TFLite's GPU delegate",
     "TensorRT",
     "OpenVINO",
     "Core ML"
    ],
    "picked": "OpenVINO",
    "answer": "OpenVINO",
    "status": "correct",
    "endedBy": "answer",
    "learn": "OpenVINO compiles models to its IR and runs them (including INT8) on Intel hardware. TensorRT targets NVIDIA GPUs and Core ML targets Apple devices.",
    "secs": 5,
    "limit": 20
   },
   {
    "id": "perplexity",
    "stage": "inference",
    "difficulty": "hard",
    "question": "A language model has perplexity 10 on a test set. What does that mean?",
    "code": "",
    "choices": [
     "Its average loss per token is exactly 10 nats",
     "Mean per-token cross-entropy is ln 10, like a 10-way guess",
     "It predicts exactly 10% of the test tokens correctly",
     "It makes a mistake on about 10 tokens per sentence"
    ],
    "picked": "Its average loss per token is exactly 10 nats",
    "answer": "Mean per-token cross-entropy is ln 10, like a 10-way guess",
    "status": "wrong",
    "endedBy": "answer",
    "learn": "PPL = exp(mean NLL). It is only comparable between models that use the same tokenizer and test set.",
    "secs": 9,
    "limit": 60
   },
   {
    "id": "detach",
    "stage": "pytorch",
    "difficulty": "medium",
    "question": "What does tensor.detach() return?",
    "code": "",
    "choices": [
     "The gradient accumulated for this tensor",
     "The same data, cut off from the autograd graph",
     "A copy of the tensor with requires_grad=True",
     "A deep copy of the tensor, moved to the CPU"
    ],
    "picked": "",
    "answer": "The same data, cut off from the autograd graph",
    "status": "skip",
    "endedBy": "skip",
    "learn": "detach shares storage (no copy), so in-place edits show up in both. Use .detach().cpu().numpy() for logging.",
    "secs": 8,
    "limit": 35
   },
   {
    "id": "dpo",
    "stage": "llm-training",
    "difficulty": "medium",
    "question": "How does DPO differ from PPO-based RLHF?",
    "code": "",
    "choices": [
     "It trains a separate value network alongside the policy",
     "It needs far more human labels to reach the same quality",
     "It fits preference pairs directly, with no reward model",
     "It only works for vision models, not language models"
    ],
    "picked": "It fits preference pairs directly, with no reward model",
    "answer": "It fits preference pairs directly, with no reward model",
    "status": "correct",
    "endedBy": "answer",
    "learn": "DPO's loss is a logistic loss on the log-ratio of policy to reference for the chosen and rejected responses. The KL constraint is implicit.",
    "secs": 16,
    "limit": 35
   }
  ]
 }
];
