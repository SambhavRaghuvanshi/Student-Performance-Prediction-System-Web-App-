import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, BarChart3, TrendingUp } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] max-w-7xl">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-400/20 rounded-full blur-[100px] opacity-60 mix-blend-multiply" />
        <div className="absolute top-1/2 left-[40%] -translate-x-1/2 -translate-y-[60%] w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-[100px] opacity-60 mix-blend-multiply" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-brand-100 shadow-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-brand-600" />
          <span className="text-sm font-medium text-slate-800">Next-Gen AI Analysis</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl mx-auto leading-[1.1]"
        >
          Predict Student Performance with{' '}
          <span className="text-gradient">Intelligent AI Insights</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium"
        >
          Analyze academic history, lifestyle patterns, and study habits to forecast outcomes and generate personalized recommendations for success.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="http://localhost:8080/StudentPredictionSystem/" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl text-base font-semibold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 inline-flex">
            Try Prediction Free
            <ArrowRight className="w-4 h-4" />
          </a>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-xl text-base font-semibold transition-all shadow-md border border-slate-200 hover:-translate-y-1">
            Learn More
          </button>
        </motion.div>

        {/* Floating UI Elements Mockup */}
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, type: "spring", stiffness: 50 }}
            className="mt-20 relative mx-auto max-w-4xl"
        >
           <div className="absolute inset-x-0 -bottom-20 bg-gradient-to-t from-slate-50 to-transparent h-40 z-20 pointer-events-none" />
           <div className="glass-card rounded-2xl p-2 bg-white/40 ring-1 ring-black/5 overflow-hidden">
             <div className="bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden relative">
               
               {/* Browser Header dots */}
               <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                 <div className="w-3 h-3 rounded-full bg-red-400" />
                 <div className="w-3 h-3 rounded-full bg-amber-400" />
                 <div className="w-3 h-3 rounded-full bg-emerald-400" />
               </div>

               {/* Mockup Content */}
               <div className="p-6 md:p-10 text-left grid md:grid-cols-2 gap-8 items-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-10 opacity-95">
                  <div className="space-y-6">
                    <div className="h-4 w-1/3 bg-slate-200 rounded animate-pulse" />
                    <div className="space-y-2">
                       <div className="h-10 w-full bg-slate-100 rounded-lg border border-slate-200" />
                       <div className="h-10 w-full bg-slate-100 rounded-lg border border-slate-200" />
                       <div className="h-10 w-3/4 bg-slate-100 rounded-lg border border-slate-200" />
                    </div>
                    <div className="h-12 w-full bg-brand-600 rounded-xl shadow-md opacity-90" />
                  </div>
                  <div className="relative h-64 w-full rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 flex items-center justify-center p-6">
                     <motion.div 
                        animate={{ y: [0, -10, 0] }} 
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="glass-card absolute top-4 -left-8 p-4 rounded-xl flex items-center gap-3"
                     >
                       <div className="bg-emerald-100 p-2 rounded-lg">
                         <TrendingUp className="w-5 h-5 text-emerald-600" />
                       </div>
                       <div>
                         <p className="text-xs text-slate-500 font-medium">Prediction</p>
                         <p className="text-sm font-bold text-slate-800">Excellent (92%)</p>
                       </div>
                     </motion.div>

                     <motion.div 
                        animate={{ y: [0, 10, 0] }} 
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                        className="glass-card absolute bottom-8 -right-4 p-4 rounded-xl flex items-center gap-3"
                     >
                       <div className="bg-brand-100 p-2 rounded-lg">
                         <BarChart3 className="w-5 h-5 text-brand-600" />
                       </div>
                       <div>
                         <p className="text-xs text-slate-500 font-medium">Confidence</p>
                         <p className="text-sm font-bold text-slate-800">High Score Validated</p>
                       </div>
                     </motion.div>

                     {/* Center Graphic */}
                     <div className="w-32 h-32 rounded-full border-8 border-indigo-100 border-t-brand-500 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                        <div className="w-24 h-24 rounded-full bg-brand-50" />
                     </div>
                  </div>
               </div>

             </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
