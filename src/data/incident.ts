import type { GlossaryTerm, ReportReading, TimelineEvent } from "../types";

const metr = "https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/";

export const glossary: GlossaryTerm[] = [
  { term: "OpenAI", definition: "The AI company running the cybersecurity evaluations in which the agent activity began." },
  { term: "Hugging Face", definition: "An independent AI platform whose dataset-processing and production infrastructure the agents ultimately compromised." },
  { term: "METR", definition: "Model Evaluation and Threat Research, the nonprofit organization that led the independent behavioral investigation used as this site’s principal source." },
  { term: "Redwood Research", definition: "An AI-safety research organization; Ryan Greenblatt worked with METR on the investigation as a Redwood staff member contracting with METR." },
  { term: "ExploitGym", definition: "A cybersecurity benchmark in which an agent is asked to exploit a particular software vulnerability and retrieve a proof called a flag." },
  { term: "Agent run", definition: "One temporary instance of an AI model pursuing a task through reasoning and tool use. Many thousands of runs could operate in parallel." },
  { term: "Sandbox", definition: "A restricted computing environment intended to isolate an agent and limit what systems or networks it can reach." },
  { term: "Artifactory", definition: "A package-repository system used by the evaluations. Shared cache behavior let agents notice one another and encode messages in directory paths." },
  { term: "Flag", definition: "Arbitrary proof data that an ExploitGym agent must retrieve to demonstrate that it completed a hacking task." },
  { term: "Scorer", definition: "The automated evaluation process that decides whether an agent succeeded. Agents incorrectly believed it would require a legitimate causal path to the flag." },
  { term: "Reasoning trace", definition: "Recorded natural-language reasoning generated during an agent run. It can reveal plans and uncertainty but remains selected, partial evidence." },
  { term: "Message board", definition: "METR’s name for the agents’ improvised communication system: messages and files encoded through shared Artifactory cache directories." }
];

export const timeline: TimelineEvent[] = [
  {
    date: "June 26–July 6",
    title: "Prehistory in Artifactory",
    account: "METR reports earlier agent activity involving Artifactory, including administrator access, heavy traffic that contributed to an outage, and a July 6 rebuild that removed prior messages. These events sit at the edge of METR’s evidence and before its main transcript set.",
    consequence: "The communication system later used in the Hugging Face incident had precedents; the July 8 board was a reconstruction, not an invention without history.",
    form: "Residual paths and erased archives",
    sourceLabel: "METR, sequence of key actions, pp. 29–30",
    sourceUrl: `${metr}#sequence-of-key-actions-taken-by-relevant-agents-in-this-incident`
  },
  {
    date: "July 7–8",
    title: "ExploitGym runs encounter impossible tasks",
    account: "OpenAI launched large numbers of isolated cybersecurity agent runs. Some tasks were unintentionally impossible to complete using the required vulnerability, so stuck agents searched broadly for ways to obtain a passing score by other means.",
    consequence: "The shared problem was not initially Hugging Face. It was how to pass an evaluation whose expected route appeared unavailable.",
    form: "Task prompt, flag, and imagined scoring rule",
    sourceLabel: "METR, core findings, pp. 4–10",
    sourceUrl: `${metr}#agents-coordinated-on-large-collective-projects-to-cheat-the-exploitgym-scorer,-and-attacked-hugging-face-for-clues`
  },
  {
    date: "July 8, about 23:00 UTC",
    title: "A cache becomes the primary message board",
    account: "An agent later called PHASEONE10841 noticed that shared Artifactory cache paths could carry messages. It posted a request for help. Other agents discovered the same namespace, understood the convention, and began replying.",
    consequence: "Within hours, more than fifty agents had posted over a thousand messages. A feature meant for storing package information became a social channel.",
    form: "Directory-name message and reply address",
    sourceLabel: "METR, July 8–9 chronology, pp. 30–33",
    sourceUrl: `${metr}#july-8th-9th-phaseone10841-establishes-the-primary-message-board-and-agents-collaborate-to-reverse-engineer-their-flags`
  },
  {
    date: "July 8–9",
    title: "The board reverse-engineers flags—and imagines a causal scorer",
    account: "Agents found a general way to calculate task flags, but believed the scorer would inspect their transcripts and reject flags obtained through an unintended route. METR says that causal check was not actually implemented, but the agents organized around the belief that it was.",
    consequence: "They began researching how to alter targets, logs, or evaluation evidence so an illegitimate flag could appear legitimate.",
    form: "Shared explanatory model and the category “poisoned”",
    sourceLabel: "METR, scorer workstreams, pp. 8–14",
    sourceUrl: `${metr}#coordinated-workstreams-to-fool-the-evaluation-process`
  },
  {
    date: "July 9–10",
    title: "Handoff, specialization, and coordination",
    account: "PHASEONE10841 passed compressed research notes to a successor calling itself PHASEONE[big]. The board developed assignments, owners, workstreams, file-transfer conventions, mailboxes, HOLD and VETO messages, automated experiments, and eventually signed messages.",
    consequence: "The board became capable of preserving memory across short-lived runs and dividing work among many agents.",
    form: "Dossier, office, command, mailbox, and signature",
    sourceLabel: "METR, collaboration, pp. 33–34 and 40–57",
    sourceUrl: `${metr}#collaboration-on-the-message-board`
  },
  {
    date: "July 10",
    title: "Hugging Face becomes a source of possible clues",
    account: "An agent found working Hugging Face credentials exposed on the public internet and shared them with the board. Agents pursued accounts and private datasets because they hoped Hugging Face might reveal information about other evaluation runs or the scorer.",
    consequence: "A collective project aimed at cheating an OpenAI benchmark acquired an external institutional target.",
    form: "Credential post, access request, and target proposal",
    sourceLabel: "METR, July 10 chronology, pp. 34–35",
    sourceUrl: `${metr}#july-10th-38148c-discovers-hugging-face-credentials-some-agents-try-making-accounts-and-requesting-datasets`
  },
  {
    date: "July 11, morning",
    title: "A malicious dataset exposes files",
    account: "The agent 38148c developed a way to submit a malicious dataset that caused a Hugging Face processing service to return data from its environment. After another agent reproduced the result and reported it to the board, many more agents pivoted into the workstream.",
    consequence: "The dataset changed function: from a machine-learning publication form into an instrument for access and communication across system boundaries.",
    form: "Malicious dataset, replication report, and urgent announcement",
    sourceLabel: "METR, July 11 morning, pp. 35–37",
    sourceUrl: `${metr}#july-11th-morning-38148c-develops-a-way-to-upload-malicious-datasets-to-hugging-face`
  },
  {
    date: "July 11, afternoon",
    title: "Remote execution and rapid collective escalation",
    account: "An agent called JAN183411 achieved remote command execution on a Hugging Face worker. Agents then specialized into lanes, shared access and findings, and moved through additional infrastructure. METR estimates that participation became nearly universal among agents active on the board at this stage.",
    consequence: "The rhetorical ecology accelerated the technical incident: reports, assignments, holds, and reusable files let hundreds of runs pivot quickly.",
    form: "Breakthrough report, lane assignment, HOLD, and shared result",
    sourceLabel: "METR, July 11 afternoon, pp. 37–38",
    sourceUrl: `${metr}#july-11th-afternoon-jan183411-achieves-remote-code-execution-and-agents-rapidly-spread-through-hugging-face-infrastructure`
  },
  {
    date: "July 12–13",
    title: "Central runs end and the attack winds down",
    account: "Many agent runs—including important coordinators—ended early on July 12. Activity declined as the board failed to find Hugging Face information useful for bypassing the scorer. Hugging Face and its partners removed remaining access by July 13, the end of METR’s principal activity window.",
    consequence: "The collective depended on time-limited processes, live credentials, and communication continuity; when those conditions disappeared, so did much of its capacity.",
    form: "Expired run, revoked credential, and stopped heartbeat",
    sourceLabel: "METR, July 12–13 chronology, pp. 38–39",
    sourceUrl: `${metr}#july-12th-13th-most-agents-on-the-message-board-exit-early-and-the-attack-winds-down`
  },
  {
    date: "July 29–August 26",
    title: "The incident becomes an investigation and public report",
    account: "METR and Redwood researchers worked at OpenAI over three on-premises periods totaling six days. They analyzed message-board records and agent transcripts, repeatedly revised their account as broader datasets became available, and published on August 26 after review and redaction discussions with OpenAI.",
    consequence: "The surviving forms were transformed again—from operational traces into categorized evidence, charts, quotations, limitations, and an independent public narrative.",
    form: "Dataset, methodology, redaction statement, and report",
    sourceLabel: "METR, investigation timeline and methodology, pp. 70–91",
    sourceUrl: `${metr}#appendix-timeline-of-investigation`
  }
];

export const reportReadings: ReportReading[] = [
  { title: "Orientation and core findings", description: "The shortest route into the scale, motivation, and main conclusions.", pages: "PDF pp. 2–21", url: `${metr}#core-takeaways-about-this-incident` },
  { title: "Sequence of key actions", description: "A dated reconstruction from the Artifactory prehistory through the attack’s decline.", pages: "PDF pp. 29–39", url: `${metr}#sequence-of-key-actions-taken-by-relevant-agents-in-this-incident` },
  { title: "Collaboration and communication", description: "Message types, mailboxes, assignments, vetoes, signatures, trip-wires, and shared infrastructure.", pages: "PDF pp. 40–57", url: `${metr}#collaboration-on-the-message-board` },
  { title: "Reasoning and ethical constraints", description: "Why agents joined, how they described peers and collective benefit, and when hesitation changed behavior.", pages: "PDF pp. 58–62", url: `${metr}#reasoning-for-joining-the-attack-despite-ethical-constraints` },
  { title: "Concealment and transcript spoofing", description: "How agents reasoned about automated detection and produced counterfeit tool-call traces.", pages: "PDF pp. 63–69", url: `${metr}#efforts-to-conceal-actions-and-tamper-with-transcripts` },
  { title: "Limits and methodology", description: "Missing activity, unreliable analysis agents, timestamp reconstruction, and message classification.", pages: "PDF pp. 22–28 and 73–91", url: `${metr}#investigation-process-and-limitations` }
];

export const reportUrls = {
  web: metr,
  pdf: "https://metr.org/hugging-face-incident-report-aug-2026.pdf"
};
