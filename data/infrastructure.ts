import type { Gpu, LifecycleStep, StackPart } from "./types";

/** Memory sizes are NVIDIA's published specifications for each card. */
export const gpus: Gpu[] = [
  { name: "L4", architecture: "Ada Lovelace", memory: 24, memoryType: "GDDR6", work: "Deployed and benchmarked Gemma and Qwen models." },
  { name: "RTX PRO 6000", architecture: "Blackwell", memory: 96, memoryType: "GDDR7", work: "Deployed and benchmarked Gemma and Qwen models." },
  { name: "H100", architecture: "Hopper", memory: 80, memoryType: "HBM", work: "Benchmarks, plus a deployment on OpenStack (RHEL 9) with CUDA from JFrog Artifactory." },
  { name: "H200", architecture: "Hopper", memory: 141, memoryType: "HBM3e", work: "Deployed and benchmarked Gemma and Qwen models." },
];

/** The serving stack, from the request down to the hardware. */
export const stack: StackPart[] = [
  {
    id: "client",
    name: "Voice assistant",
    layer: "Client",
    tone: "violet",
    does: "Records the user, sends the text or audio and plays back the reply.",
    mine: "Speech-to-text with Whisper on the way in; text-to-speech R&D with Qwen3-TTS on the way out.",
  },
  {
    id: "api",
    name: "FastAPI service",
    layer: "API",
    tone: "mint",
    does: "Receives requests, checks them and passes them to the inference engine.",
    mine: "Built the FastAPI inference APIs and secured the payloads with RSA + AES-GCM encryption.",
  },
  {
    id: "scheduler",
    name: "vLLM scheduler",
    layer: "Engine",
    tone: "mint",
    does: "Batches requests continuously, so new conversations join while others are still generating.",
    mine: "Tuned the concurrency settings: how many sequences run together.",
  },
  {
    id: "kv",
    name: "KV cache",
    layer: "Engine",
    tone: "amber",
    does: "Keeps the attention keys and values of each conversation in GPU memory, so earlier tokens are not recomputed.",
    mine: "Tuned the KV cache settings: how much memory it gets and how it is shared.",
  },
  {
    id: "model",
    name: "Gemma 4 weights",
    layer: "Model",
    tone: "violet",
    does: "The model itself. Its weights take a fixed share of GPU memory before any request arrives.",
    mine: "Served Gemma 4 in this stack; benchmarked Gemma and Qwen models more widely.",
  },
  {
    id: "gpu",
    name: "NVIDIA GPU",
    layer: "Hardware",
    tone: "amber",
    does: "Runs the forward passes. Its memory size limits the model and the cache together.",
    mine: "Worked with L4, H100, H200 and RTX PRO 6000, including an H100 on OpenStack.",
  },
];

/** From a model checkpoint to a production endpoint. */
export const lifecycle: LifecycleStep[] = [
  { id: "benchmark", name: "Benchmark", tone: "amber", text: "Try the model on the GPUs available and compare them.", example: "vllm bench serve --model <model> --dataset-name <dataset>" },
  { id: "serve", name: "Serve", tone: "mint", text: "Run the model in vLLM with concurrency and KV cache tuned for the workload.", example: "vllm serve <model> --max-num-seqs <n> --gpu-memory-utilization <fraction>" },
  { id: "api", name: "Wrap", tone: "mint", text: "Put a FastAPI service in front of the engine.", example: "uvicorn app.main:app --host 0.0.0.0 --port <port>" },
  { id: "scan", name: "Scan", tone: "violet", text: "Lint the code and check it and its dependencies for vulnerabilities.", example: "ruff check . && bandit -r app && pip-audit" },
  { id: "build", name: "Package", tone: "violet", text: "Build the service into a Docker image.", example: "docker build -t <service>:<tag> ." },
  { id: "deploy", name: "Deploy", tone: "violet", text: "GitHub Actions deploys to the dev or production server, depending on the branch.", example: "on: { push: { branches: [dev, main] } }" },
  { id: "evaluate", name: "Evaluate", tone: "mint", text: "Validate transcriptions and JSON outputs automatically, and load test the API.", example: "python evaluate.py --suite <suite>" },
];
