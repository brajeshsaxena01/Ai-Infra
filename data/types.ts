/** Colour carries meaning across the site: serving, hardware and models. */
export type Tone = "mint" | "amber" | "violet";

export type Skill = { name: string; icon: string; /** Main colour of the logo. */ brand: string };
export type SkillGroup = { title: string; tone: Tone; note: string; skills: Skill[] };

export type Role = {
  title: string;
  period: string;
  summary: string;
  points: string[];
};

export type Project = {
  id: string;
  title: string;
  kicker: string;
  tone: Tone;
  summary: string;
  problem: string;
  approach: string[];
  stack: string[];
  outcome: string;
  /** Steps of the small flow drawing, left to right. */
  flow: string[];
};

export type Gpu = {
  name: string;
  architecture: string;
  memory: number;
  memoryType: string;
  /** What Brajesh did on it, from the resume. */
  work: string;
};

export type StackPart = {
  id: string;
  name: string;
  layer: string;
  tone: Tone;
  does: string;
  mine: string;
};

export type LifecycleStep = {
  id: string;
  name: string;
  tone: Tone;
  text: string;
  /** An example of the kind of command used; placeholders, not real settings. */
  example: string;
};
