import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FormInput, Cpu, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <FormInput className="w-8 h-8 text-white" />,
    title: "1. Enter Student Data",
    description: "Input key academic markers, attendance percentages, and study habits into our intuitive interface.",
    color: "bg-blue-500",
    gradient: "from-blue-600 to-blue-400"
  },
  {
    icon: <Cpu className="w-8 h-8 text-white" />,
    title: "2. AI Analyzes Multiple Factors",
    description: "Our proprietary algorithm processes the varied inputs against thousands of historical student outcomes.",
    color: "bg-brand-500",
    gradient: "from-brand-600 to-indigo-500"
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-white" />,
    title: "3. Get Performance Prediction",
    description: "Receive a categorized tier prediction (Excellent to Poor) along with a tailored success roadmap.",
    color: "bg-emerald-500",
    gradient: "from-emerald-500 to-teal-400"
  }
];

export function HowItWorks() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100 skew-x-12 translate-x-1/2 opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block bg-white border border-slate-200 px-4 py-1.5 rounded-full text-slate-600 font-semibold text-sm mb-4"
          >
            How Predu Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Three steps to <span className="text-gradient">Clarity</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-1 bg-slate-200 rounded-full" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative flex flex-col items-center"
              >
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-8 shadow-xl shadow-${step.color.split('-')[1]}-500/20 z-10 mx-auto transform hover:scale-105 transition-transform duration-300`}>
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-600 font-medium leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
