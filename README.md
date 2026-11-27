# VIctory Tracker — Leonida Edition

A bilingual, static GitHub Pages dashboard for tracking public VIctory-NVIDIA commits and evaluating their *potential* relevance to a visitor's hardware.

## Features

- Leonida-inspired responsive interface (dark plum, sunset pink, orange and violet).
- French / English language switch.
- Local hardware profiles saved in the browser (`localStorage`).
- Automated public GitHub commit monitoring through GitHub Actions.
- Rule-based commit classification: shaders, memory, descriptors, DLSS/FSR/frame generation, D3D12/runtime, stability and build tooling.
- Explicit separation between measured benchmark results and qualitative potential impact.
- Local benchmark entry and version comparison.
- Hybrid intelligence: deterministic rules for every commit, Gemini AI only for selected graphics/memory/stability commits.

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named exactly `VIctory-Tracker`.
2. Upload/push the contents of this folder to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open **Actions** and enable workflows if GitHub asks.
6. Run **Monitor VIctory-NVIDIA commits** once manually, or wait for the hourly schedule.
7. Run **Deploy GitHub Pages** manually if it does not start automatically after the first push.

The Vite configuration uses `/VIctory-Tracker/` as the production base path. If you choose a different repository name, update `base` in `vite.config.ts` and the deploy workflow's Pages path.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Commit monitoring

`.github/workflows/monitor-commits.yml` runs hourly and on demand. It calls GitHub's public REST API for:

`trustno1-coder/VIctory-NVIDIA`

It records the latest 100 commits and fetches changed file names for the latest 20 commits. The workflow commits refreshed JSON data into `data/` when there are changes.

GitHub Actions needs **Settings → Actions → General → Workflow permissions → Read and write permissions** for the monitor workflow to commit its generated data. The workflow also declares `contents: write`.

## Important limitations

- Rule classifications are deterministic heuristics. Gemini is an optional second opinion for selected commits; it can still be wrong and does not replace code review or testing.
- A file name or commit message is not proof of an FPS gain. The UI never fabricates FPS estimates.
- Real FPS comparisons require comparable user-submitted benchmarks: same PC, game scene, settings, driver and measurement method.
- Browser profiles and locally entered benchmarks stay in that browser. They are not uploaded.
- The page refreshes its published feed every five minutes while open. Browser notifications can alert about a newly detected commit only while the site is open and notification permission has been granted; this is not background push delivery.
- This is a static website. It cannot inspect a visitor's PC or launch VIctory.
- Public GitHub API rate limits apply. The scheduled workflow runs from GitHub Actions and uses no personal token.

## Data

- `data/commits.json`: commits discovered by the monitor.
- `data/analyses.json`: rule-based analysis for commits.
- `data/versions.json`: detected release tags.
- `data/benchmarks.json`: public benchmark dataset (starts empty).
- `data/ai-analyses.json`: cached AI analyses keyed by commit SHA; no API key is stored here.

## License

MIT. See `LICENSE`.
