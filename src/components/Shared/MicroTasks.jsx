import React from 'react';
import { Palette, Sparkles, Zap, Smartphone, Code, FileText } from 'lucide-react';

const tasks = [
  { icon: Palette, name: 'Fix CSS Bug', time: '30 min', price: '$15', color: 'text-pink-400 bg-pink-400/10' },
  { icon: Sparkles, name: 'Logo Cleanup', time: '1 hr', price: '$25', color: 'text-purple-400 bg-purple-400/10' },
  { icon: Zap, name: 'Landing Page Optimization', time: '2 hrs', price: '$40', color: 'text-amber-400 bg-amber-400/10' },
  { icon: Smartphone, name: 'Convert Figma to React', time: '3 hrs', price: '$60', color: 'text-sky-400 bg-sky-400/10' },
  { icon: Code, name: 'API Integration', time: '2 hrs', price: '$45', color: 'text-emerald-400 bg-emerald-400/10' },
  { icon: FileText, name: 'Content Copywriting', time: '1 hr', price: '$30', color: 'text-indigo-400 bg-indigo-400/10' },
];

export default function MicroTasks() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">⚡ Micro Tasks</h2>
        <span className="text-xs text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full font-medium">Quick Wins</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {tasks.map((task) => (
          <div
            key={task.name}
            className="group bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-500/5 transition-all duration-300 cursor-pointer"
          >
            <div className={`w-9 h-9 rounded-xl ${task.color} flex items-center justify-center mb-3`}>
              <task.icon className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 leading-tight mb-2">{task.name}</p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 mb-1.5">{task.time}</p>
            <p className="text-sm font-bold text-emerald-500">{task.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}