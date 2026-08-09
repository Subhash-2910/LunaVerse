import React, { useState } from 'react';
import { ViewMode } from './types';
import { NewsRoom } from './components/NewsRoom';
import { Moon3D } from './components/Moon3D';
import { TheoryLab } from './components/TheoryLab';
import { RetroKnob } from './components/RetroKnob';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>(ViewMode.NEWSROOM);

  return (
    <div className="min-h-screen bg-retro-dark flex items-center justify-center p-4 md:p-8 font-sans">
      {/* Main Dashboard Unit */}
      <div className="w-full max-w-7xl bg-neutral-800 rounded-[2rem] p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border-t border-l border-gray-700 relative overflow-hidden">
        
        {/* Top Metallic Bar/Mesh */}
        <div className="absolute top-0 left-0 w-full h-12 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-neutral-900 border-b-4 border-black opacity-80 z-0"></div>

        {/* Content Container (The "Screen") */}
        <div className="relative mt-8 mb-6 bg-black rounded-xl border-[6px] border-neutral-700 shadow-[inset_0_0_20px_rgba(0,0,0,0.9)] overflow-hidden h-[600px] z-10">
          {/* CRT Scanline Effect Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,6px_100%] pointer-events-none z-20 opacity-40"></div>
          
          <div className="h-full relative z-10 overflow-hidden">
             {currentView === ViewMode.NEWSROOM && <NewsRoom />}
             {currentView === ViewMode.LUNAR_SIM && <Moon3D />}
             {currentView === ViewMode.THEORY_LAB && <TheoryLab />}
          </div>
        </div>

        {/* Control Panel (Bottom) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-center bg-neutral-800 p-4 rounded-xl border border-neutral-700 shadow-inner">
          
          {/* Branding */}
          <div className="md:col-span-1 flex flex-col items-center md:items-start border-r border-gray-700 pr-4">
            <h1 className="font-display text-2xl text-gray-200 tracking-tighter">
              WHACKIEST<span className="text-retro-amber">'25</span>
            </h1>
            <div className="text-[10px] font-mono text-gray-500 tracking-[0.2em] uppercase mt-1">
              Infinite Horizon Unit
            </div>
          </div>

          {/* Navigation Buttons (Retro Style) */}
          <div className="md:col-span-2 flex justify-center gap-4">
            <button 
              onClick={() => setCurrentView(ViewMode.NEWSROOM)}
              className={`px-6 py-3 rounded shadow-[0_4px_0_rgb(0,0,0)] active:shadow-none active:translate-y-1 transition-all font-display uppercase tracking-wider text-sm ${currentView === ViewMode.NEWSROOM ? 'bg-retro-amber text-black font-bold' : 'bg-neutral-600 text-gray-300 hover:bg-neutral-500'}`}
            >
              News Feed
            </button>
            <button 
              onClick={() => setCurrentView(ViewMode.LUNAR_SIM)}
              className={`px-6 py-3 rounded shadow-[0_4px_0_rgb(0,0,0)] active:shadow-none active:translate-y-1 transition-all font-display uppercase tracking-wider text-sm ${currentView === ViewMode.LUNAR_SIM ? 'bg-cyan-600 text-white font-bold' : 'bg-neutral-600 text-gray-300 hover:bg-neutral-500'}`}
            >
              Moon View
            </button>
            <button 
              onClick={() => setCurrentView(ViewMode.THEORY_LAB)}
              className={`px-6 py-3 rounded shadow-[0_4px_0_rgb(0,0,0)] active:shadow-none active:translate-y-1 transition-all font-display uppercase tracking-wider text-sm ${currentView === ViewMode.THEORY_LAB ? 'bg-purple-600 text-white font-bold' : 'bg-neutral-600 text-gray-300 hover:bg-neutral-500'}`}
            >
              Theory Lab
            </button>
          </div>

          {/* Decorative Knobs */}
          <div className="md:col-span-1 flex justify-end gap-6 pl-4 border-l border-gray-700">
            <RetroKnob label="VOLUME" value={75} min={0} max={100} />
            <RetroKnob label="GAIN" value={30} min={0} max={100} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
