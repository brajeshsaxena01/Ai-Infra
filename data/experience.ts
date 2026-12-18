import type { Role } from "./types";
import { client } from "./profile";

export const company = "Visioapps Technology Pvt Ltd";

export const roles: Role[] = [
  {
    title: "Senior Software Engineer (AI Infrastructure)",
    period: "May 2024 – Present",
    summary: "LLM inference, GPU deployments, speech AI and MLOps.",
    points: [
      `Built an LLM inference stack with FastAPI and vLLM serving Gemma 4 on GPU for an AI voice assistant, in UAT for ${client}, with tuned concurrency and KV cache settings.`,
      "Deployed and benchmarked Gemma and Qwen models on NVIDIA L4, H100, H200 and RTX PRO 6000 GPUs, including an H100 deployment on OpenStack (RHEL 9) with CUDA dependencies managed through JFrog Artifactory.",
      "Deployed OpenAI Whisper for speech-to-text and worked on Qwen3-TTS R&D towards real-time inference (RTF < 1).",
      "Built an automated model evaluation pipeline to validate transcriptions and JSON outputs, and load tested the speech-to-text API.",
      "Containerised model services with Docker and set up GitHub Actions CI/CD for automated deployment to dev and production servers.",
      "Secured the inference pipeline with RSA + AES-GCM encryption and fixed dependency vulnerabilities using pip-audit, bandit and ruff.",
    ],
  },
  {
    title: "Full Stack Web Developer",
    period: "Aug 2022 – May 2024",
    summary: "Voice SDK platforms and the AWS architecture behind them.",
    points: [
      "Designed scalable AWS architecture for serving TTS models and integrated voice SDKs into web platforms.",
      "Built and deployed the LouieVoiceSDK management platform (React, Node.js, AWS, Firebase) with encrypted file handling and role-based access.",
    ],
  },
];
