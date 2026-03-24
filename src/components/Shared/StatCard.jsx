import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function StatCard({ title, value, icon: Icon, color = 'emerald', subtitle }) {
  const colors = {
    emerald: { icon: 'text-emerald-400 bg-emerald-400/10' },
    blue: { icon: 'text-blue-400 bg-blue-400/10' },
    indigo: { icon: 'text-indigo-400 bg-indigo-400/10' },
    purple: { icon: 'text-purple-400 bg-purple-400/10' },
    amber: { icon: 'text-amber-400 bg-amber-400/10' },
    rose: { icon: 'text-rose-400 bg-rose-400/10' },
  };

  const c = colors[color] || colors.emerald;

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={cn(
        "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 cursor-default"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider truncate">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1.5">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <motion.div
          whileHover={{ rotate: 10, scale: 1.15 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12 }}
          className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", c.icon)}
        >
          <Icon className="w-5 h-5" />
        </motion.div>
      </div>
    </motion.div>
  );
}