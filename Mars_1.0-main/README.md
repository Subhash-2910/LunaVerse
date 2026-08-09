# Mars 3D Explorer — Extended Feature

An interactive 3D Mars exploration extension built during a hackathon. This project adds a rich, browser-based 3D viewer and mission control UI to the original repository (upstream/parent repo: [link]) and demonstrates interactive visualization, AI-assisted content, and fast local development with Vite.

**Goals:** provide an immersive Mars surface viewer, contextual information panels, and simple mission-control interactions for exploration and demos.

## Key Features

- **3D Mars Viewer:** Interactive scene for panning, orbiting, and zooming across a Mars terrain (component: `components/MarsViewer.tsx`).
- **Info Panel:** Dynamic context and metadata display for selected locations or assets (`components/InfoPanel.tsx`).
- **Mission Control UI:** Lightweight controls to trigger camera moves, toggle overlays, and simulate mission commands (`components/MissionControl.tsx`).
- **AI Integration:** Optional Gemini-based services for generating context or annotations (`services/geminiService.ts`) — requires `GEMINI_API_KEY`.
- **TypeScript + React:** Strongly typed components and predictable app structure for quick iteration.
- **Fast dev workflow:** Powered by Vite for instant HMR and quick builds.

## Tech Stack

- Framework: React + TypeScript
- Bundler / Dev Server: Vite
- 3D Rendering: (Project includes a `MarsViewer` — likely using Three.js or react-three-fiber)
- AI: Google Gemini API integration (via `services/geminiService.ts`)
- Tooling: npm, ESLint/Prettier (if present in repo)

## Getting Started (Run locally)

Prerequisites: Node.js (16+ recommended)

1. Install dependencies

```bash
npm install
```

2. Create `.env.local` in the project root and add your Gemini API key (optional — only needed for AI features)

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

3. Start the dev server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
npm run preview
```

## Project Structure (high level)

- `index.tsx` — App entry
- `App.tsx` — Main app shell
- `components/` — `MarsViewer.tsx`, `InfoPanel.tsx`, `MissionControl.tsx`
- `services/` — `geminiService.ts` (AI integration hooks)
- `vite.config.ts`, `tsconfig.json`, `package.json`

## Notes

- This repository is an extended 3D exploration addition made — aim was rapid prototyping and demo-ready visuals.
- The upstream/parent repo is referenced as: [link]
- If you enable the Gemini integration, ensure your API key is kept secret and never committed to source control.

---
