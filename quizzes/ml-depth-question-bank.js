/* ML Depth question bank, loaded by ml-depth-quiz.html (shared engine: mcq-quiz.js).

   Each entry: { id, stage, difficulty, q, code?, choices, learn }
   - stage and difficulty are internal: they drive sampling and the timer and are never shown.
   - choices: exactly four. choices[0] is the correct answer; the quiz shuffles the order on screen.
     Keep distractors plausible and about as long as the answer. No "all/none of the above".
   - code: optional snippet shown under the question.
   - learn: one or two sentences explaining the concept, shown after answering and in the report.
   Run `python3 tools/check_mcq_banks.py ml-depth` after editing.
   Keep the mix at about 25% easy / 50% medium / 25% hard and the stages roughly even; banks may grow (see AGENTS.md). */
window.ML_DEPTH_BANK =
[
 {
  "id": "zero-grad",
  "stage": "pytorch",
  "difficulty": "easy",
  "q": "Why do training loops call optimizer.zero_grad() every step?",
  "choices": [
   "PyTorch adds new gradients onto .grad",
   "It resets the weights to their init values",
   "It sets the learning rate for the step",
   "It frees the GPU memory used by the batch"
  ],
  "learn": "backward() accumulates into .grad by default. That's handy for gradient accumulation, but you must clear it between steps."
 },
 {
  "id": "eval-mode",
  "stage": "pytorch",
  "difficulty": "easy",
  "q": "What does model.eval() change?",
  "choices": [
   "Dropout and batch norm switch to inference mode",
   "Autograd stops recording operations",
   "The model's weights move to the CPU",
   "Every parameter is frozen against updates"
  ],
  "learn": "eval() only flips module behaviour. Use torch.no_grad() (or inference_mode) as well to skip building the graph."
 },
 {
  "id": "no-grad",
  "stage": "pytorch",
  "difficulty": "easy",
  "q": "What is torch.no_grad() used for?",
  "choices": [
   "Skipping graph building to save memory and time",
   "Putting dropout layers into evaluation mode",
   "Zeroing the gradients held by the optimizer",
   "Detaching the model from its optimizer"
  ],
  "learn": "Inside no_grad, results have requires_grad=False and no activations are kept for backward."
 },
 {
  "id": "conv-shape",
  "stage": "pytorch",
  "difficulty": "medium",
  "q": "What does this print?",
  "code": "x = torch.randn(8, 3, 32, 32)\nconv = nn.Conv2d(3, 16, kernel_size=3, padding=1)\nprint(conv(x).shape)",
  "choices": [
   "torch.Size([8, 16, 32, 32])",
   "torch.Size([8, 16, 30, 30])",
   "torch.Size([8, 3, 32, 32])",
   "torch.Size([16, 8, 32, 32])"
  ],
  "learn": "Layout is N, C, H, W. With kernel 3, stride 1 and padding 1 the spatial size is unchanged, and channels become out_channels."
 },
 {
  "id": "ce-logits",
  "stage": "pytorch",
  "difficulty": "medium",
  "q": "What inputs does nn.CrossEntropyLoss expect?",
  "choices": [
   "Raw logits and integer class indices",
   "Softmax probabilities and class indices",
   "Sigmoid outputs and one-hot targets",
   "Log-probabilities and one-hot targets"
  ],
  "learn": "It applies log_softmax internally, so a softmax beforehand double-squashes. Recent versions also accept class probabilities as targets."
 },
 {
  "id": "view-contig",
  "stage": "pytorch",
  "difficulty": "medium",
  "q": "x.view(-1) raises an error right after x = x.transpose(0, 1). Why?",
  "choices": [
   "The transposed tensor isn't contiguous in memory",
   "view only works on tensors stored on the CPU",
   "transpose already flattened the tensor",
   "view requires a floating-point dtype"
  ],
  "learn": "transpose changes strides, not memory layout. Use .reshape(), which copies if needed, or .contiguous().view()."
 },
 {
  "id": "detach",
  "stage": "pytorch",
  "difficulty": "medium",
  "q": "What does tensor.detach() return?",
  "choices": [
   "The same data, cut off from the autograd graph",
   "A deep copy of the tensor, moved to the CPU",
   "A copy of the tensor with requires_grad=True",
   "The gradient accumulated for this tensor"
  ],
  "learn": "detach shares storage (no copy), so in-place edits show up in both. Use .detach().cpu().numpy() for logging."
 },
 {
  "id": "num-workers",
  "stage": "pytorch",
  "difficulty": "medium",
  "q": "What does setting num_workers > 0 on a DataLoader do?",
  "choices": [
   "Loads batches in parallel worker processes",
   "Splits the model across several GPUs",
   "Turns on shuffling of the dataset",
   "Multiplies the effective batch size"
  ],
  "learn": "Workers run __getitem__ and collate while the GPU computes. pin_memory=True speeds host-to-GPU copies."
 },
 {
  "id": "grad-accum",
  "stage": "pytorch",
  "difficulty": "hard",
  "q": "Memory caps the batch at 8, but you want the effect of a batch of 32. What do you do?",
  "choices": [
   "Run 4 backward passes on loss/4, then step once",
   "Keep batch 8 and divide the learning rate by 4",
   "Use 4 DataLoaders and concatenate their outputs",
   "Call optimizer.step() 4 times on every batch"
  ],
  "learn": "Gradients add up across backward calls. Scale each loss by 1/accum_steps, step, then zero_grad. BatchNorm still sees batches of 8."
 },
 {
  "id": "grad-scaler",
  "stage": "pytorch",
  "difficulty": "hard",
  "q": "Why use a GradScaler in fp16 mixed-precision training?",
  "choices": [
   "It scales the loss so small gradients don't underflow",
   "It scales the learning rate with the batch size",
   "It converts the weights to int8 before each step",
   "It clips any gradient whose norm is too large"
  ],
  "learn": "fp16 can't represent very small values. The scaler multiplies the loss, unscales before the step, and skips steps that produced inf/NaN. bf16 usually doesn't need it."
 },
 {
  "id": "conv-out-28",
  "stage": "cnn",
  "difficulty": "easy",
  "q": "A 32×32 input goes through a 5×5 conv with stride 1 and no padding. What is the output's spatial size?",
  "choices": [
   "28×28",
   "32×32",
   "27×27",
   "30×30"
  ],
  "learn": "Output = (W − K + 2P) / S + 1 = (32 − 5) / 1 + 1 = 28."
 },
 {
  "id": "maxpool",
  "stage": "cnn",
  "difficulty": "easy",
  "q": "What does max pooling mainly provide?",
  "choices": [
   "Downsampling and some shift tolerance, with no weights",
   "Learned features that adapt during training",
   "A nonlinearity that replaces the ReLU layers",
   "Normalization of activations across the batch"
  ],
  "learn": "Pooling has no parameters. Many modern nets use strided convolutions for downsampling instead."
 },
 {
  "id": "conv-params",
  "stage": "cnn",
  "difficulty": "medium",
  "q": "How many parameters does a Conv2d with 64 input channels, 128 output channels, a 3×3 kernel and a bias have?",
  "choices": [
   "73,856",
   "73,728",
   "1,152",
   "9,216"
  ],
  "learn": "Weights = 128 · 64 · 3 · 3 = 73,728, plus 128 biases = 73,856. The count doesn't depend on image size."
 },
 {
  "id": "receptive",
  "stage": "cnn",
  "difficulty": "medium",
  "q": "What is the receptive field of two stacked 3×3 convolutions with stride 1?",
  "choices": [
   "5×5",
   "6×6",
   "9×9",
   "3×3"
  ],
  "learn": "Each extra 3×3 layer adds 2. Two 3×3 layers see 5×5 with 18 weights per channel pair, versus 25 for a single 5×5 (VGG's argument)."
 },
 {
  "id": "one-by-one",
  "stage": "cnn",
  "difficulty": "medium",
  "q": "What does a 1×1 convolution do?",
  "choices": [
   "Mixes channels at each pixel, e.g. to change the channel count",
   "Blurs the image slightly with a single-pixel kernel",
   "Leaves the input unchanged, since the kernel is one pixel",
   "Downsamples the feature map to half its height and width"
  ],
  "learn": "It's a per-pixel linear layer over channels. Bottleneck blocks (ResNet, Inception) use it to shrink and expand channels cheaply."
 },
 {
  "id": "depthwise",
  "stage": "cnn",
  "difficulty": "medium",
  "q": "How does a depthwise separable convolution (as in MobileNet) save compute?",
  "choices": [
   "Per-channel spatial conv, then a 1×1 conv to mix channels",
   "Larger strides in every layer to shrink the maps faster",
   "Removing the nonlinearities between convolution layers",
   "Quantizing the convolution weights to 8-bit integers"
  ],
  "learn": "Cost drops from K²·C_in·C_out to K²·C_in + C_in·C_out per pixel, about 8–9× fewer FLOPs for 3×3 kernels."
 },
 {
  "id": "stem-out",
  "stage": "cnn",
  "difficulty": "medium",
  "q": "A 224×224 input goes through a 7×7 conv with stride 2 and padding 3. What is the output size?",
  "choices": [
   "112×112",
   "109×109",
   "111×111",
   "224×224"
  ],
  "learn": "⌊(224 + 2·3 − 7) / 2⌋ + 1 = ⌊223 / 2⌋ + 1 = 112, the ResNet stem."
 },
 {
  "id": "equivariance",
  "stage": "cnn",
  "difficulty": "hard",
  "q": "Convolution is translation-equivariant. What does that mean?",
  "choices": [
   "Shifting the input shifts the feature map by the same amount",
   "Shifting the input leaves the feature map exactly unchanged",
   "Rotating the input rotates the feature map the same way",
   "The kernel weights change depending on their position"
  ],
  "learn": "Equivariance means features move with the input. Invariance (unchanged output) comes approximately from pooling and global averaging."
 },
 {
  "id": "gap-head",
  "stage": "cnn",
  "difficulty": "hard",
  "q": "Why do modern CNNs end with global average pooling rather than large fully connected layers?",
  "choices": [
   "Far fewer parameters, and any input size works",
   "It raises the resolution of the final feature map",
   "Softmax requires a pooled vector as its input",
   "It adds an attention mechanism over the image"
  ],
  "learn": "VGG's FC layers held most of its ~138M parameters. GAP has none, reduces overfitting, and gives class activation maps for free."
 },
 {
  "id": "dilation",
  "stage": "cnn",
  "difficulty": "hard",
  "q": "A 3×3 convolution with dilation 2 covers what extent, with how many weights?",
  "choices": [
   "5×5 extent, 9 weights",
   "6×6 extent, 36 weights",
   "3×3 extent, 18 weights",
   "9×9 extent, 9 weights"
  ],
  "learn": "Effective size = K + (K − 1)(d − 1) = 3 + 2 = 5. Dilation widens context without adding parameters or downsampling (used in DeepLab)."
 },
 {
  "id": "transfer-start",
  "stage": "cv-training",
  "difficulty": "easy",
  "q": "You have 2,000 labelled images. What is the usual starting point?",
  "choices": [
   "Fine-tune a model pretrained on a large dataset",
   "Train a ResNet-152 from scratch on these images",
   "Run k-means on the raw pixels to find classes",
   "Train an MLP directly on the flattened pixels"
  ],
  "learn": "Pretrained features (ImageNet, CLIP, DINO) transfer well; training from scratch on 2k images overfits."
 },
 {
  "id": "ear-blink",
  "stage": "cv-training",
  "difficulty": "easy",
  "q": "A liveness check uses the eye aspect ratio (EAR) from six eye landmarks. What signals a blink?",
  "choices": [
   "EAR dips below a threshold for a few frames, then recovers",
   "EAR rises sharply above its open-eye value for one frame",
   "The face embedding distance spikes between two frames",
   "The head turns past a set yaw angle and back again"
  ],
  "learn": "EAR = vertical eye distances / horizontal distance, and it collapses when the eye closes. A printed photo can't blink, but a phone replay can, so pair it with a phone/screen detector."
 },
 {
  "id": "pretrain-norm",
  "stage": "cv-training",
  "difficulty": "easy",
  "q": "When fine-tuning a pretrained ImageNet model, how should you normalize the inputs?",
  "choices": [
   "With the mean and std used in pretraining",
   "With each image's own mean and std",
   "Not at all; the model learns the scale",
   "Min-max scaled to the range [−10, 10]"
  ],
  "learn": "The first layers expect the input distribution they were trained on. A mismatch quietly lowers accuracy."
 },
 {
  "id": "freeze-small",
  "stage": "cv-training",
  "difficulty": "medium",
  "q": "The target dataset is tiny and similar to the pretraining data. Which fine-tuning strategy fits best?",
  "choices": [
   "Freeze most of the backbone; train the head at a low lr",
   "Unfreeze every layer and use a high learning rate",
   "Reinitialize the backbone and train it from scratch",
   "Train only the first conv layer and freeze the rest"
  ],
  "learn": "Few examples can't support updating millions of weights. With more data or a domain shift, unfreeze more layers gradually."
 },
 {
  "id": "far-frr",
  "stage": "cv-training",
  "difficulty": "medium",
  "q": "A face-verification system accepts a match when embedding distance is below a threshold. What happens if you raise the threshold?",
  "choices": [
   "FAR goes up and FRR goes down",
   "FAR goes down and FRR goes up",
   "FAR and FRR both go down",
   "Neither changes; only the EER moves"
  ],
  "learn": "A looser threshold accepts more impostors (false accept rate) and rejects fewer genuine users (false reject rate). Pick the point on the DET curve your cost of errors calls for; EER is where FAR = FRR."
 },
 {
  "id": "mixup",
  "stage": "cv-training",
  "difficulty": "medium",
  "q": "What does mixup augmentation do?",
  "choices": [
   "Trains on blends of two images and of their labels",
   "Swaps the colour channels of each training image",
   "Pastes one image's patch into another, keeping labels",
   "Adds Gaussian noise to the pixels of each image"
  ],
  "learn": "x = λx₁ + (1 − λ)x₂ and y = λy₁ + (1 − λ)y₂. CutMix pastes a patch and mixes labels by area."
 },
 {
  "id": "burst-dupes",
  "stage": "cv-training",
  "difficulty": "medium",
  "q": "Test accuracy is suspiciously high. Photos of each product were taken in bursts. What is the likely cause?",
  "choices": [
   "Near-duplicates of a product sit in train and test",
   "Far too much augmentation applied during training",
   "A learning rate that was set much too low",
   "Batch norm statistics computed on the test set"
  ],
  "learn": "Split by product or burst (group split) so the test set measures generalization to new items."
 },
 {
  "id": "l2-cosine",
  "stage": "cv-training",
  "difficulty": "medium",
  "q": "Face embeddings are L2-normalized. How do Euclidean distance and cosine similarity relate?",
  "choices": [
   "‖a − b‖² = 2 − 2·cos(a, b), so both rank alike",
   "‖a − b‖ = 1 − cos(a, b), so they match exactly",
   "They are unrelated, so the rankings can disagree",
   "cos(a, b) = ‖a − b‖², so larger means closer"
  ],
  "learn": "For unit vectors, squared distance is a monotonic function of cosine. dlib's 128-d embeddings are compared by Euclidean distance (default threshold 0.6)."
 },
 {
  "id": "bn-tiny-batch",
  "stage": "cv-training",
  "difficulty": "hard",
  "q": "You're fine-tuning a detector with 2 images per GPU, so BatchNorm statistics are noisy. What are the common fixes?",
  "choices": [
   "Freeze BN statistics, or use GroupNorm or SyncBN",
   "Raise the dropout rate in every convolution block",
   "Turn off data augmentation to reduce the noise",
   "Use a much higher learning rate to compensate"
  ],
  "learn": "Frozen BN keeps the pretrained running stats. GroupNorm doesn't depend on the batch. SyncBN pools statistics across GPUs."
 },
 {
  "id": "rare-defect",
  "stage": "cv-training",
  "difficulty": "hard",
  "q": "A defect class makes up 0.5% of images. Which approach is reasonable?",
  "choices": [
   "Balanced sampling or focal loss, judged on PR-AUC",
   "Drop the rare class and report overall accuracy",
   "Duplicate the rare test images to balance the test set",
   "Train longer and report top-5 accuracy on all classes"
  ],
  "learn": "Fix the training signal (resampling or loss weights) and evaluate with metrics that expose minority-class performance. Never touch the test distribution."
 },
 {
  "id": "iou",
  "stage": "detection",
  "difficulty": "easy",
  "q": "Two boxes overlap with an intersection area of 20, and the area of their union is 80. What is the IoU?",
  "choices": [
   "0.25",
   "0.2",
   "0.5",
   "4"
  ],
  "learn": "IoU = intersection / union = 20 / 80. Note that union = area A + area B − intersection."
 },
 {
  "id": "nms",
  "stage": "detection",
  "difficulty": "easy",
  "q": "What does non-maximum suppression do?",
  "choices": [
   "Drops boxes that overlap a higher-scoring box",
   "Merges boxes of different classes into one",
   "Adds boxes around low-confidence regions",
   "Filters out boxes by their aspect ratio"
  ],
  "learn": "Sort by score, keep the best, remove the others above an IoU threshold (often 0.5–0.7), and repeat, usually per class."
 },
 {
  "id": "coco-map",
  "stage": "detection",
  "difficulty": "medium",
  "q": "COCO's mAP@0.5:0.95 averages AP over what?",
  "choices": [
   "IoU thresholds 0.5 to 0.95 in steps of 0.05",
   "A single IoU threshold of 0.5 for every class",
   "Confidence thresholds from 0.5 to 0.95",
   "Input image sizes from 50% to 95% scale"
  ],
  "learn": "It averages across ten IoU thresholds and all classes, so it rewards precise localization, unlike mAP@0.5."
 },
 {
  "id": "anchors",
  "stage": "detection",
  "difficulty": "medium",
  "q": "What are anchor boxes in a detector?",
  "choices": [
   "Preset box shapes the network predicts offsets from",
   "The ground-truth boxes drawn by the annotators",
   "The final boxes that remain after NMS",
   "Random crops used as box augmentations"
  ],
  "learn": "Each location has several anchors of different scales and aspect ratios. The head predicts objectness, class and box deltas for each."
 },
 {
  "id": "precision-op",
  "stage": "detection",
  "difficulty": "medium",
  "q": "A detector flags staff for spoofing attendance. A false flag accuses an honest employee; misses can still be caught by later checks. How should you set its threshold?",
  "choices": [
   "At a very high-precision point; later layers recover recall",
   "At the threshold that maximizes F1 on validation data",
   "At the threshold that maximizes recall on validation data",
   "At 0.5, since the classes are balanced in training"
  ],
  "learn": "Choose the operating point from the cost of each error. When false positives destroy trust, aim for near-100% precision and get recall from defence in depth or human review."
 },
 {
  "id": "fpn",
  "stage": "detection",
  "difficulty": "medium",
  "q": "How does a Feature Pyramid Network mainly help detection?",
  "choices": [
   "Fuses fine and semantic features across scales",
   "Removes the need for anchor boxes entirely",
   "Makes non-maximum suppression run faster",
   "Adds self-attention between image regions"
  ],
  "learn": "Its top-down path with lateral connections gives high-resolution maps strong semantics, which mostly helps small objects."
 },
 {
  "id": "small-objects",
  "stage": "detection",
  "difficulty": "medium",
  "q": "Your detector misses small objects. Which change most directly helps?",
  "choices": [
   "Higher input resolution, finer feature levels or tiling",
   "Raise the NMS IoU threshold all the way to 0.99",
   "Lower the learning rate and train for longer",
   "Convert the training images to greyscale"
  ],
  "learn": "A 10-pixel object becomes under one cell at stride 16. Keep more pixels, use an earlier pyramid level, or slice the image (SAHI)."
 },
 {
  "id": "retina-focal",
  "stage": "detection",
  "difficulty": "hard",
  "q": "RetinaNet introduced focal loss to solve which problem?",
  "choices": [
   "Easy background anchors swamping the few objects",
   "Small objects vanishing in the deepest layers",
   "NMS being too slow on images with many boxes",
   "Overlapping classes sharing the same anchors"
  ],
  "learn": "A one-stage detector scores about 100k anchors, nearly all easy negatives. (1 − p_t)^γ stops them from dominating the loss."
 },
 {
  "id": "anchor-free",
  "stage": "detection",
  "difficulty": "hard",
  "q": "What do anchor-free detection heads (e.g. FCOS, YOLOv8) predict at each location?",
  "choices": [
   "Distances to the box edges, with no preset shapes",
   "Only class labels, with no box regression at all",
   "A segmentation mask for every object instead",
   "Anchors learned from k-means on the dataset"
  ],
  "learn": "Without anchors there are fewer hyperparameters (sizes and ratios) to tune. Assignment uses centre sampling or task-aligned matching."
 },
 {
  "id": "crowd-nms",
  "stage": "detection",
  "difficulty": "hard",
  "q": "Why does standard NMS hurt recall in crowded scenes?",
  "choices": [
   "Overlapping real objects get removed as duplicates",
   "NMS is too slow when there are many objects",
   "NMS merges people of different classes together",
   "NMS ignores the confidence score of each box"
  ],
  "learn": "Use Soft-NMS (decay overlapping scores instead of deleting), tune the IoU threshold, or use NMS-free set prediction such as DETR."
 },
 {
  "id": "int8-size",
  "stage": "deploy",
  "difficulty": "easy",
  "q": "Roughly how much smaller does a model get when fp32 weights are quantized to int8?",
  "choices": [
   "4×",
   "2×",
   "8×",
   "32×"
  ],
  "learn": "32 bits → 8 bits per weight. A small amount of overhead for scales and zero-points remains."
 },
 {
  "id": "batch-latency",
  "stage": "deploy",
  "difficulty": "easy",
  "q": "What do larger inference batches typically do?",
  "choices": [
   "Raise throughput but can add per-request latency",
   "Lower both the throughput and the latency",
   "Leave throughput unchanged but cut memory use",
   "Cut the latency of every individual request"
  ],
  "learn": "Batching uses the GPU better, but requests wait for the batch to fill. Dynamic batching with a max delay balances the two."
 },
 {
  "id": "openvino",
  "stage": "deploy",
  "difficulty": "easy",
  "q": "Which inference runtime is built for Intel CPUs and integrated GPUs?",
  "choices": [
   "OpenVINO",
   "TensorRT",
   "Core ML",
   "TFLite's GPU delegate"
  ],
  "learn": "OpenVINO compiles models to its IR and runs them (including INT8) on Intel hardware. TensorRT targets NVIDIA GPUs and Core ML targets Apple devices."
 },
 {
  "id": "ptq-to-qat",
  "stage": "deploy",
  "difficulty": "medium",
  "q": "Post-training quantization loses too much accuracy. What should you try next?",
  "choices": [
   "Quantization-aware training with fake quantization",
   "More epochs of ordinary fp32 training first",
   "A larger batch size when running calibration",
   "Removing every BatchNorm layer before export"
  ],
  "learn": "QAT inserts fake-quant ops during fine-tuning so the weights adapt to rounding. Also check for sensitive layers to keep in higher precision."
 },
 {
  "id": "calib-data",
  "stage": "deploy",
  "difficulty": "medium",
  "q": "Why does static post-training quantization need a small calibration dataset?",
  "choices": [
   "To measure activation ranges for scales and zero-points",
   "To retrain the weights at the lower precision",
   "To measure the final accuracy of the model",
   "To decide which architecture should be exported"
  ],
  "learn": "Weights are known ahead of time, but activation ranges depend on the inputs. Calibration estimates them (min-max, percentile or entropy)."
 },
 {
  "id": "per-channel",
  "stage": "deploy",
  "difficulty": "medium",
  "q": "Why use per-channel weight quantization for conv layers?",
  "choices": [
   "Channels' ranges differ, so one scale each loses less",
   "It is always faster than per-tensor quantization",
   "It quantizes the activations along with weights",
   "It removes the need for calibration data entirely"
  ],
  "learn": "A single per-tensor scale is set by the channel with the widest range, wasting precision for the others."
 },
 {
  "id": "distill",
  "stage": "deploy",
  "difficulty": "medium",
  "q": "What does knowledge distillation train a small student model to do?",
  "choices": [
   "Match the teacher's softened outputs plus the labels",
   "Copy the teacher's weights directly into its layers",
   "Prune the teacher until it matches the student size",
   "Quantize the teacher's weights to 8-bit integers"
  ],
  "learn": "Softened logits (temperature T) carry 'dark knowledge' about class similarity. The loss mixes KL to the teacher with cross-entropy to the labels."
 },
 {
  "id": "unstructured-prune",
  "stage": "deploy",
  "difficulty": "medium",
  "q": "Why does unstructured pruning to 80% sparsity often fail to speed up GPU inference?",
  "choices": [
   "Scattered zeros don't fit dense GPU kernels",
   "Pruning makes the remaining weights much larger",
   "Pruning increases the total number of FLOPs",
   "GPUs cannot load sparse model files at all"
  ],
  "learn": "Speedups need structure: channel or head pruning, or 2:4 sparsity on hardware that supports it."
 },
 {
  "id": "p99",
  "stage": "deploy",
  "difficulty": "hard",
  "q": "Average latency is fine but p99 latency is bad. What should you investigate?",
  "choices": [
   "Queueing under bursts, GC pauses, cold starts, long inputs",
   "The model's accuracy on the hardest test examples",
   "The size of the training dataset used for the model",
   "The learning rate schedule used during training"
  ],
  "learn": "Tail latency comes from contention and variance. Add autoscaling headroom, warm pools, bucket by input length, and cap the batch delay."
 },
 {
  "id": "fold-bn",
  "stage": "deploy",
  "difficulty": "hard",
  "q": "What does folding BatchNorm into the preceding conv do before int8 export?",
  "choices": [
   "Merges BN's scale and shift into the conv weights and bias",
   "Removes the convolution and keeps only the BN layer",
   "Adds new trainable parameters to every conv layer",
   "Only works while the model is in training mode"
  ],
  "learn": "At inference BN is an affine map, so w' = γw/σ and b' = γ(b − μ)/σ + β. One fewer op, and the folded weights get quantized directly."
 },
 {
  "id": "ocr-pipeline",
  "stage": "ocr-vlm",
  "difficulty": "easy",
  "q": "What are the stages of a classic OCR pipeline?",
  "choices": [
   "Detect text regions, then recognize the text",
   "Recognize the characters, then detect regions",
   "Classify the whole page into a document type",
   "Segment pixels into foreground and background"
  ],
  "learn": "Detection (e.g. DBNet, CRAFT) finds lines or words, recognition (CRNN, transformers) reads them, then layout and post-processing follow."
 },
 {
  "id": "clip-train",
  "stage": "ocr-vlm",
  "difficulty": "easy",
  "q": "How is CLIP trained?",
  "choices": [
   "Contrastively matching images with their captions",
   "Predicting the next pixel from earlier pixels",
   "Reconstructing randomly masked image patches",
   "Supervised classification on ImageNet labels"
  ],
  "learn": "Matching image–text pairs in a batch are pulled together and all other pairings pushed apart (symmetric InfoNCE)."
 },
 {
  "id": "ctc",
  "stage": "ocr-vlm",
  "difficulty": "medium",
  "q": "What does CTC loss let a text recognizer do?",
  "choices": [
   "Train without character alignment, using a blank token",
   "Detect the bounding boxes of words on the page",
   "Translate the recognized text into another language",
   "Normalize the image contrast before recognition"
  ],
  "learn": "CTC sums over all alignments. Decoding merges repeated characters, then removes blanks."
 },
 {
  "id": "cer",
  "stage": "ocr-vlm",
  "difficulty": "medium",
  "q": "How is character error rate (CER) computed?",
  "choices": [
   "Edit distance divided by the reference length",
   "The share of whole words that match exactly",
   "The IoU between predicted and true text boxes",
   "The BLEU score of the predicted text"
  ],
  "learn": "CER = (S + D + I) / N from the Levenshtein alignment. It can exceed 1 when there are many insertions."
 },
 {
  "id": "clip-zeroshot",
  "stage": "ocr-vlm",
  "difficulty": "medium",
  "q": "How does CLIP do zero-shot classification?",
  "choices": [
   "Picks the class prompt closest to the image embedding",
   "Fine-tunes a new head on a few labelled examples",
   "Reads the class name from the image using OCR",
   "Clusters the images and names each cluster"
  ],
  "learn": "Embed 'a photo of a {class}' for each class and take the highest cosine similarity. Prompt ensembling helps."
 },
 {
  "id": "llava-arch",
  "stage": "ocr-vlm",
  "difficulty": "medium",
  "q": "How does a typical LLaVA-style vision-language model connect vision to language?",
  "choices": [
   "A projector maps image features into LLM embeddings",
   "The LLM's output feeds into a CNN classifier head",
   "Two separate LLMs exchange text about the image",
   "Raw pixels are tokenized as if they were text"
  ],
  "learn": "A frozen or lightly tuned ViT produces patch features, an MLP projects them to visual tokens, and the LLM attends to them like words."
 },
 {
  "id": "vit-patches",
  "stage": "ocr-vlm",
  "difficulty": "medium",
  "q": "How many patch tokens does a ViT with 224×224 input and 16×16 patches produce?",
  "choices": [
   "196",
   "224",
   "256",
   "3136"
  ],
  "learn": "(224 / 16)² = 14² = 196, plus one [CLS] token if used. Smaller patches mean quadratically more tokens."
 },
 {
  "id": "infonce-temp",
  "stage": "ocr-vlm",
  "difficulty": "hard",
  "q": "In CLIP's contrastive loss, what does lowering the temperature do?",
  "choices": [
   "Sharpens the softmax, focusing on hard negatives",
   "Increases the effective batch size of training",
   "Has no effect once the embeddings are normalized",
   "Makes the embeddings longer and less normalized"
  ],
  "learn": "Logits are similarity / τ. A small τ makes the loss focus on the closest wrong pairs. CLIP learns τ as a parameter."
 },
 {
  "id": "vlm-misread",
  "stage": "ocr-vlm",
  "difficulty": "hard",
  "q": "A VLM confidently reads a price that isn't in the image. Which mitigations help most?",
  "choices": [
   "Higher resolution or tiling, an OCR pass, and abstaining",
   "A higher sampling temperature and a shorter prompt",
   "Removing the image and asking the question again",
   "Fine-tuning on more general web captions"
  ],
  "learn": "Small text gets lost after downsampling to the vision encoder's resolution. Ground answers in OCR output and ask the model to say when it can't read something."
 },
 {
  "id": "whisper-long",
  "stage": "ocr-vlm",
  "difficulty": "hard",
  "q": "Whisper transcribes 30-second windows. What is the standard way to transcribe hour-long call recordings?",
  "choices": [
   "Split with VAD or overlapping chunks, then stitch by timestamp",
   "Pad the model's window so the full hour fits in one pass",
   "Speed the audio up 120× so it fits inside 30 seconds",
   "Drop all silences and transcribe random 30-second samples"
  ],
  "learn": "Chunk on silences (voice activity detection) or with overlap so words aren't cut, transcribe each chunk (batched), then merge using timestamps. Measure quality with WER."
 },
 {
  "id": "attn-formula",
  "stage": "transformers",
  "difficulty": "easy",
  "q": "Which formula is scaled dot-product attention?",
  "choices": [
   "softmax(QKᵀ / √d_k) V",
   "softmax(QV) Kᵀ / √d_k",
   "QKᵀV / d_k",
   "sigmoid(QKᵀ) V"
  ],
  "learn": "Scores QKᵀ are scaled, softmaxed per query row, then used to take a weighted average of V."
 },
 {
  "id": "why-positions",
  "stage": "transformers",
  "difficulty": "easy",
  "q": "Why do transformers need positional information?",
  "choices": [
   "Self-attention ignores order unless told",
   "It makes training converge faster",
   "It replaces the token embeddings",
   "It normalizes the token vectors"
  ],
  "learn": "Permuting the inputs just permutes the outputs. Learned, sinusoidal, RoPE or ALiBi position schemes inject order."
 },
 {
  "id": "causal-mask",
  "stage": "transformers",
  "difficulty": "easy",
  "q": "What does a causal mask in a decoder do?",
  "choices": [
   "Stops tokens attending to later tokens",
   "Hides only the padding tokens in a batch",
   "Masks random tokens for prediction (MLM)",
   "Removes the first token of each sequence"
  ],
  "learn": "Future positions get −∞ before the softmax, so training on all positions at once matches left-to-right generation."
 },
 {
  "id": "sqrt-dk",
  "stage": "transformers",
  "difficulty": "medium",
  "q": "Why are attention scores divided by √d_k?",
  "choices": [
   "Large dot products would saturate the softmax",
   "It normalizes the value vectors to unit length",
   "It adds positional information to the scores",
   "It makes the attention pattern sparse"
  ],
  "learn": "With unit-variance q and k, q·k has variance d_k. Scaling keeps the logits around unit variance so gradients don't vanish."
 },
 {
  "id": "attn-cost",
  "stage": "transformers",
  "difficulty": "medium",
  "q": "How do self-attention's time and memory grow with sequence length n?",
  "choices": [
   "O(n²)",
   "O(n)",
   "O(n log n)",
   "O(1)"
  ],
  "learn": "Every token scores every other. FlashAttention cuts memory traffic but the FLOPs stay quadratic."
 },
 {
  "id": "multi-head",
  "stage": "transformers",
  "difficulty": "medium",
  "q": "Why use multiple attention heads?",
  "choices": [
   "Heads attend to different relations in parallel",
   "It uses fewer parameters than a single head",
   "It removes the need for the softmax step",
   "It adds recurrence between sequence positions"
  ],
  "learn": "Each head projects to a lower-dimensional subspace. Total compute is similar to one full-width head."
 },
 {
  "id": "bert-vs-gpt",
  "stage": "transformers",
  "difficulty": "medium",
  "q": "How do the pretraining objectives of BERT and GPT differ?",
  "choices": [
   "BERT predicts masked tokens; GPT predicts the next one",
   "BERT predicts the next token; GPT predicts masked ones",
   "Each is trained only on next-token prediction",
   "Each is trained contrastively on sentence pairs"
  ],
  "learn": "BERT is an encoder with bidirectional attention, good for understanding tasks. GPT is a causal decoder, good for generation."
 },
 {
  "id": "rope",
  "stage": "transformers",
  "difficulty": "medium",
  "q": "How does RoPE (rotary position embedding) encode position?",
  "choices": [
   "Rotates q and k so their dot product reflects relative position",
   "Adds a learned position vector to each attention output",
   "Concatenates the position index to every token embedding",
   "Sorts the tokens by position before computing attention"
  ],
  "learn": "Rotating pairs of dimensions by angle mθ means q_m·k_n depends on m − n. Length extension tweaks θ (NTK, YaRN)."
 },
 {
  "id": "pre-ln",
  "stage": "transformers",
  "difficulty": "hard",
  "q": "Why do most modern LLMs use pre-LayerNorm (normalizing before attention and the MLP)?",
  "choices": [
   "A clean residual path keeps deep stacks stable",
   "It halves the number of LayerNorm parameters",
   "It removes the need for positional encodings",
   "It is required for the causal mask to work"
  ],
  "learn": "Post-LN normalizes the residual stream itself, which makes gradients poorly scaled at depth and demands careful warmup. Pre-LN keeps an identity path."
 },
 {
  "id": "gqa",
  "stage": "transformers",
  "difficulty": "hard",
  "q": "What does grouped-query attention (GQA) mainly reduce?",
  "choices": [
   "KV-cache size, by sharing K/V heads across queries",
   "The number of transformer layers in the model",
   "The size of the tokenizer's vocabulary",
   "The training FLOPs spent in the MLP blocks"
  ],
  "learn": "With 32 query heads and 8 KV heads the cache is 4× smaller at a small quality cost. MQA is the extreme: a single KV head."
 },
 {
  "id": "sft",
  "stage": "llm-training",
  "difficulty": "easy",
  "q": "What does supervised fine-tuning (SFT) of an LLM train on?",
  "choices": [
   "Prompt–response pairs, with next-token loss",
   "Pairs of preferred and rejected responses",
   "Raw web text with no curation at all",
   "Scalar reward scores from human raters"
  ],
  "learn": "SFT teaches the format and behaviour; the loss is usually computed only on response tokens. Preference tuning comes afterwards."
 },
 {
  "id": "lora",
  "stage": "llm-training",
  "difficulty": "easy",
  "q": "How does LoRA fine-tune a model?",
  "choices": [
   "Freezes the base and learns low-rank weight updates",
   "Updates every weight, but at a lower precision",
   "Prunes the least important attention heads",
   "Adds new transformer layers at the very end"
  ],
  "learn": "W' = W + BA with rank r ≪ d. Adapters are tiny, swappable, and can be merged into W for inference."
 },
 {
  "id": "lora-count",
  "stage": "llm-training",
  "difficulty": "medium",
  "q": "How many trainable parameters does LoRA with rank r = 8 add to a 4096 × 4096 weight matrix?",
  "choices": [
   "65,536",
   "16,777,216",
   "32,768",
   "4,096"
  ],
  "learn": "A is 8 × 4096 and B is 4096 × 8: 2 · 4096 · 8 = 65,536, about 0.4% of the 16.8M in the full matrix."
 },
 {
  "id": "reward-model",
  "stage": "llm-training",
  "difficulty": "medium",
  "q": "In RLHF, what is the reward model trained on?",
  "choices": [
   "Human comparisons between pairs of responses",
   "Next-token prediction over the web corpus",
   "Labelled images paired with their captions",
   "The perplexity of each candidate response"
  ],
  "learn": "A Bradley–Terry loss, −log σ(r_chosen − r_rejected), turns pairwise preferences into a scalar reward."
 },
 {
  "id": "dpo",
  "stage": "llm-training",
  "difficulty": "medium",
  "q": "How does DPO differ from PPO-based RLHF?",
  "choices": [
   "It fits preference pairs directly, with no reward model",
   "It needs far more human labels to reach the same quality",
   "It trains a separate value network alongside the policy",
   "It only works for vision models, not language models"
  ],
  "learn": "DPO's loss is a logistic loss on the log-ratio of policy to reference for the chosen and rejected responses. The KL constraint is implicit."
 },
 {
  "id": "kl-penalty",
  "stage": "llm-training",
  "difficulty": "medium",
  "q": "Why add a KL penalty against the reference model during RLHF?",
  "choices": [
   "To stop the policy drifting into reward hacking",
   "To make each training step run noticeably faster",
   "To increase the diversity of the training prompts",
   "To shrink the reward model so it fits in memory"
  ],
  "learn": "The reward model is only accurate near the data it saw. The KL term keeps the policy close, so it can't exploit the reward model's blind spots."
 },
 {
  "id": "qlora",
  "stage": "llm-training",
  "difficulty": "medium",
  "q": "How does QLoRA reduce fine-tuning memory?",
  "choices": [
   "A frozen 4-bit base model plus LoRA adapters",
   "Training every weight end to end in int4",
   "Pruning half of the transformer's layers",
   "Shrinking the tokenizer's vocabulary"
  ],
  "learn": "NF4 quantization, double quantization and paged optimizers let a 65B model be fine-tuned on a single 48 GB GPU. Gradients flow through the dequantized weights."
 },
 {
  "id": "chinchilla",
  "stage": "llm-training",
  "difficulty": "hard",
  "q": "Chinchilla's scaling results suggest compute-optimal training uses roughly how many tokens per parameter?",
  "choices": [
   "About 20 tokens per parameter",
   "About 1 token per parameter",
   "About 0.1 tokens per parameter",
   "About 2,000 tokens per parameter"
  ],
  "learn": "Parameters and data should scale together. Models served heavily are often trained well past this point, because inference cost favours small models."
 },
 {
  "id": "forgetting",
  "stage": "llm-training",
  "difficulty": "hard",
  "q": "After full fine-tuning on a narrow task, the model has lost general skills. What helps?",
  "choices": [
   "Mixing in general data, a lower lr, or LoRA",
   "A higher learning rate so the model adapts faster",
   "Training for more epochs on the narrow task",
   "Swapping in a larger tokenizer vocabulary"
  ],
  "learn": "This is catastrophic forgetting. Replay data, regularize toward the base model, take fewer or smaller steps, or train fewer parameters."
 },
 {
  "id": "prompt-mask",
  "stage": "llm-training",
  "difficulty": "hard",
  "q": "Why mask prompt tokens out of the SFT loss?",
  "choices": [
   "So learning goes into responses, not modelling prompts",
   "Tokenization runs faster when prompts are masked",
   "Self-attention can't see the prompt tokens otherwise",
   "It prevents fp16 overflow on long prompts"
  ],
  "learn": "Prompts are inputs the model will be given, often user text you don't want imitated. Loss on responses only gives a cleaner signal."
 },
 {
  "id": "temperature",
  "stage": "inference",
  "difficulty": "easy",
  "q": "What does raising the sampling temperature do?",
  "choices": [
   "Flattens the distribution, so output is more varied",
   "Makes generation fully deterministic",
   "Shortens the generated output",
   "Extends the model's context length"
  ],
  "learn": "Logits are divided by T. T → 0 approaches greedy decoding; T > 1 spreads probability onto unlikely tokens."
 },
 {
  "id": "greedy",
  "stage": "inference",
  "difficulty": "easy",
  "q": "What does greedy decoding pick at each step?",
  "choices": [
   "The single most probable next token",
   "A token sampled at random from the vocabulary",
   "A token from the top-p nucleus set",
   "The longest token in the vocabulary"
  ],
  "learn": "Greedy decoding is deterministic but can repeat itself or miss better sequences. Beam search keeps several candidates."
 },
 {
  "id": "kv-cache",
  "stage": "inference",
  "difficulty": "easy",
  "q": "How does the KV cache speed up autoregressive generation?",
  "choices": [
   "Past keys and values are stored, not recomputed",
   "Responses to earlier prompts are reused as-is",
   "The model weights are compressed in memory",
   "Requests from many users are batched together"
  ],
  "learn": "Each new token computes only its own q, k and v and attends to the cached keys and values, so a step costs O(n), not O(n²)."
 },
 {
  "id": "top-p",
  "stage": "inference",
  "difficulty": "medium",
  "q": "What does top-p (nucleus) sampling with p = 0.9 do?",
  "choices": [
   "Samples from the smallest set with cumulative prob ≥ 0.9",
   "Keeps the top 90 tokens and samples among them",
   "Keeps only tokens whose probability is at least 0.9",
   "Keeps a random 90% of the vocabulary each step"
  ],
  "learn": "The candidate set adapts: a few tokens when the model is confident, many when it isn't. Top-k uses a fixed count."
 },
 {
  "id": "kv-size",
  "stage": "inference",
  "difficulty": "medium",
  "q": "Which product sets the size of the KV cache?",
  "choices": [
   "2 · layers · KV heads · head dim · seq len · batch",
   "Vocabulary size · hidden size · batch size",
   "Total parameter count · sequence length",
   "Number of prompts · vocabulary size"
  ],
  "learn": "Multiply by bytes per element. For long contexts it can exceed the weights' size, which is why GQA and KV quantization matter."
 },
 {
  "id": "prefill-decode",
  "stage": "inference",
  "difficulty": "medium",
  "q": "Why is prefill usually compute-bound while decoding is memory-bandwidth-bound?",
  "choices": [
   "Prefill runs all prompt tokens at once; decode emits one per step",
   "Decoding performs far more FLOPs per token than prefill",
   "Prefill skips attention and only runs the MLP blocks",
   "Decoding always runs on the CPU rather than the GPU"
  ],
  "learn": "Each decode step re-reads all the weights and the KV cache to produce one token. Batching many sequences raises arithmetic intensity."
 },
 {
  "id": "speculative",
  "stage": "inference",
  "difficulty": "medium",
  "q": "How does speculative decoding speed up generation?",
  "choices": [
   "A draft model proposes tokens; the big model verifies them",
   "It skips a random subset of layers for each token",
   "It lowers the temperature to reduce the work per token",
   "It generates fewer tokens by summarizing the prompt"
  ],
  "learn": "Verification is one parallel forward pass. Rejection sampling keeps the large model's output distribution exactly the same."
 },
 {
  "id": "continuous-batch",
  "stage": "inference",
  "difficulty": "medium",
  "q": "How does continuous (in-flight) batching improve serving throughput?",
  "choices": [
   "Requests join and leave the batch at every decode step",
   "All requests are padded to the same maximum length",
   "Requests are served strictly one at a time, in order",
   "Full responses are cached and reused across users"
  ],
  "learn": "Static batches wait for the longest sequence to finish. Iteration-level scheduling refills freed slots immediately."
 },
 {
  "id": "paged-attn",
  "stage": "inference",
  "difficulty": "hard",
  "q": "What does PagedAttention (vLLM) mainly fix?",
  "choices": [
   "KV-cache fragmentation, using fixed-size blocks",
   "Accuracy loss in long-context attention",
   "Slow tokenization of very long prompts",
   "Weight quantization error at low bit widths"
  ],
  "learn": "Pre-allocating the maximum length wastes most of the KV memory. Paging allows near-zero waste and prefix sharing between requests."
 },
 {
  "id": "perplexity",
  "stage": "inference",
  "difficulty": "hard",
  "q": "A language model has perplexity 10 on a test set. What does that mean?",
  "choices": [
   "Mean per-token cross-entropy is ln 10, like a 10-way guess",
   "It predicts exactly 10% of the test tokens correctly",
   "It makes a mistake on about 10 tokens per sentence",
   "Its average loss per token is exactly 10 nats"
  ],
  "learn": "PPL = exp(mean NLL). It is only comparable between models that use the same tokenizer and test set."
 },
 {
  "id": "rag-why",
  "stage": "retrieval",
  "difficulty": "easy",
  "q": "What is the main reason to use RAG?",
  "choices": [
   "Grounding answers in fresh or private docs",
   "Making the LLM itself generate faster",
   "Shrinking the size of the tokenizer",
   "Teaching the model a new writing style"
  ],
  "learn": "Retrieval adds knowledge at query time and lets answers cite sources. Fine-tuning suits behaviour and format better than facts that change."
 },
 {
  "id": "cosine-same",
  "stage": "retrieval",
  "difficulty": "easy",
  "q": "What is the cosine similarity of two vectors that point in the same direction?",
  "choices": [
   "1",
   "0",
   "−1",
   "It depends on their lengths"
  ],
  "learn": "Cosine = a·b / (‖a‖‖b‖), which ignores magnitude. For normalized vectors it equals the dot product."
 },
 {
  "id": "bm25",
  "stage": "retrieval",
  "difficulty": "medium",
  "q": "How does BM25 mainly differ from raw TF-IDF?",
  "choices": [
   "It saturates term frequency and normalizes for length",
   "It scores documents with dense learned embeddings",
   "It drops the IDF weighting term from the score",
   "It needs a GPU to build and to query the index"
  ],
  "learn": "k1 caps the benefit of repeating a term; b penalizes long documents. It is still a sparse lexical score."
 },
 {
  "id": "hybrid",
  "stage": "retrieval",
  "difficulty": "medium",
  "q": "Why combine BM25 with dense retrieval (hybrid search)?",
  "choices": [
   "BM25 catches exact IDs and rare terms; dense catches paraphrases",
   "BM25 needs training, so it adapts better to each domain",
   "Dense retrieval can't rank results, so BM25 orders them",
   "Combining the two halves the size of the search index"
  ],
  "learn": "Fuse the ranked lists with reciprocal rank fusion or a weighted score, then optionally rerank."
 },
 {
  "id": "ivf-probes",
  "stage": "retrieval",
  "difficulty": "medium",
  "q": "In an IVFFlat index, what does increasing probes (nprobe) do?",
  "choices": [
   "Searches more lists: higher recall, slower queries",
   "Builds more lists when the index is created",
   "Lowers recall but makes queries faster",
   "Compresses vectors to use less memory"
  ],
  "learn": "Vectors are bucketed by their nearest k-means centroid. A query scans only the closest `probes` lists, so recall depends on how many."
 },
 {
  "id": "hnsw-search",
  "stage": "retrieval",
  "difficulty": "medium",
  "q": "How does HNSW find nearest neighbours?",
  "choices": [
   "Greedy search down a layered proximity graph",
   "Hashing vectors into random buckets (LSH)",
   "Scanning every stored vector exhaustively",
   "Running k-means on the vectors at query time"
  ],
  "learn": "Sparse upper layers make long jumps and dense lower layers refine. Recall is high, at the cost of memory and slower inserts."
 },
 {
  "id": "ast-chunk",
  "stage": "retrieval",
  "difficulty": "medium",
  "q": "Why chunk source code by AST nodes (functions, classes) rather than fixed character windows?",
  "choices": [
   "Chunks stay whole units, never cut mid-function",
   "Embedding runs faster on syntax-tree nodes",
   "Every chunk then comes out the same size",
   "Embedding models can only read parsed ASTs"
  ],
  "learn": "A window can split a function from its signature or docstring. AST chunks keep complete, meaningful units and can carry their symbol names."
 },
 {
  "id": "cross-encoder",
  "stage": "retrieval",
  "difficulty": "hard",
  "q": "Cross-encoder rerankers beat bi-encoders on accuracy, so why are they only run on the top-k?",
  "choices": [
   "Each query–doc pair needs its own forward pass",
   "They need GPUs that most servers don't have",
   "They are less accurate on longer documents",
   "They can't handle queries over a few words"
  ],
  "learn": "Bi-encoders precompute document vectors for fast ANN search; a cross-encoder attends jointly over query and document. Retrieve broadly, then rerank around 50–100."
 },
 {
  "id": "rag-debug",
  "stage": "retrieval",
  "difficulty": "hard",
  "q": "RAG answers are wrong even though the right document is in the corpus. Which metric should you check first?",
  "choices": [
   "Retrieval recall@k for the right chunk",
   "The LLM's perplexity on the answers",
   "The embedding vectors' dimension",
   "The sampling temperature used"
  ],
  "learn": "If the chunk is never retrieved the generator can't use it. Separate retrieval metrics (recall@k, MRR) from answer faithfulness."
 },
 {
  "id": "ef-search",
  "stage": "retrieval",
  "difficulty": "hard",
  "q": "In HNSW, what does raising ef_search do?",
  "choices": [
   "Raises recall at the cost of query latency",
   "Cuts the memory used by the stored graph",
   "Rebuilds the graph with more links per node",
   "Lowers recall but makes queries much faster"
  ],
  "learn": "ef_search is the candidate list size at query time. M and ef_construction are build-time settings that shape the graph."
 },
 {
  "id": "phash-vs-md5",
  "stage": "retrieval",
  "difficulty": "easy",
  "q": "A scammer re-saves a removed listing's photo as a JPEG at 90% quality and posts it again. Which fingerprint still matches the original?",
  "choices": [
   "Perceptual hash (pHash), within a few bits",
   "MD5 hash of the image file's bytes",
   "SHA-256 hash of the image file's bytes",
   "CRC32 checksum of the image file"
  ],
  "learn": "Cryptographic hashes and checksums change completely when any byte changes (avalanche effect). A perceptual hash summarises what the image looks like, so re-compression, resizing or brightness changes flip only a few of its 64 bits (small Hamming distance)."
 },
 {
  "id": "phash-low-freq",
  "stage": "retrieval",
  "difficulty": "medium",
  "q": "Why does pHash keep only the top-left 8×8 block of the 32×32 DCT coefficients?",
  "choices": [
   "Low frequencies hold the layout; resizing and JPEG mostly alter high ones",
   "High frequencies hold the layout; low ones are mostly camera sensor noise",
   "The top-left block is the only part of a DCT whose values are non-negative",
   "An 8×8 block is the largest size cosine similarity can compare quickly"
  ],
  "learn": "The top-left DCT coefficients are the lowest spatial frequencies: overall shapes and layout. Edits like resizing and compression mostly change fine detail, which is discarded. Each bit is 1 if its coefficient is above the median, and D(0,0), the overall brightness, is excluded."
 },
 {
  "id": "parallel-latency",
  "stage": "deploy",
  "difficulty": "medium",
  "q": "At request time a scorer needs a text embedding (30 ms), cached image scores (5 ms), seller features (10 ms) and a rules check (2 ms), all independent. Called in parallel, how long until all four are back?",
  "choices": [
   "About 30 ms, the slowest call",
   "About 47 ms, the sum of the calls",
   "About 12 ms, the mean of the calls",
   "About 60 ms, twice the slowest call"
  ],
  "learn": "Independent calls run in parallel cost the maximum, not the sum. Precompute heavy work earlier (e.g. image embeddings at upload), run the remaining lookups in parallel, and give each a timeout with a fallback to protect p99."
 }
];
