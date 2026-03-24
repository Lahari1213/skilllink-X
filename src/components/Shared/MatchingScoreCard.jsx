import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, Shield, CheckCircle } from 'lucide-react';

function ScoreBar({ label, value, color = 'emerald' }) {
  const barColor = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    amber: 'bg-amber-500',
  }[color] || 'bg-emerald-500';

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400">{label}</span>
        <span className="text-xs font-semibold text-white">{value}%</span>
      </div>
      <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className={`h-full rounded-full ${barColor}`}
        />
      </div>
    </div>
  );
}

const trustBadges = {
  verified: { label: 'Verified', icon: CheckCircle, color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
  top_rated: { label: 'Top Rated', icon: Star, color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
  ai_trusted: { label: 'AI Trusted', icon: Sparkles, color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
};

export default function MatchScoreCard({ freelancer, onHire }) {
  const score = freelancer.overall_score || 88;
  const badges = freelancer.badges || ['verified', 'ai_trusted'];

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 24px 48px -12px rgba(16,185,129,0.15)' }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      className="bg-gray-800 border border-gray-700 hover:border-emerald-500/30 rounded-2xl p-5 transition-colors duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
            {(freelancer.name || 'F').charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-white text-sm">{freelancer.name}</p>
            <p className="text-xs text-gray-400">{freelancer.role}</p>
          </div>
        </div>
        {/* AI Match Score */}
        <div className="text-center">
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#1f2937" strokeWidth="3" />
              <motion.circle
                cx="18" cy="18" r="15" fill="none"
                stroke="url(#scoreGrad)" strokeWidth="3"
                strokeDasharray={`${score * 0.942} 94.2`}
                strokeLinecap="round"
                initial={{ strokeDasharray: '0 94.2' }}
                animate={{ strokeDasharray: `${score * 0.942} 94.2` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-white">{score}%</span>
            </div>
          </div>
          <p className="text-[9px] text-emerald-400 font-medium mt-0.5">AI Match</p>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {badges.map(b => {
          const badge = trustBadges[b];
          if (!badge) return null;
          const Icon = badge.icon;
          return (
            <span key={b} className={`flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border ${badge.color}`}>
              <Icon className="w-2.5 h-2.5" /> {badge.label}
            </span>
          );
        })}
      </div>

      {/* Score Breakdown */}
      <div className="space-y-2 mb-4">
        <ScoreBar label="Skill Match" value={freelancer.skill_match || 90} color="emerald" />
        <ScoreBar label="Experience Match" value={freelancer.experience_match || 85} color="blue" />
        <ScoreBar label="Past Success" value={freelancer.success_rate || 92} color="purple" />
        <ScoreBar label="Budget Fit" value={freelancer.budget_fit || 88} color="amber" />
      </div>

      {/* Skills */}
      {freelancer.skills?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {freelancer.skills.slice(0, 4).map(s => (
            <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium">{s}</span>
          ))}
        </div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
        onClick={() => onHire && onHire(freelancer)}
        className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors hover:shadow-lg hover:shadow-emerald-500/30"
      >
        Hire Now
      </motion.button>
    </motion.div>
  );
}