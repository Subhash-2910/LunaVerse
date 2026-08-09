import React, { useState } from 'react';
import { TheoryPost } from '../types';
import { peerReviewTheory } from '../services/geminiService';

export const TheoryLab: React.FC = () => {
  const [theories, setTheories] = useState<TheoryPost[]>([
    {
      id: '1',
      author: 'Dr. Zarkov',
      title: 'Dark Matter as Fuel',
      content: 'I believe we can harvest dark matter using magnetic scoops similar to Bussard Ramjets.',
      votes: 42,
      peerReview: 'An intriguing concept, though the magnetic properties of dark matter remain elusive. Proceed with caution!'
    }
  ]);
  const [newTheory, setNewTheory] = useState('');
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTheory.trim() || !title.trim()) return;

    setIsSubmitting(true);
    
    // Get AI Feedback
    const review = await peerReviewTheory(newTheory);

    const post: TheoryPost = {
      id: Date.now().toString(),
      author: 'Cadet User',
      title: title,
      content: newTheory,
      votes: 0,
      peerReview: review
    };

    setTheories([post, ...theories]);
    setTitle('');
    setNewTheory('');
    setIsSubmitting(false);
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-4">
      {/* Input Section */}
      <div className="w-full md:w-1/3 bg-retro-panel border-2 border-gray-600 rounded-lg p-6 shadow-lg">
        <h2 className="text-retro-gold font-display text-xl mb-4 border-b border-gray-600 pb-2">
          SUBMIT HYPOTHESIS
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-400 text-xs font-mono mb-1 uppercase">Subject</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-black border border-gray-600 text-retro-amber font-mono p-2 focus:border-retro-gold outline-none rounded"
              placeholder="Ex: Lunar Tunnels..."
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs font-mono mb-1 uppercase">Abstract</label>
            <textarea 
              value={newTheory}
              onChange={(e) => setNewTheory(e.target.value)}
              className="w-full bg-black border border-gray-600 text-gray-300 font-mono p-2 focus:border-retro-gold outline-none rounded h-32 resize-none"
              placeholder="Describe your theory..."
              disabled={isSubmitting}
            />
          </div>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`mt-2 py-3 px-4 ${isSubmitting ? 'bg-gray-700' : 'bg-retro-gold hover:bg-yellow-600'} text-black font-display font-bold uppercase tracking-widest transition-colors rounded`}
          >
            {isSubmitting ? 'Processing...' : 'Publish to Network'}
          </button>
        </form>
      </div>

      {/* List Section */}
      <div className="w-full md:w-2/3 space-y-4 overflow-y-auto max-h-[600px] custom-scrollbar pr-2">
         {theories.map((theory) => (
           <div key={theory.id} className="bg-black/40 border border-gray-700 p-6 rounded-xl relative overflow-hidden group hover:border-retro-gold/50 transition-colors">
             <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-display text-gray-200">{theory.title}</h3>
                <span className="text-xs font-mono text-gray-500">ID: {theory.id}</span>
             </div>
             <p className="text-gray-400 font-mono text-sm mb-4 border-l-2 border-gray-600 pl-3">
               "{theory.content}"
             </p>
             <div className="mt-4 bg-retro-panel/50 p-3 rounded border border-gray-700">
               <div className="flex items-center gap-2 mb-1">
                 <span className="text-retro-phosphor text-xs font-bold uppercase">System Review:</span>
               </div>
               <p className="text-retro-phosphor font-mono text-sm">
                 {theory.peerReview}
               </p>
             </div>
             <div className="mt-3 flex justify-between items-center text-xs text-gray-500 font-mono">
                <span>AUTHOR: {theory.author.toUpperCase()}</span>
                <span>VOTES: {theory.votes}</span>
             </div>
           </div>
         ))}
      </div>
    </div>
  );
};
