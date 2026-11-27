import type { Commit, HardwareProfile } from "../types";

const rules = [
  { key: "shader", terms: ["shader", "dxil", "spirv", "wave", "translation"], label: "Shaders & translation", note: "May affect shader translation, compilation or execution. Direction and magnitude are unproven." },
  { key: "memory", terms: ["memory", "alloc", "arena", "upload", "heap", "pool", "buffer"], label: "Memory management", note: "May affect resource allocation or memory pressure. A benchmark is needed to establish a performance effect." },
  { key: "descriptor", terms: ["descriptor", "view", "root signature"], label: "GPU descriptors", note: "May affect resource binding and descriptor handling." },
  { key: "framegen", terms: ["dlss", "fsr", "upscal", "frame gen", "framegen", "mfg", "streamline"], label: "Upscaling & frame generation", note: "May affect upscaling/frame-generation compatibility, smoothness or latency." },
  { key: "runtime", terms: ["d3d12", "agility", "runtime", "shader model", "windows build"], label: "Direct3D 12 runtime", note: "Primarily a compatibility or startup change; no direct FPS gain is established." },
  { key: "stability", terms: ["crash", "panic", "fix", "race", "deadlock", "device lost", "hang"], label: "Stability", note: "May address a crash, synchronization issue or other failure." },
  { key: "build", terms: ["build.rs", "cargo", "compile", "linker", "delayload"], label: "Build & launch", note: "May affect compilation, linking or startup rather than in-game rendering." },
];

export function analyzeCommit(commit: Commit, profile: HardwareProfile) {
  const corpus = `${commit.message} ${(commit.files || []).join(" ")}`.toLowerCase();
  const matches = rules.filter(rule => rule.terms.some(term => corpus.includes(term)));
  const categories = matches.length ? matches : [{ key: "unknown", label: "Unclassified", note: "No rule matched this change. Its impact is unknown." }];
  const gpuSpecific = categories.some(c => ["shader", "memory", "descriptor", "framegen"].includes(c.key));
  const memoryRelevant = categories.some(c => c.key === "memory");
  const runtimeRelevant = categories.some(c => c.key === "runtime");
  const platformNote = runtimeRelevant && profile.os.toLowerCase().includes("windows 11")
    ? "Windows 10-specific runtime notes may not apply to this profile."
    : "";
  return {
    categories: categories.map(c => ({ key: c.key, label: c.label, explanation: c.note })),
    relevance: gpuSpecific ? "Potentially relevant to GPU profile" : "No direct GPU performance link established",
    memoryNote: memoryRelevant ? "Review RAM/VRAM behavior in a repeatable test." : "",
    platformNote,
    fpsImpact: "unknown",
    fpsNote: "No FPS gain is inferred from a commit message or changed file names. Compare measured runs.",
    confidence: matches.length ? "low-to-medium" : "low",
  };
}
