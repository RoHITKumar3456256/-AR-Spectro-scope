import { LucideIcon } from "lucide-react";

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic icon name lookup
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  priceMonthly: number;
  priceYearly: number;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DemoSample {
  id: string;
  title: string;
  text: string;
  question: string;
}

export interface AnalyzedOutput {
  meetingTitle: string;
  summary: string;
  tasks: Array<{
    assignee: string;
    task: string;
    deadline?: string;
  }>;
  decisions: string[];
  offlineMode?: boolean;
}

// ----------------------------------------------------------------------
// 3GPP Standards Grounded RAG Assistant Pipeline Interfaces
// ----------------------------------------------------------------------

export interface Metadata3GPP {
  specNumber: string; // e.g., "TS 38.300"
  release: string;    // e.g., "Rel-16"
  section: string;    // e.g., "5.2.1"
  sectionTitle?: string; // e.g., "NR User Plane Protocol Stack"
  page: number;       // e.g., 42
}

export interface Chunk3GPP {
  id: string;
  specId: string;
  metadata: Metadata3GPP;
  content: string;
  cleanedText: string;
  embedding?: number[];
  tokenCount: number;
}

export interface Spec3GPP {
  id: string;
  title: string;
  specNumber: string;
  release: string;
  description: string;
  rawFileName?: string;
  totalPages: number;
  totalChunks: number;
  uploadedAt: string;
  chunks: Chunk3GPP[];
}

export interface HybridSearchResult {
  chunk: Chunk3GPP;
  vectorScore: number;  // Dense vector similarity score [0 - 1]
  keywordScore: number; // Sparse BM25 / keyword overlap score [0 - 1]
  hybridScore: number;  // Combined retrieval score
}

export interface RerankedChunk {
  chunk: Chunk3GPP;
  initialScore: number;
  rerankScore: number;
  rankPosition: number;
  passedFilter: boolean; // Passed evidence threshold
  citationString: string; // e.g. "[TS 38.300, Rel-16, Sec 5.2.1, p. 42]"
}

export interface Citation3GPP {
  id: string;
  specNumber: string;
  release: string;
  section: string;
  sectionTitle?: string;
  page: number;
  formattedCitation: string;
  excerpt: string;
}

export interface RAGResponse3GPP {
  question: string;
  answer: string;
  confidenceScore: number; // 0 - 100%
  confidenceLevel: "HIGH" | "MEDIUM" | "LOW" | "ABSTAIN";
  abstained: boolean;
  abstentionReason?: string;
  citations: Citation3GPP[];
  evidenceChunks: RerankedChunk[];
  pipelineDiagnostics: {
    ingestionTimeMs: number;
    vectorScoreTop: number;
    keywordScoreTop: number;
    rerankScoreTop: number;
    evidenceChunksCount: number;
    filteredCount: number;
    llmModelUsed: string;
  };
}

export interface PipelineStageStatus {
  stageId: number;
  name: string;
  description: string;
  status: "idle" | "running" | "completed" | "skipped" | "abstained";
  details?: string;
  durationMs?: number;
}
