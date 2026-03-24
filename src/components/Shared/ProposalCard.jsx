import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, DollarSign, Clock, Check, X } from 'lucide-react';

const statusBadge = {
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  accepted: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function ProposalCard({ proposal, onAccept, onReject, showActions = true }) {
  const rating = proposal.freelancer_rating || 4.5;

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.12)' }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 dark:hover:border-gray-600 transition-colors duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">{proposal.freelancer_name || 'Freelancer'}</h4>
          <p className="text-xs text-gray-400 mt-0.5">for {proposal.project_title}</p>
        </div>
        <Badge variant="outline" className={statusBadge[proposal.status] || statusBadge.pending}>
          {proposal.status || 'pending'}
        </Badge>
      </div>

      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-600 dark:text-gray-700'}`} />
        ))}
        <span className="text-xs text-gray-400 ml-1">{rating}</span>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-3">{proposal.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {proposal.freelancer_skills?.slice(0, 4).map(skill => (
          <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
        <span className="flex items-center gap-1">
          <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-emerald-500 font-semibold">${proposal.proposed_budget?.toLocaleString()}</span>
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {proposal.estimated_timeline}
        </span>
      </div>

      {showActions && proposal.status === 'pending' && onAccept && onReject && (
        <div className="flex gap-2">
          <motion.div className="flex-1" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              onClick={() => onAccept(proposal)}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300"
              size="sm"
            >
              <Check className="w-4 h-4 mr-1" /> Accept
            </Button>
          </motion.div>
          <motion.div className="flex-1" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              onClick={() => onReject(proposal)}
              variant="outline"
              className="w-full rounded-xl border-red-500/20 text-red-400 hover:bg-red-500/10 dark:border-red-500/20 dark:hover:bg-red-500/10"
              size="sm"
            >
              <X className="w-4 h-4 mr-1" /> Reject
            </Button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}