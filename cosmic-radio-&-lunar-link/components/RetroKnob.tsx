import React from 'react';
import { RetroKnobProps } from '../types';

export const RetroKnob: React.FC<RetroKnobProps> = ({ label, value, min, max }) => {
  // Calculate rotation based on value
  const percentage = (value - min) / (max - min);
  const rotation = -135 + (percentage * 270); // -135deg to +135deg

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="relative w-16 h-16 rounded-full bg-gradient-to-b from-gray-700 to-black shadow-[0_4px_10px_rgba(0,0,0,0.8)] border border-gray-600 flex items-center justify-center">
        {/* The rotating part */}
        <div 
          className="w-12 h-12 rounded-full bg-neutral-800 border-2 border-neutral-600 shadow-inner relative transition-transform duration-300 ease-out"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-3 bg-white rounded-full shadow-[0_0_5px_white]"></div>
        </div>
      </div>
      <span className="text-[10px] font-display uppercase tracking-widest text-gray-400">{label}</span>
    </div>
  );
};
