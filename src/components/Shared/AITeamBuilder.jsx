import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Sparkles, Loader2, CheckCircle, Star } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const roleColors = {
  'Frontend Developer': 'from-sky-400 to-blue-500',
  'Backend Developer': 'from-emerald-400 to-teal-500',
  'UI/UX Designer': 'from-purple-400 to-pink-500',
  'QA Tester': 'from-amber-400 to-orange-500',
  'DevOps Engineer': 'from-rose-400 to-red-500',
  'Data Scientist': 'from-indigo-400 to-violet-500',
};

export default function AITeamBuilder({ projectTitle, projectDescription }) {
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(false);

  const buildTeam = async () => {
    setLoading(true);
    const res = await base44.integrations.Core.InvokeLLM({
      prompt: `For a project titled "${projectTitle}" with description: "${projectDescription}", suggest an ideal freelance team. Return 4-5 team members with their roles, names, skills, experience level, and hourly rate.`,
      response_json_schema: {
        type: 'object',
        properties: {
          team: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                role: { type: 'string' },
                skills: { type: 'array', items: { type: 'string' } },
                experience: { type: 'string' },
                hourly_rate: { type: 'string' },
                match_score: { type: 'number' },
                badges: { type: 'array', items: { type: 'string' } },
              }
            }
          },
          team_strength: { type: 'number' },
          estimated_delivery: { type: 'string' },
        }
      }
    });
    setTeam(res);
    setLoading(false);
  };

  return (
    <div className="bg-gray-800/60 border border-purple-500/20 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Users className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">AI Team Builder</h3>
            <p className="text-xs text-gray-400">Get a full team suggestion</p>
          </div>
        </div>
        {team && (
          <div className="text-center">
            <p className="text-xs text-gray-400">Team Strength</p>
            <p className="text-lg font-bold text-emerald-400">{team.team_strength}%</p>
          </div>
        )}
      </div>

      {!team && !loading && (
        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={buildTeam}
          disabled={!projectTitle}
          className="w-full py-2.5 rounded-xl border border-purple-500/30 text-purple-400 text-sm font-medium hover:bg-purple-500/10 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-40"
        >
          <Sparkles className="w-4 h-4" /> Build AI Team
        </motion.button>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-2 py-6 text-purple-400">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">AI is assembling your dream team...</span>
        </div>
      )}

      <AnimatePresence>
        {team && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2.5">
            {team.estimated_delivery && (
              <p className="text-xs text-gray-400 mb-3">Estimated delivery: <span className="text-white font-medium">{team.estimated_delivery}</span></p>
            )}
            {team.team?.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 bg-gray-900/50 rounded-xl p-3 border border-gray-700/50"
              >
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${roleColors[member.role] || 'from-gray-400 to-gray-600'} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold text-white truncate">{member.name}</p>
                    <CheckCircle className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  </div>
                  <p className="text-xs text-purple-400 font-medium">{member.role}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {member.skills?.slice(0, 3).map(s => (
                      <span key={s} className="text-[9px] px-1.5 py-0.5 rounded bg-gray-700 text-gray-300">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold text-emerald-400">{member.match_score || 90}%</p>
                  <p className="text-[10px] text-gray-500">{member.hourly_rate}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}