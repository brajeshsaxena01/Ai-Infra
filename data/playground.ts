import { client } from "./profile";

/**
 * Prewritten answers for the playground. No model runs on this site: the
 * streaming only shows how an inference server returns text.
 */
export const prompts = [
  {
    question: "What do you work on?",
    answer:
      "I run the layer between a trained model and its users. That means serving LLMs with vLLM, putting FastAPI services in front of them, deploying them on NVIDIA GPUs, and keeping the whole thing tested, secured and shipped through CI/CD.",
  },
  {
    question: "Which models have you served?",
    answer: `Gemma 4 with vLLM, as the language model of an AI voice assistant in UAT for ${client}. I have also deployed and benchmarked Gemma and Qwen models, served OpenAI Whisper for speech-to-text, and done R&D on Qwen3-TTS.`,
  },
  {
    question: "Which GPUs have you used?",
    answer:
      "NVIDIA L4, H100, H200 and RTX PRO 6000. One H100 deployment ran on OpenStack with RHEL 9, where CUDA dependencies came through JFrog Artifactory because the servers could not reach the internet directly.",
  },
  {
    question: "What did you tune in vLLM?",
    answer:
      "Concurrency and the KV cache. More sequences at once raise throughput, but every running conversation holds KV cache in GPU memory next to the model weights, so the two settings have to be balanced for the workload.",
  },
  {
    question: "How do you ship model services?",
    answer:
      "Each service is a Docker image. GitHub Actions deploys it to dev or production depending on the branch. The code is checked with ruff, bandit and pip-audit, the inference payloads are encrypted with RSA and AES-GCM, and an evaluation pipeline validates transcriptions and JSON outputs.",
  },
];
