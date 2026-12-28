# Chandu Bondu — Engineering Portfolio

A static React + TypeScript portfolio built with Vite and deployed to GitHub Pages.

**Live site:** https://chanduchowdary8978.github.io/BonduChandu/  
**Resume:** [Bondu_ChanduResume.pdf](frontend/public/Bondu_ChanduResume.pdf)

## What is included

- Recruiter-facing profile, education, experience, skills and downloadable resume.
- Nine evidence-backed project and research case studies spanning cloud-native RAG, multimodal AI, C++/CUDA numerical software, distributed training, fraud detection, system telemetry and decision-oriented ML.
- Four Windows-focused systems showcased separately in AI Things: NemoShell, ChanduLAN, ChanduLocker and ChanduNet.
- Project case studies distinguish measured results from simulations, workload-specific observations and known limitations.
- Direct source links for projects with verified public repositories.
- Interactive engineering playgrounds for CPU/GPU offloading, LLM quantization and production-model reliability.
- A fixed-answer portfolio FAQ. It is not a live AI chatbot and does not send visitor prompts to an external model.
- Light and dark themes, responsive navigation and reduced-motion support.
- Search/social metadata, structured Person data, robots.txt and an XML sitemap.

## Run locally

Requirements: Node.js 22 or newer and npm.

```powershell
cd frontend
npm install --legacy-peer-deps
npm run dev
```

Vite prints the local development URL in the terminal.

## Production build

```powershell
cd frontend
npm install --legacy-peer-deps
npm run build
```

The production site is generated in frontend/dist. Preview it locally with:

```powershell
npm run preview
```

## Deployment

A push to main triggers the GitHub Actions Pages workflow. It checks out the repository, sets up Node.js 22, installs frontend dependencies, runs the TypeScript/Vite production build, uploads frontend/dist, and deploys it to GitHub Pages.

The repository's Pages build source must be set to GitHub Actions.

## Architecture

```text
frontend/
  public/             Static assets, canonical project diagrams, icons, resume,
                      robots.txt, sitemap.xml, web manifest
  src/
    App.tsx           Single-page portfolio UI and interactive playgrounds
    staticData.ts     Portfolio profile, project records and fixed FAQ answers
    style.css         Layout, responsive rules, themes and interaction styles
    main.tsx          React entry point
  index.html          HTML metadata, social previews and structured data
```

**Architecture illustration source of truth:** `frontend/public/chanduragsearcher-architecture.svg`.
The portfolio renders this one canonical SVG; duplicate JPG/SVG copies are intentionally not maintained.

The site is intentionally static. It does not require a backend, database, visitor account, API key or server-side runtime. Theme preference is stored locally in the visitor's browser.

## Evidence and interpretation

Project numbers are workload-specific observations, not universal performance guarantees. Read each case study's measurement context and limitations before comparing results.

- **CppML:** the CUDA/CPU comparison is for the documented 8192 × 32 workload on an RTX 3050 Laptop. Small workloads can be slower on CUDA because launch and transfer overhead dominate.
- **Distributed fraud detection:** the five-shard network topology and LocalSGD behaviour are simulated in a single process; they are not presented as a physical multi-node deployment. The listed classification metrics refer to the centralized baseline.
- **AdaLocalSGD study:** four logical workers are simulated in one process. In the archived IID CIFAR-10 / ResNet-18 comparison, Local SGD uses 1,960 mean rounds at K=5 and 98 at K=100 (20× fewer synchronization rounds); this is not a wall-clock speedup or physical network measurement. AdaLocalSGD records 435.4 mean rounds and 84.374% mean test accuracy in that five-seed slice.
- **APNN study:** the portfolio record reports experiment-grid size and throughput; it does not claim unreported model-accuracy improvements or statistical significance.
- **Thermal prediction:** regression metrics describe the recorded telemetry dataset and setup; they do not imply that all thermal events are predictable from the available sensors.

## Content updates

Most portfolio facts and case-study records live in frontend/src/staticData.ts. Keep claims traceable to a resume, experiment record, public repository or other verifiable evidence. If a result is unavailable, omit it rather than estimating it.

## License and third-party assets

This repository contains personal portfolio content and project descriptions. Third-party icons, fonts and libraries remain subject to their respective licenses and terms.

---

## Portfolio architecture and deployment flow

```mermaid
flowchart TB
    subgraph SOURCE["Source and content"]
      DATA["Portfolio content<br/>staticData.ts"]
      CASES["Project case studies<br/>evidence · diagrams · links"]
      ASSETS["Public assets<br/>resume · SVG · metadata"]
    end
    subgraph FRONTEND["React + TypeScript frontend"]
      APP["App.tsx<br/>Single-page portfolio"]
      STYLE["Themes · responsive layout · interactions"]
      PLAY["Interactive engineering playgrounds"]
      FAQ["Fixed-answer portfolio FAQ"]
      DATA --> APP
      CASES --> APP
      ASSETS --> APP
      APP --> STYLE
      APP --> PLAY
      APP --> FAQ
    end
    BUILD["Vite production build<br/>TypeScript checks"]
    ARTIFACT["frontend/dist"]
    PAGES["GitHub Pages"]
    VISITOR(["Recruiter / visitor browser"])
    APP --> BUILD --> ARTIFACT --> PAGES --> VISITOR
    classDef source fill:#e8f1ff,stroke:#356ac3,color:#142b4d
    classDef app fill:#f1eaff,stroke:#7952b3,color:#30204b
    classDef build fill:#fff2d9,stroke:#b7791f,color:#4a3210
    classDef output fill:#e6f5ed,stroke:#27835a,color:#153d2b
    class DATA,CASES,ASSETS source
    class APP,STYLE,PLAY,FAQ app
    class BUILD,ARTIFACT build
    class PAGES,VISITOR output
```

The deployed site is intentionally static: the FAQ uses fixed answers and the portfolio does not require a backend or live model endpoint.
