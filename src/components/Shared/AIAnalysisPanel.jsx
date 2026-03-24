import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Clock, DollarSign, BarChart2, User, Loader2 } from 'lucide-react';

const complexityColors = {
  Low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  High: 'text-rose-400 bg-rose-400/10 border-rose-400/20',
};

export default function AIAnalysisPanel({ analysis, loading }) {
  return (
    <AnimatePresence>
      {(loading || analysis) && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-emerald-500/5 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-white">AI Analysis</span>
            {loading && <Loader2 className="w-3.5 h-3.5 text-purple-400 animate-spin ml-auto" />}
          </div>

          {loading && (
            <div className="space-y-2.5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-700/50 rounded-lg animate-pulse" style={{ width: `${70 + i * 8}%` }} />
              ))}
            </div>
          )}

          {!loading && analysis && (
            <div className="space-y-3">
              {/* Skills */}
              <div>
                <p className="text-xs text-gray-400 mb-1.5">Required Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.required_skills?.map(skill => (
                    <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <p className="text-xs text-gray-400">Duration</p>
                  </div>
                  <p className="text-sm font-semibold text-white">{analysis.estimated_duration}</p>
                </div>
                <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <BarChart2 className="w-3.5 h-3.5 text-purple-400" />
                    <p className="text-xs text-gray-400">Complexity</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${complexityColors[analysis.complexity] || complexityColors.Medium}`}>
                    {analysis.complexity}
                  </span>
                </div>
                <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    <p className="text-xs text-gray-400">Budget Range</p>
                  </div>
                  <p className="text-sm font-semibold text-white">{analysis.budget_range}</p>
                </div>
                <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <p className="text-xs text-gray-400">Experience</p>
                  </div>
                  <p className="text-sm font-semibold text-white">{analysis.experience_level}</p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}