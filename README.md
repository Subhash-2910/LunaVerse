<div align="center">
  <h1>Cosmic Radio & Lunar Link</h1>

  <img width="656" height="581" alt="Screenshot 2026-08-09 at 2 41 28 PM" src="https://github.com/user-attachments/assets/a1b77eaa-2e80-4511-9955-b4ce013608d8" />

  <p>A project exploring lunar visualizations and conversational AI.</p>
</div>

## About

Cosmic Radio & Lunar Link is a small interactive web app . It combines a 3D lunar visualization with experimental AI-driven features to create a playful, exploratory experience: tune controls, read or generate mission-style news and theory notes, and interact with an AI assistant powered by the Gemini API.

## Key Features

- **3D Moon Visualization**: Interactive, real-time lunar rendering with camera controls and visual effects.
- **Retro Controls**: Vintage-style knobs and UI elements for immersive interaction.
- **News & Theory Room**: Read and generate short news-style updates and theory notes about space, missions, and lunar phenomena.
- **AI Assistant (Gemini)**: Optional integration with the Gemini API for conversational responses, content generation, and dynamic experiments.
- **Modular Components**: `Moon3D`, `RetroKnob`, `NewsRoom`, and `TheoryLab` components keep the codebase composable and easy to extend.
- **Ucoming integration (3D Mars Exploration)** : Visit the readme file for more info --> [Readme](https://github.com/Subhash-2910/LunaVerse/blob/main/Mars_1.0-main/README.md)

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

## Project Screenshots

<table>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/34cba4f0-1895-49e1-b347-c6e09a1e0d80" alt="Home Screen" width="450"/>
      <br/>
      <b>Home Screen</b>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/4558b4ef-38ee-453f-8c69-5feaf165238f" alt="Lunar Visualization" width="450"/>
      <br/>
      <b>Lunar Visualization</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/41857986-4270-42de-9dd0-33eb29a9d311" alt="Mission News" width="450"/>
      <br/>
      <b>Mission News</b>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/672a330b-c968-48f9-a2ed-499f53b937e1" alt="AI Assistant" width="450"/>
      <br/>
      <b>AI Assistant</b>
    </td>
  </tr>
</table>

### Built as part of Wackiest'25 Hackathon Selection
## 👥 Team Members

- **Subhash Kashyap K H** - [github](https://github.com/Subhash-2910) 
- **Chiranthan T R** - [github](https://github.com/moduloous) 
- **Rohan N Karadigudd** - [github](https://github.com/RohanNK86)
- **Niranjan Nishore** - [github](https://github.com/Sky00raider)

---
