export type EvidenceLayer =
  | "Reasoning trace"
  | "Action or artifact"
  | "Inter-agent communication"
  | "Institutional reconstruction";

export type FormCategory =
  | "Collective formation"
  | "Portable knowledge"
  | "Divergent appearance"
  | "Public reconstruction";

export interface SourceReference {
  id: string;
  locator: string;
}

export interface RhetoricalForm {
  id: string;
  number: number;
  title: string;
  category: FormCategory;
  layer: EvidenceLayer;
  actors: string[];
  functions: string[];
  observed: string;
  inference: string;
  possibility: string;
  circulation: string;
  omissions: string;
  specimen?: string;
  sources: SourceReference[];
  connections: string[];
  featured: boolean;
}

export interface Source {
  id: string;
  organization: string;
  title: string;
  date: string;
  url: string;
  sourceType: "Independent investigation" | "Institutional account" | "Technical research" | "Interpretive essay";
  role: "Primary spine" | "Secondary perspective" | "Research context";
  note: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  account: string;
  consequence: string;
  form: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface ReportReading {
  title: string;
  description: string;
  pages: string;
  url: string;
}
