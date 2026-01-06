
import React, { useState } from 'react';
import { generateTikTokHooks } from '../services/geminiService';
import { HookResult } from '../types';

const InteractiveHookGen: React.FC = () => {
  const [product, setProduct] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HookResult | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!product.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await generateTikTokHooks(product);
      setResult(data);
    } catch (err) {
      setError('Failed to generate. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="tool" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-black rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl">
          <div className="text-center mb-10">
            <span className="text-pink-500 font-bold uppercase tracking-widest text-sm">Interactive Demo</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2">Test Our Hook Strategy</h2>
            <p className="text-gray-400 mt-4">Enter any product name below and see our AI generate viral-ready TikTok hooks instantly.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <input 
              type="text" 
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="e.g. Waterproof Liquid Lipstick"
              className="flex-1 bg-gray-800 border-none rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-pink-500 outline-none"
            />
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="bg-pink-600 hover:bg-pink-700 disabled:opacity-50 px-8 py-4 rounded-2xl font-bold transition flex items-center justify-center space-x-2"
            >
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <>
                  <i className="fas fa-wand-magic-sparkles"></i>
                  <span>Generate Hooks</span>
                </>
              )}
            </button>
          </div>

          {error && <div className="text-red-400 mb-6 text-center">{error}</div>}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid md:grid-cols-3 gap-4">
                {result.hooks.map((h, i) => (
                  <div key={i} className="bg-gray-800/50 border border-gray-700 p-6 rounded-2xl">
                    <div className="text-pink-500 text-xs font-bold mb-2 uppercase">Hook #{i+1}</div>
                    <p className="text-sm font-medium leading-relaxed">"{h}"</p>
                  </div>
                ))}
              </div>
              <div className="bg-gradient-to-br from-pink-900/40 to-cyan-900/40 border border-pink-500/20 p-6 rounded-2xl">
                <div className="flex items-center space-x-2 text-cyan-400 font-bold mb-3 uppercase text-sm">
                  <i className="fas fa-lightbulb"></i>
                  <span>Strategy Suggestion</span>
                </div>
                <p className="text-gray-300 italic">"{result.contentIdea}"</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-pink-500/10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full"></div>
    </section>
  );
};

export default InteractiveHookGen;
