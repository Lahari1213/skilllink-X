import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, CheckCircle, Clock, BarChart2 } from 'lucide-react';

export default function HiringAnalytics({ projects = [], proposals = [] }) {
  const totalProposals = proposals.length;
  const acceptedProposals = proposals.filter(p => p.status === 'accepted').length;
  const responseRate = totalProposals > 0 ? Math.round((acceptedProposals / totalProposals) * 100) : 0;
  const activeProjects = projects.filter(p => p.status === 'in_progress').length;
  const openProjects = projects.filter(p => p.status === 'open').length;

  const stats = [
    { label: 'Total Proposals', value: totalProposals, icon: Users, color: 'text-blue-400 bg-blue-400/10' },
    { label: 'Hired', value: acceptedProposals, icon: CheckCircle, color: 'text-emerald-400 bg-emerald-400/10' },
    { label: 'Active', value: activeProjects, icon: Clock, color: 'text-amber-400 bg-amber-400/10' },
    { label: 'Hire Rate', value: `${responseRate}%`, icon: TrendingUp, color: 'text-purple-400 bg-purple-400/10' },
  ];

  const categories = {};
  projects.forEach(p => { categories[p.category] = (categories[p.category] || 0) + 1; });
  const topCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]).slice(0, 4);

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
          <BarChart2 className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-sm font-semibold text-gray-900 dark:text-white">Hiring Analytics</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        {stats.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-3 border border-gray-100 dark:border-gray-700/50">
              <div className={`w-7 h-7 rounded-lg ${s.color} flex items-center justify-center mb-2`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{s.value}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">{s.label}</p>
            </div>
          );
        })}
      </div>

      {topCategories.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">Projects by Category</p>
          <div className="space-y-2">
            {topCategories.map(([cat, count]) => {
              const pct = Math.round((count / projects.length) * 100);
              return (
                <div key={cat}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600 dark:text-gray-400 truncate">{cat}</span>
                    <span className="text-gray-500 ml-2">{count}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-blue-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}