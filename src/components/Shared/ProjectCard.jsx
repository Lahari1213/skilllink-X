import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

const statusColors = {
  open: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  in_progress: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  completed: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  cancelled: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

const categoryColors = {
  'Web Development': 'bg-sky-500/10 text-sky-400',
  'Mobile Apps': 'bg-violet-500/10 text-violet-400',
  'AI/ML': 'bg-rose-500/10 text-rose-400',
  'UI/UX': 'bg-amber-500/10 text-amber-400',
  'Blockchain': 'bg-emerald-500/10 text-emerald-400',
  'Data Science': 'bg-indigo-500/10 text-indigo-400',
  'DevOps': 'bg-orange-500/10 text-orange-400',
  'Other': 'bg-gray-500/10 text-gray-400',
};

export default function ProjectCard({ project, actionLabel, onAction, showStatus = true }) {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 24px 48px -12px rgba(16,185,129,0.12)' }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 dark:hover:border-emerald-500/20 transition-colors duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
            {project.title}
          </h3>
          {project.client_name && (
            <p className="text-xs text-gray-400 mt-0.5">by {project.client_name}</p>
          )}
        </div>
        {showStatus && (
          <Badge variant="outline" className={`ml-2 flex-shrink-0 text-xs ${statusColors[project.status] || statusColors.open}`}>
            {(project.status || 'open').replace('_', ' ')}
          </Badge>
        )}
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.category && (
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryColors[project.category] || categoryColors.Other}`}>
            {project.category}
          </span>
        )}
        {project.required_skills?.slice(0, 3).map(skill => (
          <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 font-medium">
            {skill}
          </span>
        ))}
        {project.required_skills?.length > 3 && (
          <span className="text-xs px-2 py-1 text-gray-400">+{project.required_skills.length - 3}</span>
        )}
      </div>

      <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
        {(project.budget_min || project.budget_max) && (
          <span className="flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
            ${project.budget_min?.toLocaleString()} – ${project.budget_max?.toLocaleString()}
          </span>
        )}
        {project.deadline && (
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {format(new Date(project.deadline), 'MMM d, yyyy')}
          </span>
        )}
      </div>

      {actionLabel && onAction && (
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={() => onAction(project)}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30"
            size="sm"
          >
            {actionLabel}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}