export type TopicId =
  | "jogalanyok"
  | "vallalkozok"
  | "gt-alapitas"
  | "gt-szervezet"
  | "kkt-bt"
  | "kft-rt"
  | "megszunes";

export interface TopicMeta {
  id: TopicId;
  shortTitle: string;
  title: string;
  subtitle: string;
  lectureRef: string;
  accentColor: string;
  weightLabel: string;
}

/** 1A. Okirat-Hibavadász (Document Inspector Game) */
export interface DocumentClause {
  id: string;
  label: string;
  text: string;
  isValid: boolean;
  /** Shown when user marks clause as invalid (✗ Hibás) — user picks the best legal reason */
  reasonOptions?: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  lawTrap?: string;
}

export interface DocumentInspectorChallenge {
  id: string;
  topicId: TopicId;
  isOriginalSlide: boolean;
  slideSource?: string;
  title: string;
  docType: string;
  intro: string;
  clauses: DocumentClause[];
  summaryTakeaway: string;
}

/** 1B. Lépcsős Jogeset-Döntőbíró (Multi-step Legal Case Simulator) */
export interface LegalCase {
  id: string;
  topicId: TopicId;
  isOriginalSlide: boolean;
  slideSource?: string;
  title: string;
  story: string;
  question: string;
  /** Step 1: Primary judicial/legal verdict (single choice) */
  verdictOptions: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  /** Step 2: Select ALL applicable legal arguments / traps (multi-select, typically 2-4 true out of 5-6) */
  argumentPrompt: string;
  argumentChips: {
    id: string;
    text: string;
    isTrue: boolean;
  }[];
  detailedSolution: string;
  keyRule: string;
}

/** 2. Villám-Szortírozó (Rapid Bucket Triage) */
export interface SorterBucket {
  id: string;
  label: string;
  shortHint: string;
}

export interface SorterCard {
  id: string;
  prompt: string;
  subtext?: string;
  correctBucketId: string;
  explanation: string;
  isOriginalSlide?: boolean;
}

export interface SorterDeck {
  id: string;
  topicId: TopicId;
  title: string;
  description: string;
  buckets: SorterBucket[];
  cards: SorterCard[];
}

/** 3. Társasági Összehasonlító Mátrix (Kkt / Bt / Kft / Zrt / Nyrt) */
export type CompanyFormKey = "kkt" | "bt" | "kft" | "zrt" | "nyrt";

export interface ComparisonRow {
  id: string;
  aspect: string;
  category: "alapitas" | "toke" | "felelosseg" | "tagsag" | "szervezet";
  values: Record<CompanyFormKey, string>;
  /** Short canonical values used when playing the interactive fill-the-cell game */
  quizValues: Record<CompanyFormKey, string>;
  trapNote?: string;
}

/** 4A. Mondatkiegészítő & Határidő/Szám Duell */
export interface ClozeQuestion {
  id: string;
  topicId: TopicId;
  category: "mondat" | "szam-hatarido" | "szotobbseg";
  isOriginalSlide?: boolean;
  /** Use ___ for the missing slot in the sentence */
  sentence: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

/** 4B. Sorrend-Kirakó (e.g., 7-tier Felszámolási Hitelezői Sorrend, Alapítási/Átalakulási lépések) */
export interface OrderingChallenge {
  id: string;
  topicId: TopicId;
  title: string;
  instruction: string;
  itemsInCorrectOrder: {
    id: string;
    label: string;
    detail: string;
  }[];
  explanation: string;
}

/** 5. Éles ZH-Szimulátor Kérdésbank */
export interface ExamQuestion {
  id: string;
  topicId: TopicId;
  difficulty: "alap" | "csapdas";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/** 6. Kompakt Csapda-Puska Kártyák */
export interface CheatSection {
  heading: string;
  bullets: string[];
}

export interface CheatCard {
  topicId: TopicId;
  title: string;
  oneLiner: string;
  sections: CheatSection[];
  zhTraps: string[];
  mustKnowNumbers: { label: string; value: string }[];
}
