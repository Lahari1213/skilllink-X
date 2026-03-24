import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ChevronRight, CheckCircle, Loader2, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const DEMO_PROJECT = {
  title: 'AI-Powered E-Commerce Platform',
  description: 'Build a full-stack e-commerce platform with AI product recommendations, real-time inventory tracking, and a mobile-responsive UI.',
};

const steps = [
  { id: 1, label: 'Client posts project', detail: DEMO_PROJECT.title },
  { id: 2, label: 'AI analyzes requirements', detail: 'Extracting skills, complexity & budget...' },
  { id: 3, label: 'Skills extracted', detail: 'React, Node.js, MongoDB, AI/ML, UI/UX' },
  { id: 4, label: 'Freelancers ranked', detail: 'Scoring 240 profiles...' },
  { id: 5, label: 'Top matches recommended', detail: '5 perfect matches found!' },
  { id: 6, label: 'Client hires freelancer', detail: 'Smart contract payment locked 🎉' },
];

export default function DemoMode() {
  const [open, setOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const runDemo = async () => {
    setRunning(true);
    setCurrentStep(0);
    setAnalysis(null);

    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i + 1);
      if (i === 1) {
        // Actually call AI for analysis
        const res = await base44.integrations.Core.InvokeLLM({
          prompt: `Analyze this project: "${DEMO_PROJECT.title}". ${DEMO_PROJECT.description}`,
          response_json_schema: {
            type: 'object',
            properties: {
              required_skills: { type: 'array', items: { type: 'string' } },
              estimated_duration: { type: 'string' },
              budget_range: { type: 'string' },
              complexity: { type: 'string' },
              experience_level: { type: 'string' },
            }
          }
        });
        setAnalysis(res);
      }
      await new Promise(r => setTimeout(r, i === 1 ? 500 : 900));
    }
    setRunning(false);
  };

  const reset = () => { setCurrentStep(0); setAnalysis(null); setRunning(false); };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => { setOpen(true); reset(); }}
        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300"
      >
        <Zap className="w-4 h-4" /> Demo Mode
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-gray-900 border border-purple-500/30 rounded-3xl p-6 w-full max-w-md shadow-2xl shadow-purple-500/10"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-white">AI Demo Scenario</h3>
                </div>
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Project card */}
              <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/50 mb-5">
                <p className="text-xs text-gray-400 mb-0.5">Demo Project</p>
                <p className="text-sm font-semibold text-white">{DEMO_PROJECT.title}</p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{DEMO_PROJECT.description}</p>
              </div>

              {/* Steps */}
              <div className="space-y-2 mb-5">
                {steps.map((step) => {
                  const done = currentStep > step.id;
                  const active = currentStep === step.id;
                  return (
                    <motion.div
                      key={step.id}
                      animate={active ? { x: [0, 4, 0] } : {}}
                      transition={{ repeat: running && active ? Infinity : 0, duration: 0.6 }}
                      className={`flex items-center gap-3 p-2.5 rounded-xl transition-all duration-300 ${active ? 'bg-purple-500/10 border border-purple-500/20' : done ? 'opacity-60' : 'opacity-30'}`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-emerald-500' : active ? 'bg-purple-500' : 'bg-gray-700'}`}>
                        {done ? <CheckCircle className="w-3.5 h-3.5 text-white" /> : active && running ? <Loader2 className="w-3 h-3 text-white animate-spin" /> : <span className="text-[10px] text-white font-bold">{step.id}</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-white">{step.label}</p>
                        {(active || done) && <p className="text-[10px] text-gray-400 truncate">{step.detail}</p>}
                      </div>
                      {active && <ChevronRight className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />}
                    </motion.div>
                  );
                })}
              </div>

              {/* AI Analysis result */}
              <AnimatePresence>
                {analysis && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-3 mb-4">
                    <p className="text-xs font-semibold text-emerald-400 mb-2">✨ AI Analysis Complete</p>
                    <div className="flex flex-wrap gap-1">
                      {analysis.required_skills?.map(s => (
                        <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400">{s}</span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">{analysis.complexity} complexity · {analysis.estimated_duration} · {analysis.budget_range}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex gap-3">
                {!running && currentStep === 0 && (
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={runDemo}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" /> Run Demo
                  </motion.button>
                )}
                {!running && currentStep > 0 && (
                  <motion.button whileHover={{ scale: 1.02 }} onClick={reset}
                    className="flex-1 py-2.5 rounded-xl border border-gray-600 text-gray-300 text-sm hover:bg-gray-800 transition-colors">
                    Run Again
                  </motion.button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}