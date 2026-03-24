import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * SwapCard – 3-D flip card.
 * Front: icon + title + value
 * Back:  description + CTA link
 */
export default function SwapCard({ icon: Icon, title, value, color, description, to, gradient }) {
  const [flipped, setFlipped] = useState(false);

  const colorMap = {
    blue:    { icon: 'text-blue-400 bg-blue-400/10',    grad: 'from-blue-500 to-blue-600' },
    emerald: { icon: 'text-emerald-400 bg-emerald-400/10', grad: 'from-emerald-500 to-emerald-600' },
    purple:  { icon: 'text-purple-400 bg-purple-400/10', grad: 'from-purple-500 to-purple-600' },
    amber:   { icon: 'text-amber-400 bg-amber-400/10',  grad: 'from-amber-500 to-amber-600' },
    rose:    { icon: 'text-rose-400 bg-rose-400/10',    grad: 'from-rose-500 to-rose-600' },
    indigo:  { icon: 'text-indigo-400 bg-indigo-400/10', grad: 'from-indigo-500 to-indigo-600' },
  };

  const c = colorMap[color] || colorMap.emerald;

  return (
    <div
      className="relative cursor-pointer"
      style={{ perspective: '900px', height: '148px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped(f => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformStyle: 'preserve-3d', width: '100%', height: '100%', position: 'relative' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 flex flex-col justify-between"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.icon}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
          <p className="text-xs text-gray-300 dark:text-gray-600">Hover to explore →</p>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${c.grad} rounded-2xl p-5 flex flex-col justify-between`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div>
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center mb-3">
              <Icon className="w-4 h-4 text-white" />
            </div>
            <p className="text-white font-semibold text-sm">{title}</p>
            <p className="text-white/80 text-xs mt-1 leading-relaxed">{description}</p>
          </div>
          {to && (
            <Link
              to={to}
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-1 text-white text-xs font-semibold bg-white/20 hover:bg-white/30 transition-colors rounded-lg px-3 py-1.5 w-fit"
            >
              Go <ArrowRight className="w-3 h-3" />
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  );
}