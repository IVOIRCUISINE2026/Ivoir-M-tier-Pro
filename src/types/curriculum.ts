export type TradeId =
  | 'solaire'
  | 'telephone'
  | 'couture'
  | 'patisserie'
  | 'coiffure'
  | 'electricite'
  | 'informatique'
  | 'marketing'
  | 'comptabilite'
  | 'entrepreneuriat';

export type TradeCategory = 'Technique' | 'Artisanat & Services' | 'Numérique & Gestion';

export interface DiagramHotspot {
  id: string;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  description: string;
}

export interface CourseSection {
  title: string;
  body: string;
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface PracticalExercise {
  title: string;
  duration: string;
  materials: string[];
  scenario?: string;
  steps: string[];
  expectedResult: string;
}

export interface HomeworkAssignment {
  title: string;
  prompt: string;
  deliverables: string[];
  modelAnswer: string;
  gradingCriteria: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DiagramNode {
  label: string;
  detail: string;
  metric?: string;
  tone?: 'orange' | 'zinc' | 'emerald' | 'blue' | 'amber';
}

export interface DiagramSpec {
  layout: 'flow' | 'grid' | 'steps' | 'compare' | 'layers';
  heading: string;
  subtitle?: string;
  nodes: DiagramNode[];
  note?: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  duration: string;
  summary: string;
  objectives: string[];
  imageUrl?: string;
  imageCaption: string;
  diagramType:
    | 'solar-chain'
    | 'solar-sizing'
    | 'solar-wiring'
    | 'solar-maintenance'
    | 'phone-board'
    | 'phone-diagnostic'
    | 'phone-screen'
    | 'phone-charging'
    | 'sewing-tools'
    | 'sewing-measurements'
    | 'sewing-pattern'
    | 'sewing-assembly'
    | 'pastry-ingredients'
    | 'pastry-lamination'
    | 'pastry-creams'
    | 'pastry-hygiene'
    | 'hair-sectioning'
    | 'hair-color'
    | 'hair-care'
    | 'hair-salon'
    | 'elec-panel'
    | 'elec-circuits'
    | 'elec-earthing'
    | 'elec-testing'
    | 'pc-hardware'
    | 'pc-files'
    | 'pc-office'
    | 'pc-security'
    | 'mkt-funnel'
    | 'mkt-content'
    | 'mkt-ads'
    | 'mkt-metrics'
    | 'acc-journal'
    | 'acc-taccount'
    | 'acc-balance'
    | 'acc-cashflow'
    | 'ent-bmc'
    | 'ent-pricing'
    | 'ent-marketing'
    | 'ent-plan';
  diagramSpec?: DiagramSpec;
  hotspots?: DiagramHotspot[];
  sections: CourseSection[];
  keyTakeaways: string[];
  exercise: PracticalExercise;
  homework: HomeworkAssignment;
  quiz: QuizQuestion[];
}

export interface Trade {
  id: TradeId;
  order: number;
  code: string;
  title: string;
  shortTitle: string;
  category: TradeCategory;
  duration: string;
  level: string;
  description: string;
  careerOutcomes: string[];
  imageUrl?: string;
  chapters: Chapter[];
}

export interface ChapterProgress {
  tradeId: TradeId;
  chapterId: string;
  courseRead: boolean;
  exerciseDone: boolean;
  exerciseStepsChecked: boolean[];
  exerciseNotes: string;
  homeworkSubmitted: boolean;
  homeworkAnswer: string;
  quizPassed: boolean;
  quizScore: number; // 0..100
  quizAttempts: number;
  quizSelectedAnswers: number[];
  chapterCompleted: boolean;
  updatedAt?: string;
}

export interface DiplomaRecord {
  tradeId: TradeId;
  tradeTitle: string;
  learnerName: string;
  certificateCode: string;
  averageScore: number;
  chaptersCount: number;
  issuedAt: string;
  status: 'issued';
}

export interface AccessCodeRecord {
  code: string;
  tradeIds: TradeId[];
  learnerNote: string;
  amountFcfa: number;
  createdAt: string;
  status: 'active' | 'used' | 'revoked';
  usedBy?: string;
  usedAt?: string;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'subscription'; preselectTradeId?: TradeId }
  | { page: 'admin' }
  | { page: 'trade'; tradeId: TradeId }
  | { page: 'chapter'; tradeId: TradeId; chapterId: string }
  | { page: 'progress' }
  | { page: 'diplomas'; tradeId?: TradeId }
  | { page: 'contact' };
