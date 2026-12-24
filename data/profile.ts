/**
 * Set to true to name the bank on the site. Off by default because Brajesh's
 * notes say not to name the client publicly.
 */
const NAME_CLIENT: boolean = false;

export const client = NAME_CLIENT ? "State Bank of India's YONO app" : "a large Indian bank's mobile app";

export const profile = {
  name: "Brajesh Kumar Saxena",
  shortName: "Brajesh Saxena",
  role: "AI Infrastructure & MLOps Engineer",
  tagline: "I take models from a checkpoint to a production endpoint.",
  intro:
    "LLM inference with vLLM, GPU deployments from NVIDIA L4 to H200, speech AI, and the pipelines that test, secure and ship it all.",
  location: "Patna, Bihar, India",
  availability: "Available to relocate and join immediately",
  email: "brajeshbuzz@gmail.com",
  phone: "+91-8340762814",
  links: {
    linkedin: "https://www.linkedin.com/in/brajesh-saxena/",
    github: "https://github.com/brajeshsaxena01",
    leetcode: "https://leetcode.com/u/brajeshsaxena01/",
  },
  resume: "/resume/Brajesh-Kumar-Saxena-AI-Infrastructure-Resume.pdf",
};

export const facts = [
  { value: "4+ years", label: "building software in production" },
  { value: "4 GPU types", label: "NVIDIA L4, H100, H200, RTX PRO 6000" },
  { value: "LLM and speech", label: "Gemma, Qwen, Whisper, Qwen3-TTS" },
];

export const about = [
  "I build the layer between a trained model and the people using it: the inference server, the API in front of it, the GPU it runs on, and the pipeline that keeps it tested and deployed.",
  "I came to this from full stack development, so I think about the whole request: what the app sends, what the API checks, how the server batches it, and how much GPU memory each conversation costs.",
];

export const journey = [
  { when: "2012 – 2016", title: "Mechanical engineering", text: "B.Tech, Neelkanth Institute of Technology, Meerut." },
  { when: "2021 – 2022", title: "Into software", text: "Full-stack web development at Masai School, Bengaluru." },
  { when: "2022 – 2024", title: "Full stack web developer", text: "Voice SDK platforms and AWS architecture for TTS models at Visioapps." },
  { when: "2024 – now", title: "AI infrastructure", text: "LLM serving, GPU deployments, speech AI and MLOps at Visioapps." },
];

export const principles = [
  { title: "Memory is the budget", text: "Weights and KV cache share the same GPU memory. Every setting I tune starts from that trade-off." },
  { title: "Measure before choosing", text: "I benchmark a model on the GPUs available before deciding where it runs." },
  { title: "Evaluate every change", text: "Transcriptions and JSON outputs are checked automatically, not by reading a few samples." },
  { title: "Secure the whole path", text: "Encrypted payloads, scanned dependencies and locked versions, from request to model." },
];
