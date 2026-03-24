import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { FolderOpen, DollarSign, FileText, CheckCircle, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatCard from '@/components/shared/StatCard';
import ProjectCard from '@/components/shared/ProjectCard';
import MicroTasks from '@/components/shared/MicroTasks';
import AnimatedSection from '@/components/shared/AnimatedSection';
import HiringAnalytics from '@/components/shared/HiringAnalytics';
import { staggerContainer, staggerItem } from '@/components/animations';

export default function ClientDashboard() {
  const { data: user } = useQuery({ queryKey: ['me'], queryFn: () => base44.auth.me() });
  const { data: projects = [] } = useQuery({
    queryKey: ['client-projects'],
    queryFn: async () => {
      const u = await base44.auth.me();
      return base44.entities.Project.filter({ client_email: u.email }, '-created_date', 50);
    },
  });
  const { data: proposals = [] } = useQuery({
    queryKey: ['client-proposals'],
    queryFn: async () => {
      const u = await base44.auth.me();
      const myProjects = await base44.entities.Project.filter({ client_email: u.email });
      const ids = myProjects.map(p => p.id);
      if (!ids.length) return [];
      const all = await base44.entities.Proposal.list('-created_date', 100);
      return all.filter(p => ids.includes(p.project_id));
    },
  });

  const active = projects.filter(p => p.status === 'in_progress').length;
  const completed = projects.filter(p => p.status === 'completed').length;
  const totalBudget = projects.reduce((s, p) => s + (p.budget_max || 0), 0);
  const pending = proposals.filter(p => p.status === 'pending').length;

  const stats = [
    { title: 'Active Projects', value: active, icon: FolderOpen, color: 'blue' },
    { title: 'Total Budget', value: `$${totalBudget.toLocaleString()}`, icon: DollarSign, color: 'emerald' },
    { title: 'Pending Proposals', value: pending, icon: FileText, color: 'amber' },
    { title: 'Completed', value: completed, icon: CheckCircle, color: 'purple' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back{user?.full_name ? `, ${user.full_name}` : ''} 👋
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">Here's your project overview</p>
        </div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link to="/PostProject">
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300">
              <Plus className="w-4 h-4 mr-2" />
              Post New Project
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Stat cards — staggered */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((s) => (
          <motion.div key={s.title} variants={staggerItem}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </motion.div>

      {/* MicroTasks + Analytics */}
      <AnimatedSection delay={0.1}>
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <MicroTasks />
          </div>
          <HiringAnalytics projects={projects} proposals={proposals} />
        </div>
      </AnimatedSection>

      {/* Recent Projects */}
      <AnimatedSection delay={0.15}>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Projects</h2>
        {projects.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-12 text-center">
            <FolderOpen className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No projects yet. Post your first project!</p>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {projects.slice(0, 6).map(p => (
              <motion.div key={p.id} variants={staggerItem}>
                <ProjectCard project={p} actionLabel="View Details" onAction={(proj) => window.location.href = `/ProjectDetails?id=${proj.id}`} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatedSection>
    </div>
  );
}