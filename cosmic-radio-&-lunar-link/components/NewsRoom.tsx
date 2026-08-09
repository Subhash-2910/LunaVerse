import React, { useState, useEffect } from 'react';
import { generateRetroNewsScript, NewsResponse } from '../services/geminiService';

export const NewsRoom: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [currentData, setCurrentData] = useState<NewsResponse | null>(null);
  const [topic, setTopic] = useState('');

  // Mock "Real-time" feed items to click
  const feedItems = [
    "SpaceX Starship Latest",
    "NASA Artemis Mission",
    "James Webb Telescope Discoveries",
    "International Space Station Status"
  ];

  const handleTuneIn = async (selectedTopic: string) => {
    // Prevent double loading
    if (loading) return;
    
    setLoading(true);
    setTopic(selectedTopic);
    const data = await generateRetroNewsScript(selectedTopic);
    setCurrentData(data);
    setLoading(false);
  };

  // Automatically tune in to the first station on mount
  useEffect(() => {
    handleTuneIn(feedItems[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-4">
      {/* Left Panel: The Feed */}
      <div className="w-full md:w-1/3 bg-retro-panel border-2 border-gray-600 rounded-lg p-4 flex flex-col shadow-inner">
        <h2 className="text-retro-gold font-display text-xl mb-4 tracking-widest border-b border-gray-600 pb-2">
          WIRE SERVICE
        </h2>
        <ul className="space-y-3 overflow-y-auto max-h-[400px] custom-scrollbar pr-2">
          {feedItems.map((item, idx) => (
            <li 
              key={idx}
              onClick={() => handleTuneIn(item)}
              className={`cursor-pointer group border-l-2 pl-3 transition-all duration-300 ${topic === item ? 'border-retro-amber bg-white/5' : 'border-transparent hover:border-retro-amber'}`}
            >
              <div className="text-xs text-gray-400 font-mono mb-1">{new Date().toLocaleDateString()} // TRANSMISSION</div>
              <div className={`text-sm font-bold font-mono uppercase ${topic === item ? 'text-retro-amber' : 'text-gray-200 group-hover:text-retro-amber'}`}>
                {item}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-4 text-xs text-gray-500 font-mono text-center">
           SECURE CONNECTION ESTABLISHED
        </div>
      </div>

      {/* Right Panel: The "Radio" Output */}
      <div className="w-full md:w-2/3 bg-black border-4 border-gray-700 rounded-xl p-8 relative shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col min-h-[400px]">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_4px,6px_100%]"></div>
        
        {/* On Air Sign */}
        <div className={`absolute top-4 right-4 border-2 ${loading || currentData ? 'border-red-500 bg-red-900/50 text-red-500 animate-pulse' : 'border-gray-800 text-gray-800'} px-3 py-1 rounded font-display text-xs font-bold uppercase z-10`}>
          ON AIR
        </div>

        <div className="flex-1 flex flex-col items-center justify-center z-10 w-full">
          {loading ? (
             <div className="text-retro-amber font-mono text-lg animate-pulse text-center">
               <div className="mb-4 text-4xl">📡</div>
               TUNING FREQUENCY TO<br/>&lt; {topic} &gt;
             </div>
          ) : currentData ? (
            <div className="max-w-2xl w-full flex flex-col h-full">
              <h3 className="text-retro-gold font-display text-2xl mb-6 text-center underline decoration-retro-gold/30 underline-offset-8">
                {topic.toUpperCase()}
              </h3>
              
              <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 max-h-[300px]">
                <p className="font-mono text-retro-amber text-lg leading-relaxed whitespace-pre-wrap drop-shadow-[0_0_5px_rgba(255,176,0,0.6)] mb-8">
                  "{currentData.text}"
                </p>

                {/* Grounding Sources */}
                {currentData.sources && currentData.sources.length > 0 && (
                  <div className="border-t border-gray-800 pt-4 mt-4">
                    <h4 className="text-xs font-display text-gray-500 mb-2 uppercase tracking-widest">Data Streams (Sources):</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentData.sources.map((source, idx) => (
                        <a 
                          key={idx} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] font-mono bg-gray-900 text-gray-400 border border-gray-700 px-2 py-1 rounded hover:text-retro-phosphor hover:border-retro-phosphor transition-colors truncate max-w-[200px]"
                        >
                          {source.title} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-4 text-center text-gray-500 font-mono text-sm shrink-0">
                - END TRANSMISSION -
              </div>
            </div>
          ) : (
            <div className="text-gray-600 font-mono text-center">
              INITIALIZING RECEIVER...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};