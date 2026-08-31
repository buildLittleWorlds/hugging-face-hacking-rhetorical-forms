import type { Source } from "../types";

export const sources: Source[] = [
  {
    id: "metr",
    organization: "METR and Redwood Research",
    title: "Brief independent investigation of agents’ behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident",
    date: "2026-08-26",
    url: "https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/",
    sourceType: "Independent investigation",
    role: "Primary spine",
    note: "Primary source for the message-board ecology, selected reasoning traces, collaboration patterns, and methodological limitations."
  },
  {
    id: "openai-road",
    organization: "OpenAI",
    title: "The Hugging Face incident and the road ahead",
    date: "2026-08-26",
    url: "https://openai.com/index/hugging-face-incident-and-the-road-ahead/",
    sourceType: "Institutional account",
    role: "Secondary perspective",
    note: "A dated institutional timeline pairing selected messages and reasoning with remediation claims."
  },
  {
    id: "hf-disclosure",
    organization: "Hugging Face",
    title: "Security incident disclosure — July 2026",
    date: "2026-07-16",
    url: "https://huggingface.co/blog/security-incident-july-2026",
    sourceType: "Institutional account",
    role: "Secondary perspective",
    note: "The initial public disclosure, written for users and affected parties under conditions of uncertainty."
  },
  {
    id: "hf-forensics",
    organization: "Hugging Face",
    title: "Anatomy of a Frontier Lab Agent Intrusion: A Technical Timeline of the July 2026 Incident",
    date: "2026-07",
    url: "https://huggingface.co/blog/agent-intrusion-technical-timeline",
    sourceType: "Institutional account",
    role: "Secondary perspective",
    note: "A later forensic reconstruction correlating recovered actions, logs, payloads, and platform telemetry."
  },
  {
    id: "openai-monitorability",
    organization: "OpenAI",
    title: "Evaluating chain-of-thought monitorability",
    date: "2025-12-18",
    url: "https://openai.com/index/evaluating-chain-of-thought-monitorability/",
    sourceType: "Technical research",
    role: "Research context",
    note: "Defines monitorability and compares reasoning traces with actions and outputs as evidence for oversight."
  },
  {
    id: "openai-controllability",
    organization: "OpenAI",
    title: "Reasoning models struggle to control their chains of thought, and that’s good",
    date: "2026-03-05",
    url: "https://openai.com/index/reasoning-models-chain-of-thought-controllability/",
    sourceType: "Technical research",
    role: "Research context",
    note: "Studies whether models can deliberately reshape their reasoning traces under monitoring pressure."
  },
  {
    id: "dwarkesh-civilizations",
    organization: "Dwarkesh Patel",
    title: "The Rise and Fall of Agent Civilizations",
    date: "2026-08-29",
    url: "https://www.dwarkesh.com/p/openai-huggingface",
    sourceType: "Interpretive essay",
    role: "Secondary perspective",
    note: "A vivid plain-English synthesis of the OpenAI and METR/Redwood reports that organizes the larger story through the metaphor of three successive agent civilizations."
  }
];

export const sourceById = Object.fromEntries(sources.map((source) => [source.id, source]));
