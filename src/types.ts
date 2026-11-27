export type Language = "en" | "fr";
export type HardwareProfile = {
  name: string; cpu: string; gpu: string; vram: string; ram: string;
  os: string; resolution: string; upscaling: string; frameGeneration: string;
};
export type CommitAnalysis = {
  categories?: { key: string; label: string; explanation: string }[];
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
