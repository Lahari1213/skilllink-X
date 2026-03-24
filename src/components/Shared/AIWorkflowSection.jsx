import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Brain, Tag, BarChart2, Sparkles, UserCheck } from 'lucide-react';

const flow = [
  { icon: FileText, label: 'Client Posts Project', color: 'from-sky-400 to-blue-500', glow: 'shadow-blue-500/20' },
  { icon: Brain, label: 'AI Analyzes Requirements', color: 'from-purple-400 to-indigo-500', glow: 'shadow-purple-500/20' },
  { icon: Tag, label: 'Skills Extracted', color: 'from-pink-400 to-rose-500', glow: 'shadow-rose-500/20' },
  { icon: BarChart2, label: 'Freelancers Ranked', color: 'from-amber-400 to-orange-500', glow: 'shadow-amber-500/20' },
  { icon: Sparkles, label: 'Top Matches Recommended', color: 'from-emerald-400 to-teal-500', glow: 'shadow-emerald-500/20' },
  { icon: UserCheck, label: 'Client Hires Freelancer', color: 'from-green-400 to-emerald-500', glow: 'shadow-green-500/20' },
];

export default function AIWorkflowSection() {
  return (
    <section className="py-24 px-4 bg-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.04)_0%,_transparent_70%)]" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 text-purple-400 rounded-full text-sm font-medium mb-5 border border-purple-500/20"
          >
            <Brain className="w-4 h-4" /> AI-Powered Workflow
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white"
          >
            How AI Finds Your{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              Perfect Match
            </span>
          </motion.h2>
        </div>

        {/* Desktop: horizontal flow */}
        <div className="hidden md:flex items-center justify-between gap-2">
          {flow.map((step, i) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.label}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="flex flex-col items-center gap-2 flex-1 min-w-0"
                >
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg ${step.glow} flex-shrink-0`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <p className="text-[11px] text-gray-300 text-center leading-tight font-medium">{step.label}</p>
                </motion.div>
                {i < flow.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.15 }}
                    className="flex-shrink-0 w-6 h-px bg-gradient-to-r from-gray-600 to-gray-700 relative"
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Mobile: vertical list */}
        <div className="md:hidden space-y-3">
          {flow.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 bg-gray-800/60 rounded-2xl p-4 border border-gray-700/50"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm text-gray-200 font-medium">{step.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}