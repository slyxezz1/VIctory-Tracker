#!/usr/bin/env python3
"""Fetch public VIctory-NVIDIA commits and create deterministic, non-FPS claims."""
import json
import os
import re
import urllib.request
import urllib.error
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
REPO = "trustno1-coder/VIctory-NVIDIA"
API = f"https://api.github.com/repos/{REPO}"
TOKEN = os.environ.get("GITHUB_TOKEN", "")

RULES = [
    ("shaders", ["shader", "spirv", "dxil", "dxc", "wave", "translation", "translator"], "Shaders & translation", "Potential effect on shader compilation, translation or execution."),
    ("memory", ["memory", "alloc", "arena", "upload", "heap", "pool", "buffer"], "Memory management", "Potential effect on RAM, VRAM, allocations or resource lifetime."),
    ("descriptors", ["descriptor", "view", "resource table", "root signature"], "GPU descriptors", "Potential effect on GPU resource binding and descriptor management."),
    ("upscaling", ["dlss", "fsr", "upscal", "streamline", "frame gen", "framegen", "mfg"], "Upscaling & frame generation", "Potential effect on upscaling or generated-frame compatibility and latency."),
    ("d3d12", ["d3d12", "agility", "runtime", "shader model", "windows build"], "Direct3D 12 runtime", "Potential effect on graphics runtime compatibility and startup."),
    ("stability", ["crash", "panic", "fix", "race", "deadlock", "device lost", "hang"], "Stability", "May address a crash, synchronization issue or other failure."),
    ("build", ["build.rs", "cargo", "compile", "linker", "delayload"], "Build & launch", "Potential effect on build, linking or launch behavior."),
]

def request(path):
    headers = {"Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "VIctory-Tracker"}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    req = urllib.request.Request(API + path, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)

def classify(message, filenames):
    text = (message + " " + " ".join(filenames)).lower()
    found = []
    for key, terms, label, explanation in RULES:
        if any(term in text for term in terms):
            found.append({"key": key, "label": label, "explanation": explanation})
    if not found:
        found.append({"key": "unknown", "label": "Unclassified", "explanation": "No reliable rule matched this change; its performance impact is unknown."})
    stability = any(x["key"] == "stability" for x in found)
    return {
        "categories": found,
        "fpsImpact": "unknown",
        "fpsNote": "No FPS gain is inferred from source changes alone. Comparable benchmarks are required.",
        "stabilitySignal": "review" if stability else "unknown",
        "risk": "review-required",
        "confidence": "low-to-medium",
    }

def write(name, obj):
    (DATA / name).write_text(json.dumps(obj, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

def main():
    DATA.mkdir(exist_ok=True)
    commits_raw = request("/commits?per_page=100")
    commits = []
    analyses = []
    for i, item in enumerate(commits_raw):
        sha = item["sha"]
        files_changed = []
        if i < 20:
            try:
                detail = request(f"/commits/{sha}")
                files_changed = [f.get("filename", "") for f in detail.get("files", [])]
            except (urllib.error.URLError, KeyError, ValueError):
                files_changed = []
        message = item["commit"]["message"].splitlines()[0]
        analysis = classify(message, files_changed)
        commits.append({
            "sha": sha,
            "shortSha": sha[:7],
            "message": message,
            "url": item["html_url"],
            "author": (item.get("author") or {}).get("login") or item["commit"]["author"]["name"],
            "date": item["commit"]["author"]["date"],
            "files": files_changed,
            "analysis": analysis,
        })
        analyses.append({"sha": sha, "shortSha": sha[:7], "message": message, "url": item["html_url"], **analysis})
    tags_raw = request("/tags?per_page=50")
    versions = [{"name": t["name"], "sha": t["commit"]["sha"], "url": t["zipball_url"]} for t in tags_raw]
    now = datetime.now(timezone.utc).isoformat()
    write("commits.json", {"repository": REPO, "updatedAt": now, "commits": commits})
    write("analyses.json", {"updatedAt": now, "analyses": analyses})
    write("versions.json", {"updatedAt": now, "versions": versions})
    print(f"Updated {len(commits)} commits, {len(analyses)} analyses and {len(versions)} tags.")

if __name__ == "__main__":
    main()
