import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Sparkles, Loader2, Brain, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import MatchScoreCard from '@/components/shared/MatchScoreCard';
import { toast } from 'sonner';

export default function AIRecommendations() {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);

  const { data: projects = [] } = useQuery({
    queryKey: ['client-projects-ai'],
    queryFn: async () => {
      const u = await base44.auth.me();
      return base44.entities.Project.filter({ client_email: u.email, status: 'open' }, '-created_date', 10);
    },
  });

  const getRecommendations = async () => {
    if (!projects.length) return;
    setLoading(true);
    const projectSummary = projects.map(p => `"${p.title}" needs: ${p.required_skills?.join(', ')} (budget: $${p.budget_min}-$${p.budget_max})`).join('; ');
    const res = await base44.integrations.Core.InvokeLLM({
      prompt: `As an AI matching engine, analyze these projects and suggest ideal freelancer profiles ranked by compatibility. Projects: ${projectSummary}. For each project, suggest 3 freelancers with realistic names, skills, experience, hourly rate, match_score (60-99), skill_match, experience_match, success_rate, budget_fit (all 0-100), badges (array of: verified, top_rated, ai_trusted), and reason why they're a great fit.`,
      response_json_schema: {
        type: 'object',
        properties: {
          recommendations: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                project_title: { type: 'string' },
                freelancers: {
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
                      skill_match: { type: 'number' },
                      experience_match: { type: 'number' },
                      success_rate: { type: 'number' },
                      budget_fit: { type: 'number' },
                      badges: { type: 'array', items: { type: 'string' } },
                      reason: { type: 'string' },
                    }
                  }
                },
              },
            },
          },
        },
      },
    });
    setRecommendations(res.recommendations);
    setLoading(false);
  };

  const handleHire = (freelancer) => {
    toast.success(`Hiring request sent to ${freelancer.name}!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Recommendations</h1>
          <p className="text-sm text-gray-400 mt-0.5">AI-powered freelancer matching ranked by compatibility score</p>
        </div>
        <Button onClick={getRecommendations} disabled={loading || !projects.length}
          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300">
          {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
          {loading ? 'Analyzing...' : 'Get AI Matches'}
        </Button>
      </div>

      {!recommendations && !loading && (
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-purple-400" />
          </div>
          <h3 className="font-semibold text-gray-700 dark:text-gray-300 text-lg">AI Matching Engine</h3>
          <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">Get AI-ranked freelancer matches with detailed compatibility scores for each of your open projects.</p>
          {!projects.length && <p className="text-xs text-amber-400 mt-3">Post a project first to get recommendations.</p>}
        </div>
      )}

      {loading && (
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-16 text-center">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 rounded-full bg-purple-500/10 animate-ping" />
            <div className="relative w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center">
              <Brain className="w-8 h-8 text-purple-400" />
            </div>
          </div>
          <p className="text-gray-300 font-medium">AI is ranking freelancers...</p>
          <p className="text-sm text-gray-500 mt-1">Analyzing skill match, experience & budget fit</p>
        </div>
      )}

      {recommendations && (
        <div className="space-y-8">
          {recommendations.map((rec, i) => (
            <div key={i}>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-4 h-4 text-amber-400" />
                <h3 className="font-semibold text-gray-900 dark:text-white">{rec.project_title}</h3>
                <span className="text-xs text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium">{rec.freelancers?.length} matches</span>
              </div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {rec.freelancers?.map((f, j) => (
                  <motion.div key={j} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    {j === 0 && (
                      <div className="flex items-center gap-1.5 mb-2">
                        <Trophy className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs font-bold text-amber-400">Top Recommended</span>
                      </div>
                    )}
                    <MatchScoreCard freelancer={f} onHire={handleHire} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}