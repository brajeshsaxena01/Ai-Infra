/** Captions for the hero, one per camera stop as the GPU opens up. */
export const tour = [
  {
    label: "01 · Memory",
    title: "Memory is the budget",
    text: "Stacks of high-bandwidth memory hold the model's weights and the KV cache of every conversation. What fits here decides how many users one GPU can serve.",
  },
  {
    label: "02 · Compute",
    title: "One token at a time",
    text: "The processor runs a forward pass for each new token. Batching many conversations into each pass keeps it busy.",
  },
  {
    label: "03 · Serving",
    title: "Out to the user",
    text: "vLLM schedules the work and a FastAPI service streams the answer back, token by token.",
  },
];
