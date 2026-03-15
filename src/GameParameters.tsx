import React from 'react';
import { motion } from 'motion/react';

export const GameParameters = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-4xl mx-auto mb-32"
    >
      <div className="text-center mb-20">
        <h2 className="text-[11px] font-sans uppercase tracking-[0.2em] text-stone-400 mb-6">Configuration</h2>
        <h1 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-stone-900 mb-8">Game Parameters</h1>
        <div className="w-16 h-[1px] bg-stone-300 mx-auto"></div>
      </div>

      <div className="space-y-16">
        {/* Apex Legends Section */}
        <div className="bg-white border border-stone-200 p-10 md:p-16 shadow-sm">
          <div className="flex items-center justify-between mb-12 border-b border-stone-100 pb-8">
            <h3 className="text-3xl font-serif text-stone-900">Apex Legends</h3>
            <span className="text-[10px] uppercase tracking-[0.15em] text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">Supported</span>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Play Modes */}
            <div className="space-y-8">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.15em] text-stone-400 mb-4">Supported Play Modes</h4>
                <ul className="space-y-3">
                  <li className="flex items-start text-stone-700 font-light">
                    <span className="mr-3 text-emerald-500">✓</span>
                    <span>Dual-PC Mode + Kmbox Net <span className="text-stone-400 italic">(Recommended)</span></span>
                  </li>
                  <li className="flex items-start text-stone-700 font-light">
                    <span className="mr-3 text-emerald-500">✓</span>
                    <span>Single-PC Mode + Kmbox Net</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] uppercase tracking-[0.15em] text-stone-400 mb-4">Unsupported Modes</h4>
                <ul className="space-y-3">
                  <li className="flex items-start text-stone-500 font-light line-through opacity-70">
                    <span className="mr-3 text-red-400 no-underline">✕</span>
                    <span>Single-PC Mode (Without Kmbox)</span>
                  </li>
                  <li className="flex items-start text-stone-500 font-light line-through opacity-70">
                    <span className="mr-3 text-red-400 no-underline">✕</span>
                    <span>Dual-PC Mode (Without Kmbox)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Parameters & Notes */}
            <div className="space-y-8">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.15em] text-stone-400 mb-4">Recommended Parameters</h4>
                <div className="bg-stone-50 p-6 border border-stone-100 rounded-sm space-y-4">
                  <p className="text-sm text-stone-600 font-light leading-relaxed">
                    Parameters are already preset. For first-time use, adjust the following in <span className="font-medium text-stone-800">Inference Settings</span> to match your in-game settings:
                  </p>
                  <ol className="list-decimal list-inside text-sm text-stone-700 font-light space-y-2 ml-2">
                    <li>Game Resolution</li>
                    <li>Game Mouse Sensitivity</li>
                    <li>Game FOV (Field of View)</li>
                  </ol>
                  <div className="pt-4 mt-4 border-t border-stone-200">
                    <p className="text-sm text-stone-600 font-light leading-relaxed">
                      <strong className="font-medium text-stone-800">Aim Assist Strength:</strong> Adjust via "Aim Settings - AI Mouse Sensitivity" (higher = stronger). Please operate with caution.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="mt-12 pt-8 border-t border-stone-100">
            <h4 className="text-[11px] uppercase tracking-[0.15em] text-stone-400 mb-4">Important Notes</h4>
            <ul className="space-y-3 text-sm text-stone-600 font-light">
              <li className="flex items-start">
                <span className="mr-3 text-stone-300">—</span>
                <span>This game <strong>MUST</strong> be played using Kmbox Net, otherwise the AI cannot achieve the aiming effect.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-stone-300">—</span>
                <span>Please use EZAI reasonably and avoid dangerous operations to prevent manual review.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-stone-300">—</span>
                <span className="text-amber-700">Before June 1, 2026, only Dual-PC Mode + Kmbox Net is recommended for playing.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
