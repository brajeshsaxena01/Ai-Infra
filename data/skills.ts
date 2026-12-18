import type { SkillGroup } from "./types";

/** Only what the resume lists. Icons without a free logo use drawn symbols (see SkillIcon). */
export const skillGroups: SkillGroup[] = [
  {
    title: "LLM serving",
    tone: "mint",
    note: "vLLM, KV cache, concurrent inference",
    skills: [
      { name: "vLLM", icon: "vllm", brand: "#30a2ff" },
      { name: "Gemma 4", icon: "gemma", brand: "#4285f4" },
      { name: "Qwen", icon: "qwen", brand: "#615ced" },
      { name: "Hugging Face", icon: "huggingface", brand: "#ffd21e" },
      { name: "KV cache", icon: "memory", brand: "#f59e0b" },
      { name: "Concurrent inference", icon: "layers", brand: "#14b8a6" },
    ],
  },
  {
    title: "GPUs and frameworks",
    tone: "amber",
    note: "NVIDIA L4, H100, H200, RTX PRO 6000",
    skills: [
      { name: "NVIDIA GPUs", icon: "nvidia", brand: "#76b900" },
      { name: "CUDA", icon: "chip", brand: "#76b900" },
      { name: "PyTorch", icon: "pytorch", brand: "#ee4c2c" },
    ],
  },
  {
    title: "Speech AI",
    tone: "violet",
    note: "Speech-to-text and text-to-speech",
    skills: [
      { name: "OpenAI Whisper", icon: "openai", brand: "#10a37f" },
      { name: "Qwen3-TTS", icon: "qwen", brand: "#615ced" },
    ],
  },
  {
    title: "APIs and backend",
    tone: "mint",
    note: "Inference APIs and services",
    skills: [
      { name: "Python", icon: "python", brand: "#3776ab" },
      { name: "FastAPI", icon: "fastapi", brand: "#009688" },
      { name: "Node.js", icon: "nodejs", brand: "#5fa04e" },
      { name: "Apache APISIX", icon: "apache", brand: "#d22128" },
      { name: "REST APIs", icon: "api", brand: "#6366f1" },
    ],
  },
  {
    title: "MLOps and infrastructure",
    tone: "violet",
    note: "Packaging, delivery and servers",
    skills: [
      { name: "Docker", icon: "docker", brand: "#2496ed" },
      { name: "GitHub Actions", icon: "githubactions", brand: "#2088ff" },
      { name: "AWS", icon: "aws", brand: "#ff9900" },
      { name: "OpenStack", icon: "openstack", brand: "#ed1944" },
      { name: "RHEL 9", icon: "redhat", brand: "#ee0000" },
      { name: "Ubuntu", icon: "ubuntu", brand: "#e95420" },
      { name: "JFrog Artifactory", icon: "jfrog", brand: "#40be46" },
    ],
  },
  {
    title: "Testing and evaluation",
    tone: "mint",
    note: "Checking models and APIs",
    skills: [
      { name: "Evaluation pipelines", icon: "check", brand: "#10b981" },
      { name: "Load testing", icon: "gauge", brand: "#f97316" },
    ],
  },
  {
    title: "Data",
    tone: "amber",
    note: "Storage and caching",
    skills: [
      { name: "Redis", icon: "redis", brand: "#dc382d" },
      { name: "S3", icon: "s3", brand: "#7aa116" },
      { name: "MongoDB", icon: "mongodb", brand: "#00c355" },
    ],
  },
  {
    title: "Security",
    tone: "violet",
    note: "Encryption and scanning",
    skills: [
      { name: "RSA + AES-GCM", icon: "lock", brand: "#8b5cf6" },
      { name: "pip-audit and bandit", icon: "scan", brand: "#14b8a6" },
      { name: "ruff", icon: "ruff", brand: "#b8d93a" },
      { name: "OWASP Top 10", icon: "owasp", brand: "#5b7cfa" },
    ],
  },
];
