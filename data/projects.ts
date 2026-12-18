import { client } from "./profile";
import type { Project } from "./types";

/** Every statement here comes from the resume. Results are only what the resume says. */
export const projects: Project[] = [
  {
    id: "llm-serving",
    title: "LLM inference for a voice assistant",
    kicker: "vLLM · Gemma 4 · FastAPI",
    tone: "mint",
    summary: `The language model behind an AI voice assistant for ${client}.`,
    problem:
      "A voice assistant has to answer many users at once, quickly, from a model that fills most of a GPU's memory.",
    approach: [
      "Served Gemma 4 with vLLM on GPU.",
      "Put a FastAPI service in front of the engine for the assistant to call.",
      "Tuned concurrency and KV cache settings to balance how many conversations run at once against the memory each one needs.",
    ],
    stack: ["vLLM", "Gemma 4", "FastAPI", "Python", "Docker"],
    outcome: "In UAT with the bank.",
    flow: ["Voice app", "FastAPI", "vLLM", "Gemma 4 on GPU"],
  },
  {
    id: "gpu-benchmarks",
    title: "Benchmarking models across GPUs",
    kicker: "L4 · H100 · H200 · RTX PRO 6000",
    tone: "amber",
    summary: "Gemma and Qwen models deployed and benchmarked on four NVIDIA GPU types.",
    problem: "The same model behaves differently on different GPUs, and the choice affects both speed and cost.",
    approach: [
      "Deployed Gemma and Qwen models on NVIDIA L4, H100, H200 and RTX PRO 6000 GPUs.",
      "Benchmarked each deployment to compare them on equal terms.",
    ],
    stack: ["vLLM", "Gemma", "Qwen", "CUDA", "PyTorch"],
    outcome: "Benchmarks of the same models on each of the four GPU types.",
    flow: ["Model", "Deploy", "Benchmark", "Compare"],
  },
  {
    id: "openstack-h100",
    title: "H100 on a government OpenStack cloud",
    kicker: "OpenStack · RHEL 9 · JFrog",
    tone: "amber",
    summary: "An H100 deployment on OpenStack, on servers without direct internet access.",
    problem: "CUDA and Python dependencies could not be installed straight from the internet on the restricted servers.",
    approach: [
      "Deployed on an NVIDIA H100 instance running RHEL 9 on OpenStack.",
      "Managed CUDA dependencies through JFrog Artifactory.",
    ],
    stack: ["OpenStack", "RHEL 9", "NVIDIA H100", "CUDA", "JFrog Artifactory"],
    outcome: "Running on the H100, with CUDA dependencies from a controlled source.",
    flow: ["JFrog Artifactory", "RHEL 9", "CUDA", "H100"],
  },
  {
    id: "speech",
    title: "Speech-to-text and text-to-speech",
    kicker: "Whisper · Qwen3-TTS",
    tone: "violet",
    summary: "OpenAI Whisper in production, and research towards real-time speech synthesis.",
    problem:
      "A voice assistant needs to hear and to speak. Speech must be generated faster than it plays: a real-time factor (RTF) below 1.",
    approach: [
      "Deployed OpenAI Whisper for speech-to-text.",
      "Worked on Qwen3-TTS R&D towards real-time inference (RTF < 1).",
    ],
    stack: ["OpenAI Whisper", "Qwen3-TTS", "PyTorch", "FastAPI"],
    outcome: "Whisper deployed for speech-to-text; Qwen3-TTS work aimed at RTF below 1.",
    flow: ["Audio in", "Whisper", "LLM", "Qwen3-TTS", "Audio out"],
  },
  {
    id: "evaluation",
    title: "Model evaluation and load testing",
    kicker: "Evaluation pipeline · Load tests",
    tone: "mint",
    summary: "Automatic checks on what the models return, and on how the API holds up.",
    problem: "Reading a handful of outputs by hand doesn't show whether a model or setting change made things worse.",
    approach: [
      "Built an automated pipeline that validates transcriptions and JSON outputs.",
      "Load tested the speech-to-text API.",
    ],
    stack: ["Python", "Evaluation pipeline", "Load testing"],
    outcome: "Model outputs are validated automatically, and the API has been tested under load.",
    flow: ["Test set", "Model", "Validate", "Report"],
  },
  {
    id: "delivery",
    title: "Secure, automated delivery",
    kicker: "Docker · GitHub Actions · AES-GCM",
    tone: "violet",
    summary: "Containerised model services with CI/CD, and an encrypted, scanned inference pipeline.",
    problem: "Model services need repeatable deployments, and a banking client needs the data path secured.",
    approach: [
      "Containerised model services with Docker.",
      "Set up GitHub Actions CI/CD for automated deployment to dev and production servers.",
      "Secured the inference pipeline with RSA + AES-GCM encryption.",
      "Fixed dependency vulnerabilities using pip-audit, bandit and ruff.",
    ],
    stack: ["Docker", "GitHub Actions", "RSA + AES-GCM", "pip-audit", "bandit", "ruff"],
    outcome: "Deployments to dev and production run automatically from the pipeline.",
    flow: ["Commit", "Scan", "Build", "Deploy"],
  },
];
