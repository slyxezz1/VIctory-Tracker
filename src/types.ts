export type Language = "en" | "fr";
export type HardwareProfile = {
  name: string; cpu: string; gpu: string; vram: string; ram: string;
  os: string; resolution: string; upscaling: string; frameGeneration: string;
};
export type AICommitAnalysis = {
  summaryFr: string; summaryEn: string;
  technicalImpactFr: string; technicalImpactEn: string;
  hardwareRelevanceFr: string; hardwareRelevanceEn: string;
  testSuggestionsFr: string[]; testSuggestionsEn: string[];
  confidence: "low" | "medium" | "high";
  evidenceLevel: string; model: string; generatedAt: string;
  source: string; fpsClaim: string;
};
export type CommitAnalysis = {
  categories?: { key: string; label: string; explanation: string }[];
  ai?: AICommitAnalysis;
  fpsImpact?: string; fpsNote?: string; stabilitySignal?: string;
  risk?: string; confidence?: string;
};
export type Commit = {
  sha: string; shortSha: string; message: string; url: string;
  author: string; date: string; files?: string[]; analysis?: CommitAnalysis;
};
export type Benchmark = {
  id: string; version: string; profile: string; scene: string;
  averageFps: number; onePercentLow: number; frametime: number;
  gpu: string; resolution: string; notes: string; createdAt: string;
};
