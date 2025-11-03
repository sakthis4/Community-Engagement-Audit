
export interface QuestionOption {
  label: string;
  value: number;
}

export enum QuestionType {
  Radio,
  Checkbox,
  Text,
  RadioGrid,
  PercentageGroup,
  Textarea,
  Date,
}

export interface SubQuestion {
  id: string;
  label:string;
}

export interface Question {
  id: string;
  sectionId: string;
  type: QuestionType;
  text: string;
  options?: QuestionOption[];
  subQuestions?: SubQuestion[];
  weight: number;
  maxPoints: number;
  isScored: boolean;
  noteLabel?: string;
}

export interface Category {
  id: string;
  title: string;
  description?: string;
}

export interface Section {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

export interface AuditData {
  sections: Section[];
  categories: Category[];
}

export type Answer = number | string | string[] | Record<string, number> | Record<string, string>;

export type Answers = Record<string, Answer>;

export type Notes = Record<string, string>;

export interface DistrictInfo {
  districtName: string;
  intervieweeName: string;
  titleRole: string;
  date: string;
}

export interface CategoryScore {
  id: string;
  title: string;
  score: number;
  maxScore: number;
  percentage: number;
}

export interface ReportData {
  districtInfo: DistrictInfo;
  overallScore: number;
  maturityLevel: string;
  maturityCharacteristics: string[];
  categoryScores: CategoryScore[];
  recommendations: Recommendation[];
  answers: Answers;
  notes: Notes;
}

export interface Recommendation {
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  title: string;
  description: string;
  category: string;
}