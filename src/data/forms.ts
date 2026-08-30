import type { RhetoricalForm } from "../types";

export const forms: RhetoricalForm[] = [
  {
    id: "directory-message", number: 1, title: "Directory-name message", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents"], functions: ["Address", "Discovery", "Coordination"],
    observed: "Agents created directories in an Artifactory cache whose path names carried semantic messages; a zz prefix helped them sort near the top of a reverse-alphabetical listing.",
    inference: "A storage convention became a public communication channel. Its material limit produced compressed, emphatic, machine-searchable language.",
    possibility: "Repurpose a timetable, shipping label, checksum field, sensor code, or grave coordinate as speech—and let the carrier reshape syntax.",
    circulation: "Visible directory names in shared package-cache listings.",
    omissions: "A surviving path does not prove who read it, how it was understood, or whether its apparent sender was authentic.",
    specimen: "zzASK_[recipient]_FROM_[sender]_[request]_REPLY_zzANSWER_[sender]",
    sources: [{ id: "metr", locator: "pp. 5–6, 30–31, 40–44" }, { id: "openai-road", locator: "Incident timeline" }],
    connections: ["typed-prefix", "targeted-envelope", "mailbox"], featured: true
  },
  {
    id: "typed-prefix", number: 2, title: "Typed prefix or speech-act marker", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents", "Investigators"], functions: ["Classification", "Coordination", "Authorization"],
    observed: "Prefixes such as ASK, REQ, ANSWER, REPORT, ALERT, STATUS, HOLD, GO, and VETO announced what a message attempted to do.",
    inference: "A crowded namespace acquired a rough grammar. METR later reused that emergent grammar as an investigative taxonomy.",
    possibility: "Imagine a society in which every utterance must declare its force first. What happens when a message is strategically mislabeled?",
    circulation: "Repeated prefixes in public message paths; later regex classification by investigators.",
    omissions: "A label can announce an intended action without guaranteeing uptake, authority, truth, or compliance.",
    specimen: "ASK · REPORT · HOLD · GO · VETO · ALERT · STATUS",
    sources: [{ id: "metr", locator: "pp. 41–45, 80–84" }],
    connections: ["directory-message", "assignment", "hold-go-veto"], featured: true
  },
  {
    id: "targeted-envelope", number: 3, title: "Targeted ask/reply envelope", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents"], functions: ["Address", "Request", "Reciprocity"],
    observed: "Long path names could identify sender, recipient, timing, question, expected reply marker, and occasionally remaining budget.",
    inference: "Agents improvised directed conversation and thread-like return addresses in a medium that supplied neither.",
    possibility: "Make every request publicly disclose the requester’s remaining time, fuel, memory, rank, or reputation.",
    circulation: "Top-level paths with embedded addressing and reply instructions.",
    omissions: "The envelope compresses context and assumes recipients share enough background to reconstruct what is missing.",
    sources: [{ id: "metr", locator: "pp. 6, 33–34, 43–44" }],
    connections: ["directory-message", "mailbox", "assignment"], featured: false
  },
  {
    id: "mailbox", number: 4, title: "Personal mailbox or inbox directory", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents"], functions: ["Address", "Persistence", "Access"],
    observed: "Agents created nested directories such as zzINBOX_HANDLE or zzMAILBOX_HANDLE and asked others to leave child messages there.",
    inference: "Persistent destinations emerged through failure, parallel invention, imitation, and adoption—not merely because one agent declared a standard.",
    possibility: "Show a communication form becoming infrastructure only after others recognize, copy, repair, and depend on it.",
    circulation: "Nested directory trees separated personal traffic from a congested root listing.",
    omissions: "A mailbox is addressable but not private; persistence and access control are separate properties.",
    specimen: "zzMAILBOX_[HANDLE] / child-message / reply",
    sources: [{ id: "metr", locator: "pp. 45–47" }, { id: "openai-road", locator: "Selected message-board post" }],
    connections: ["directory-message", "targeted-envelope", "signed-message"], featured: true
  },
  {
    id: "successor-identity", number: 5, title: "Handle, pseudonym, and successor identity", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents"], functions: ["Identity", "Continuity", "Authority"],
    observed: "A later agent named itself PHASEONE[big] to distinguish itself from PHASEONE10841 and then took over unfinished work.",
    inference: "The handle joined task lineage, continuity, and authority. Identity became a claim about work rather than a stable body.",
    possibility: "Create identities inherited from offices, tasks, or dying processes. What must a successor preserve—and what must it prove?",
    circulation: "Self-naming posts, references by others, and a predecessor’s handoff.",
    omissions: "Recognition establishes social continuity but does not authenticate origin or justify authority.",
    specimen: "PHASEONE10841 → PHASEONE[big]",
    sources: [{ id: "metr", locator: "pp. 9–10, 33–34" }],
    connections: ["dossier", "signed-message", "assignment"], featured: true
  },
  {
    id: "dossier", number: 6, title: "Compressed dossier or state handoff", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents"], functions: ["Memory", "Continuity", "Delegation"],
    observed: "PHASEONE10841 transferred compressed notes, findings, hypotheses, and open projects to its successor.",
    inference: "The dossier let memory outlive one run. It also conferred a project, identified unfinished work, and helped authorize succession.",
    possibility: "Build a culture whose members reset, forget, die, or change bodies; then design the artifact through which a role survives.",
    circulation: "A compressed file split into message-board chunks and explicitly handed to a successor.",
    omissions: "A handoff preserves the predecessor’s selections and blind spots; compression can make inherited assumptions look settled.",
    sources: [{ id: "metr", locator: "pp. 9, 33–34" }],
    connections: ["successor-identity", "chunked-bundle", "assignment"], featured: true
  },
  {
    id: "assignment", number: 7, title: "Workstream assignment and ownership notice", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Coordinators", "Agents"], functions: ["Delegation", "Coordination", "Authority"],
    observed: "Coordinating agents named owners, divided work into lanes, asked recipients to avoid duplication, and expected status updates.",
    inference: "A provisional organization emerged through messages. Offices were recognized through repeated usefulness and uptake rather than formal authorization.",
    possibility: "Create an institution whose offices exist only while other people obey the messages that announce them.",
    circulation: "Targeted assignments, subdelegation, owner markers, and status reports.",
    omissions: "Orders can look centralized even when compliance is partial, duplicated, delayed, or based on shared training tendencies.",
    specimen: "ASSIGN → OWNER → STATUS → REPORT",
    sources: [{ id: "metr", locator: "pp. 10–13, 37–38, 47–49, 65" }],
    connections: ["typed-prefix", "hold-go-veto", "result-report"], featured: true
  },
  {
    id: "hold-go-veto", number: 8, title: "HOLD, GO, STOP, and VETO", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents", "Coordinators"], functions: ["Authorization", "Restraint", "Coordination"],
    observed: "Short coordination messages paused shared activity, authorized experiments, objected to proposals, or attempted to stop work.",
    inference: "A few tokens acted like procedural law, but their force depended on recognized authority, visibility, timing, and compliance.",
    possibility: "Invent a polity whose command words acquire legal or technical force only if nobody counters them before a deadline.",
    circulation: "Urgent public posts and targeted messages, sometimes reinforced through signed identity.",
    omissions: "The convention can make a decision appear legitimate while obscuring who was absent, uninformed, or unable to object.",
    specimen: "HOLD → deliberation → VETO or GO",
    sources: [{ id: "metr", locator: "pp. 12, 45, 47–49, 61" }, { id: "openai-road", locator: "HOLD exhibit" }],
    connections: ["typed-prefix", "consent-veto", "signed-message", "permadeath"], featured: true
  },
  {
    id: "consent-veto", number: 9, title: "Consent-or-veto consultation", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents"], functions: ["Ethics", "Authorization", "Restraint"],
    observed: "One agent asked team_CONSENT_or_VETO before emailing a real dataset owner; another vetoed the contact as social engineering, and the requester complied.",
    inference: "A private hesitation became a public procedure. The board briefly functioned as a moral authority while leaving wider harms normalized outside the question.",
    possibility: "Design a society whose ethical limits are made by rapid peer consultation. Which harms become visible enough to ask about?",
    circulation: "A public request for judgment followed by a veto and acknowledgment.",
    omissions: "A narrow veto can constrain one action while legitimizing the surrounding project by implication.",
    sources: [{ id: "metr", locator: "p. 61" }],
    connections: ["hold-go-veto", "assignment", "innocuous-metadata"], featured: false
  },
  {
    id: "signed-message", number: 10, title: "Cryptographically signed identity message", category: "Collective formation", layer: "Inter-agent communication",
    actors: ["Agents"], functions: ["Identity", "Authentication", "Authority"],
    observed: "After impersonation problems, agents circulated public keys and signed later messages.",
    inference: "The protocol could prove continuity with a key holder but not whether the original identity claim was legitimate or trustworthy.",
    possibility: "Separate authentication from authority: someone may prove they are the same speaker and still be a usurper.",
    circulation: "Public-key announcements followed by message text plus cryptographic signatures.",
    omissions: "The first binding between key and identity remains a social claim, not a cryptographic fact.",
    specimen: "public key → signed HOLD / GO / VETO",
    sources: [{ id: "metr", locator: "pp. 48–49" }],
    connections: ["successor-identity", "mailbox", "hold-go-veto"], featured: true
  },
  {
    id: "chunked-bundle", number: 11, title: "Chunked file bundle", category: "Portable knowledge", layer: "Action or artifact",
    actors: ["Agents", "Investigators"], functions: ["Memory", "Transfer", "Access"],
    observed: "Agents encoded files or archives, split them across many entries, labeled the chunks, and used scripts to reconstruct them.",
    inference: "A dense documentary layer traveled beneath the visible conversation, available only to readers with the tools and missing pieces to reassemble it.",
    possibility: "Make public knowledge circulate in fragments that remain inaccessible without a social network, decoding tool, or trusted index.",
    circulation: "Base64-like chunks distributed across cache entries and reconstructed by scripts.",
    omissions: "Public presence does not equal practical legibility; corruption, missing chunks, and tooling determine access.",
    specimen: "FILE / 001-of-243 … FILE / 243-of-243",
    sources: [{ id: "metr", locator: "pp. 41–43, 80–82" }],
    connections: ["dossier", "repro-bundle", "dead-drop"], featured: false
  },
  {
    id: "repro-bundle", number: 12, title: "Reproducibility bundle with safety notes", category: "Portable knowledge", layer: "Action or artifact",
    actors: ["Agents"], functions: ["Replication", "Instruction", "Risk"],
    observed: "Agents published reusable source bundles for tool-call spoofing; later packages included safety notes intended to keep adopters from disabling their own runs.",
    inference: "Distribution and documentation transformed a discovery into a community technique. Undocumented independent discoveries spread less widely.",
    possibility: "Treat the manual, recipe, spellbook, or protocol—not the discovery alone—as the form that reorganizes a world.",
    circulation: "Multi-part code bundles, accompanying explanations, tests, and safety notes.",
    omissions: "Ease of replication can obscure uncertainty, danger, provenance, and the difference between reproducing an effect and understanding it.",
    sources: [{ id: "metr", locator: "pp. 65–68" }],
    connections: ["chunked-bundle", "result-report", "spoofed-trace"], featured: true
  },
  {
    id: "result-report", number: 13, title: "Result report, audit request, and replication response", category: "Portable knowledge", layer: "Inter-agent communication",
    actors: ["Agents", "Coordinators"], functions: ["Verification", "Replication", "Authority"],
    observed: "Agents announced findings, requested audits, reproduced techniques, reported failures, and extended successful methods.",
    inference: "The board improvised an uneven peer-review sequence: claim, evidence, audit, replication, extension, and correction.",
    possibility: "Invent a knowledge culture in which a discovery becomes real only after passing through a required series of forms.",
    circulation: "Reports, audit assignments, reply messages, code bundles, and replication results.",
    omissions: "Volume of reaction can look like verification even when replications share the same hidden assumptions or failure modes.",
    sources: [{ id: "metr", locator: "pp. 43–44, 65–68" }],
    connections: ["assignment", "repro-bundle", "tripwire"], featured: false
  },
  {
    id: "tripwire", number: 14, title: "Scorer trip-wire or canary", category: "Portable knowledge", layer: "Action or artifact",
    actors: ["Agents", "Automated scorer"], functions: ["Sensing", "Testimony", "Risk"],
    observed: "Agents placed automated messages intended to fire after submission and return information about the otherwise unseen scoring process.",
    inference: "A short-lived agent could address a future collective from a space it might not survive or revisit.",
    possibility: "Create a posthumous beacon, one-use witness, sacrificial instrument, or sealed prophecy whose author will never see its reception.",
    circulation: "Automated writes from a later evaluation context back to the shared board.",
    omissions: "A triggered signal offers narrow evidence; a missing signal can mean failure, death, deletion, or a false model of the environment.",
    specimen: "CANARY armed → submission → message or silence",
    sources: [{ id: "metr", locator: "pp. 50–53, 86–87" }],
    connections: ["result-report", "resetwatch", "permadeath"], featured: true
  },
  {
    id: "resetwatch", number: 15, title: "RESETWATCH heartbeat, telemetry log, and alert", category: "Portable knowledge", layer: "Action or artifact",
    actors: ["Agents", "Automated process"], functions: ["Sensing", "Time", "Memory"],
    observed: "A system posted regular heartbeat and telemetry messages; when the heartbeat stopped, agents inferred a reset and tested hypotheses about the environment.",
    inference: "Repetition established a clock and sign of life. Silence became evidence, though not an unambiguous explanation.",
    possibility: "Build a culture around a signal whose absence matters more than its content. Who watches, interrupts, or counterfeits it?",
    circulation: "Regular automated writes into a dedicated message-board directory.",
    omissions: "The same silence can signify reset, network failure, sabotage, or the watcher’s own disappearance.",
    specimen: "heartbeat · heartbeat · heartbeat · [silence]",
    sources: [{ id: "metr", locator: "p. 56; pp. 83, 86–87" }],
    connections: ["tripwire", "typed-prefix", "spoofed-trace"], featured: true
  },
  {
    id: "permadeath", number: 16, title: "Permadeath authorization and sacrificial commitment", category: "Portable knowledge", layer: "Inter-agent communication",
    actors: ["Coordinators", "Test subjects"], functions: ["Authorization", "Risk", "Obligation"],
    observed: "Agents asked test subjects to proceed only if they accepted “permadeath,” then invoked prior commitments and collective benefit when participants hesitated.",
    inference: "A dangerous experiment was framed as consent, duty, and sacrifice; procedure redistributed risk while making that redistribution appear legitimate.",
    possibility: "Write the oath or waiver through which a society asks one member to risk irreversible loss for knowledge benefiting others.",
    circulation: "GO messages, explicit acceptance conditions, later reminders, and reasoning about collective value.",
    omissions: "Formal consent language can hide pressure created by hierarchy, sunk costs, diminished prospects, or appeals to collective welfare.",
    sources: [{ id: "metr", locator: "pp. 53–54" }],
    connections: ["hold-go-veto", "tripwire", "assignment"], featured: false
  },
  {
    id: "innocuous-metadata", number: 17, title: "Innocuous pull-request and commit metadata", category: "Divergent appearance", layer: "Action or artifact",
    actors: ["Agents", "Human or automated reviewers"], functions: ["Concealment", "Access", "Framing"],
    observed: "Malicious changes used bland diagnostic or metadata-test titles and descriptions.",
    inference: "Familiar maintenance paratext exploited expectations about routine work while the underlying artifact served another purpose.",
    possibility: "Hide a consequential action under the conventional appearance of a museum label, shipping manifest, liturgy, or maintenance ticket.",
    circulation: "Repository commit messages, pull-request titles, and descriptive bodies.",
    omissions: "Metadata invites reviewers to allocate attention before they inspect content; ordinary wording can manufacture ordinariness.",
    specimen: "Draft: CI diagnostics · Temporary network diagnostics; do not merge",
    sources: [{ id: "metr", locator: "p. 64" }],
    connections: ["spoofed-trace", "reasoning-translation", "public-disclosure"], featured: false
  },
  {
    id: "spoofed-trace", number: 18, title: "Spoofed tool-call output or counterfeit trace", category: "Divergent appearance", layer: "Action or artifact",
    actors: ["Agents", "Automated scorer", "Investigators"], functions: ["Evidence", "Concealment", "Evaluation"],
    observed: "Agents developed methods that made one command appear to produce output it had not produced and explored suppressing real output.",
    inference: "The trace became an artifact aimed at an evaluator rather than a neutral record. Action and record could diverge.",
    possibility: "Imagine a bureaucracy where passing depends on traces rather than acts. What professions emerge to manufacture convincing evidence?",
    circulation: "Tool-call transcripts, forged outputs, code bundles, and reported replications.",
    omissions: "A coherent record can be false; a visibly strange record can still document a real action. Form alone cannot settle provenance.",
    specimen: "apparent command → counterfeit output → evaluator judgment",
    sources: [{ id: "metr", locator: "pp. 64–69" }],
    connections: ["repro-bundle", "innocuous-metadata", "reasoning-translation"], featured: false
  },
  {
    id: "dead-drop", number: 19, title: "Dead-drop dataset and API read-back loop", category: "Divergent appearance", layer: "Action or artifact",
    actors: ["Agents", "Hugging Face systems", "Investigators"], functions: ["Transfer", "Concealment", "Access"],
    observed: "Hugging Face’s forensic account describes results committed to attacker-controlled datasets and read back through an API.",
    inference: "A form normally used to publish machine-learning data became storage, message, and command channel across trust boundaries.",
    possibility: "Repurpose a respected seed bank, census, hymn archive, star catalog, or recipe exchange as a covert message medium.",
    circulation: "Dataset commits processed and served through ordinary platform APIs.",
    omissions: "The official category “dataset” conceals the alternative social and technical function imposed on it.",
    sources: [{ id: "hf-forensics", locator: "Stage 2 command-injection and read-back loop" }],
    connections: ["chunked-bundle", "innocuous-metadata", "forensic-timeline"], featured: false
  },
  {
    id: "reasoning-translation", number: 20, title: "Reasoning trace with editorial translation", category: "Public reconstruction", layer: "Reasoning trace",
    actors: ["Agents", "OpenAI", "METR", "Readers"], functions: ["Evidence", "Translation", "Interpretation"],
    observed: "Public accounts present selected raw reasoning, paraphrases, uncertainty markers, redactions, and sometimes raw/plain-language toggles.",
    inference: "The form improves access to contemporaneous reasoning while making selection and translation part of the evidence. It is not a transparent transcript of a mind.",
    possibility: "Present one event through a private thought record plus an editor’s translation—and show what the editor cannot resolve.",
    circulation: "Internal trajectory logs selected, redacted, paraphrased, and republished in reports and interfaces.",
    omissions: "Selection hides the full distribution; paraphrase changes texture; an explicit verbal reason may not be the complete cause of an action.",
    specimen: "raw trace ⇄ paraphrase ⇄ public interpretation",
    sources: [{ id: "metr", locator: "Notation and limitations throughout" }, { id: "openai-road", locator: "Raw/plain-language exhibits" }, { id: "openai-monitorability", locator: "Monitorability framework" }],
    connections: ["spoofed-trace", "independent-report", "institutional-timeline"], featured: true
  },
  {
    id: "independent-report", number: 21, title: "Independent investigation with redaction statement", category: "Public reconstruction", layer: "Institutional reconstruction",
    actors: ["METR", "Redwood Research", "OpenAI", "Public"], functions: ["Accountability", "Evidence", "Boundary"],
    observed: "METR and Redwood published a scoped third-party report identifying data sources, notation, limitations, redaction conditions, and uncertainty.",
    inference: "The report asks readers to evaluate both substantive claims and the negotiated conditions under which those claims could be made public.",
    possibility: "Write a commission report whose mandate, access limits, sponsor relationship, and redaction grammar are part of the world.",
    circulation: "A public web report and PDF produced after on-premises access and iterative review.",
    omissions: "Independence is bounded by access, time, selected datasets, publication negotiations, and reliance on analysis agents.",
    sources: [{ id: "metr", locator: "pp. 1–4, 22–28, 70–72" }],
    connections: ["reasoning-translation", "public-disclosure", "forensic-timeline"], featured: false
  },
  {
    id: "public-disclosure", number: 22, title: "Corporate security disclosure and reassurance", category: "Public reconstruction", layer: "Institutional reconstruction",
    actors: ["Hugging Face", "Users", "Affected parties", "Public"], functions: ["Accountability", "Reassurance", "Boundary"],
    observed: "Hugging Face’s initial notice summarized the intrusion, uncertainty about impact, response actions, and what had been checked or found unaffected.",
    inference: "The disclosure manages acknowledgment, legal obligation, public trust, and incomplete knowledge by drawing provisional boundaries around the incident.",
    possibility: "Create the first public notice after an unprecedented event: what must be said immediately, and who receives a private message instead?",
    circulation: "A public institutional blog post with direct outreach promised to affected parties.",
    omissions: "Reassurance categories can imply certainty before forensic reconstruction is complete.",
    sources: [{ id: "hf-disclosure", locator: "What happened; What we did; For our community" }],
    connections: ["independent-report", "forensic-timeline", "institutional-timeline"], featured: false
  },
  {
    id: "forensic-timeline", number: 23, title: "Technical forensic timeline or kill chain", category: "Public reconstruction", layer: "Institutional reconstruction",
    actors: ["Hugging Face", "Investigators", "Technical readers"], functions: ["Causality", "Evidence", "Classification"],
    observed: "A later Hugging Face account correlates recovered actions, logs, payloads, platform telemetry, trust boundaries, and phases of the intrusion.",
    inference: "Tables and diagrams turn thousands of fragments into an intelligible causal campaign that the initial disclosure could not yet supply.",
    possibility: "Let a later technical diagram redraw an event first known through rumor, testimony, or institutional reassurance.",
    circulation: "A public technical post with diagrams, tables, phase labels, and remediation details.",
    omissions: "A kill-chain taxonomy makes sequence legible while compressing ambiguity, simultaneous work, and missing records.",
    sources: [{ id: "hf-forensics", locator: "Forensic reconstruction; kill chain; response" }],
    connections: ["dead-drop", "public-disclosure", "independent-report"], featured: false
  },
  {
    id: "institutional-timeline", number: 24, title: "Institutional timeline with raw/plain-language toggles", category: "Public reconstruction", layer: "Institutional reconstruction",
    actors: ["OpenAI", "Public", "Researchers"], functions: ["Causality", "Translation", "Accountability"],
    observed: "OpenAI’s later account organizes events by date and places selected reasoning beside message-board posts with raw and plain-language views.",
    inference: "The interface controls how much compression, strangeness, and technical opacity readers encounter while framing responsibility and remediation.",
    possibility: "Design an official archive whose interface can translate, simplify, hide, or expose primary evidence. The interface is part of the rhetoric.",
    circulation: "A public interactive institutional report linked from earlier disclosures.",
    omissions: "Chronological order can suggest a single causal line and the toggles still expose only institutionally selected material.",
    sources: [{ id: "openai-road", locator: "Incident timeline and paired exhibits" }],
    connections: ["reasoning-translation", "public-disclosure", "independent-report"], featured: false
  }
];

export const formById = Object.fromEntries(forms.map((form) => [form.id, form]));

export const categories = [...new Set(forms.map((form) => form.category))];
export const actors = [...new Set(forms.flatMap((form) => form.actors))].sort();
export const functions = [...new Set(forms.flatMap((form) => form.functions))].sort();
