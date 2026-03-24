import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle, Circle } from 'lucide-react';

const checks = [
  { label: 'Profile photo', key: 'photo' },
  { label: 'Bio added', key: 'bio' },
  { label: 'Skills listed', key: 'skills' },
  { label: 'Hourly rate set', key: 'rate' },
  { label: 'Portfolio added', key: 'portfolio' },
];

export default function ProfileStrength({ user }) {
  const completed = [
    user?.avatar_url ? 'photo' : null,
    user?.bio ? 'bio' : null,
    user?.skills?.length ? 'skills' : null,
    user?.hourly_rate ? 'rate' : null,
    user?.portfolio_url ? 'portfolio' : null,
  ].filter(Boolean);

  const score = Math.round((completed.length / checks.length) * 100);
  const color = score >= 80 ? 'emerald' : score >= 50 ? 'amber' : 'rose';
  const barColors = { emerald: 'bg-emerald-500', amber: 'bg-amber-500', rose: 'bg-rose-500' };
  const textColors = { emerald: 'text-emerald-400', amber: 'text-amber-400', rose: 'text-rose-400' };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">Profile Strength</span>
        </div>
        <span className={`text-lg font-bold ${textColors[color]}`}>{score}%</span>
      </div>
      <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full ${barColors[color]}`}
        />
      </div>
      <div className="space-y-1.5">
        {checks.map(c => {
          const done = completed.includes(c.key);
          return (
            <div key={c.key} className="flex items-center gap-2">
              {done
                ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                : <Circle className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />}
              <span className={`text-xs ${done ? 'text-gray-600 dark:text-gray-300' : 'text-gray-400'}`}>{c.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}