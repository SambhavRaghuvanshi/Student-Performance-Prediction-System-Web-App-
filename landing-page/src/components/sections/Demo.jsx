import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export function Demo() {
  return (
    <section id="demo" className="py-32 bg-slate-900 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-white font-medium text-sm mb-6">
              Live Preview
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Experience the Prediction Engine
            </h2>
            <p className="text-xl text-slate-300 mb-8 font-medium">
              See how our advanced model processes exactly 14 key data points to generate an accurate performance forecast.
            </p>
            
            <ul className="space-y-4 mb-10">
              {['Intuitive multi-column input form', 'Real-time percentage validation', 'Instant tier categorization', 'Actionable final recommendation'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-200">
                  <div className="bg-brand-500/20 p-1 rounded-full text-brand-400">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-base">{item}</span>
                </li>
              ))}
            </ul>

            <a href="http://localhost:8080/StudentPredictionSystem/" className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-brand-500/25 transition-all w-full sm:w-auto hover:-translate-y-1 inline-block text-center">
              Start Demo Now
            </a>
          </motion.div>

          {/* Interactive Form Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full h-[600px] bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden relative"
          >
            {/* Mockup Header */}
            <div className="h-14 bg-slate-900 border-b border-slate-700 flex items-center px-6 gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-700" />
              <div className="w-3 h-3 rounded-full bg-slate-700" />
              <div className="w-3 h-3 rounded-full bg-slate-700" />
              <div className="mx-auto bg-slate-800 h-6 w-1/3 rounded-md" />
            </div>

            <div className="p-8">
              <div className="w-full h-8 bg-slate-700 rounded-lg mb-8" />
              <div className="grid grid-cols-3 gap-6">
                 {/* Column 1 */}
                 <div className="space-y-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={`c1-${i}`}>
                        <div className="w-20 h-3 bg-slate-600 rounded mb-2" />
                        <div className="w-full h-10 bg-slate-900/50 rounded-lg border border-slate-700" />
                      </div>
                    ))}
                 </div>
                 {/* Column 2 */}
                 <div className="space-y-4 pt-12">
                    {[...Array(4)].map((_, i) => (
                      <div key={`c2-${i}`}>
                        <div className="w-24 h-3 bg-slate-600 rounded mb-2" />
                        <div className="w-full h-10 bg-slate-900/50 rounded-lg border border-slate-700" />
                      </div>
                    ))}
                 </div>
                 {/* Column 3 */}
                 <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={`c3-${i}`}>
                        <div className="w-16 h-3 bg-slate-600 rounded mb-2" />
                        <div className="w-full h-10 bg-slate-900/50 rounded-lg border border-slate-700" />
                      </div>
                    ))}
                    <div className="w-full h-10 mt-6 bg-brand-600 rounded-lg shadow-lg hover:bg-brand-500 cursor-pointer flex items-center justify-center">
                       <div className="w-20 h-4 bg-white/20 rounded" />
                    </div>
                 </div>
              </div>

               {/* Result overlay simulated */}
               <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute bottom-8 left-8 right-8 bg-white p-6 rounded-2xl shadow-2xl border border-slate-200"
               >
                 <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">Final Prediction: Good</h4>
                      <p className="text-slate-500 text-sm font-medium">Score: 84 / 100</p>
                    </div>
                    <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                      High Confidence
                    </div>
                 </div>
                 <p className="text-sm text-slate-600">
                   "You are doing well, but improving lecture attendance and reducing social media time could push you into the Excellent tier."
                 </p>
               </motion.div>
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}
