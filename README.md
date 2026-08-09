<div align="center">
  <h1>Cosmic Radio & Lunar Link</h1>
  <p>A hackathon project exploring lunar visualizations and conversational AI.</p>
</div>

## About

Cosmic Radio & Lunar Link is a small interactive web app . It combines a 3D lunar visualization with experimental AI-driven features to create a playful, exploratory experience: tune controls, read or generate mission-style news and theory notes, and interact with an AI assistant powered by the Gemini API.

## Key Features

- **3D Moon Visualization**: Interactive, real-time lunar rendering with camera controls and visual effects.
- **Retro Controls**: Vintage-style knobs and UI elements for immersive interaction.
- **News & Theory Room**: Read and generate short news-style updates and theory notes about space, missions, and lunar phenomena.
- **AI Assistant (Gemini)**: Optional integration with the Gemini API for conversational responses, content generation, and dynamic experiments.
- **Modular Components**: `Moon3D`, `RetroKnob`, `NewsRoom`, and `TheoryLab` components keep the codebase composable and easy to extend.
- **Ucoming integration (3D Mars Exploration)** : Visit the readme file for more info --> Readme

## Built For

This project was created as part of a hackathon entry—prioritizing fast, novel features and a polished interactive demo to showcase during the event.

## Tech Stack

- Framework: React + TypeScript
- Bundler: Vite
- 3D/WebGL: Three.js (used in `Moon3D` for rendering)
- AI: Gemini API (optional; see configuration)
- Tooling: npm, TypeScript

## Project Structure (high level)

- `src/` or project root: main app entry (`index.tsx`, `App.tsx`)
- `components/`: UI and visualization components (`Moon3D.tsx`, `RetroKnob.tsx`, `NewsRoom.tsx`, `TheoryLab.tsx`)
- `services/`: external integrations (e.g., `geminiService.ts`)

## Run Locally

Prerequisites: Node.js (14+ recommended)

1. Install dependencies

```bash
npm install
```

2. Configure environment

- Create a `.env.local` file in the project root and add your Gemini API key (optional):

```env
GEMINI_API_KEY=your_api_key_here
```

3. Start the dev server

```bash
npm run dev
```

4. (Optional) Build for production

```bash
npm run build
```

## Notes

- The Gemini integration is optional: the app runs without the API key but some AI-driven features will be disabled.
- If you want me to add a quick demo script, CI config, or deployment instructions (Netlify/Vercel), tell me which provider and I’ll add it.

## Where to look next

- Interactive 3D code: [components/Moon3D.tsx](components/Moon3D.tsx)
- AI integration: [services/geminiService.ts](services/geminiService.ts)
- UI controls: [components/RetroKnob.tsx](components/RetroKnob.tsx)

---
