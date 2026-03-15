import React from 'react';
import { motion } from 'motion/react';

export const FAQContent = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-3xl mx-auto"
    >
      <div className="text-center mb-20">
        <h2 className="text-[11px] font-sans uppercase tracking-[0.2em] text-stone-400 mb-6">Support & Guidance</h2>
        <h1 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-stone-900 mb-8">Troubleshooting</h1>
        <div className="w-16 h-[1px] bg-stone-300 mx-auto"></div>
      </div>

      <div className="space-y-12">
        {/* FAQ Item 1 */}
        <div className="border-b border-stone-200 pb-10">
          <h3 className="text-xl font-serif text-stone-800 mb-4">IP is set up, connection was normal before, why can't it connect after a while?</h3>
          <p className="text-stone-500 font-sans font-light leading-relaxed">
            <span className="text-[10px] uppercase tracking-[0.1em] text-stone-400 mr-3">Answer</span> 
            Your Main / Secondary PC IP has changed. Please repeat the setup steps to correct the IP in the program.
          </p>
        </div>

        {/* FAQ Item 2 */}
        <div className="border-b border-stone-200 pb-10">
          <h3 className="text-xl font-serif text-stone-800 mb-4">Why does EZAI jump to 1000ms?</h3>
          <p className="text-stone-500 font-sans font-light leading-relaxed">
            <span className="text-[10px] uppercase tracking-[0.1em] text-stone-400 mr-3">Answer</span> 
            This indicates that the transmission is disconnected due to insufficient network bandwidth. Plugging in ethernet cables for both computers will improve this.
          </p>
        </div>

        {/* FAQ Item 3 */}
        <div className="border-b border-stone-200 pb-10">
          <h3 className="text-xl font-serif text-stone-800 mb-4">Why does EZAI become unresponsive when clicking run?</h3>
          <p className="text-stone-500 font-sans font-light leading-relaxed">
            <span className="text-[10px] uppercase tracking-[0.1em] text-stone-400 mr-3">Answer</span> 
            Your machine might have had its HWID changed or similar operations performed. Please do not block the HWID.
          </p>
        </div>

        {/* FAQ Item 4 */}
        <div className="border-b border-stone-200 pb-10">
          <h3 className="text-xl font-serif text-stone-800 mb-6">Prompt says "waiting for remote ******* connection...", what should I do?</h3>
          <p className="text-stone-500 font-sans font-light leading-relaxed mb-6">
            <span className="text-[10px] uppercase tracking-[0.1em] text-stone-400 mr-3">Answer</span> 
            Please ensure that both the Main and Secondary PCs are on the same local network and the firewall is completely disabled on both machines.
          </p>
          <div className="overflow-hidden rounded-sm border border-stone-200">
            <img 
              src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgD9RQkxkSSP2aW8fkKhN15EocxndJ95gYU7SK8XnAY7JsKzsSkbao6YGcgDKLoVnPT2eE2wurcFgKnQtYMoK73WwZ/image.jpg" 
              alt="Connection Troubleshooting" 
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
