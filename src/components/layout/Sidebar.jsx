import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { slideLeft } from '@/components/animations';
import {
  LayoutDashboard, FolderOpen, FileText, Sparkles,
  CreditCard, Settings, User, Briefcase, TrendingUp, LogOut
} from 'lucide-react';
import { base44 } from '@/api/base44Client';

const clientLinks = [
  { label: 'Dashboard', path: '/ClientDashboard', icon: LayoutDashboard },
  { label: 'My Projects', path: '/ClientProjects', icon: FolderOpen },
  { label: 'Proposals', path: '/ClientProposals', icon: FileText },
  { label: 'AI Match', path: '/AIRecommendations', icon: Sparkles },
  { label: 'Payments', path: '/ClientPayments', icon: CreditCard },
  { label: 'Settings', path: '/AppSettings', icon: Settings },
];

const freelancerLinks = [
  { label: 'Dashboard', path: '/FreelancerDashboard', icon: LayoutDashboard },
  { label: 'Browse Projects', path: '/BrowseProjects', icon: Briefcase },
  { label: 'My Proposals', path: '/MyProposals', icon: FileText },
  { label: 'Active Projects', path: '/FreelancerActive', icon: FolderOpen },
  { label: 'Earnings', path: '/Earnings', icon: TrendingUp },
  { label: 'Profile', path: '/FreelancerProfile', icon: User },
];

export default function Sidebar({ role }) {
  const location = useLocation();
  const links = role === 'client' ? clientLinks : freelancerLinks;

  return (
    <motion.aside
      variants={slideLeft}
      initial="hidden"
      animate="visible"
      className="hidden lg:flex flex-col w-60 min-h-screen bg-gray-950 text-white border-r border-gray-800 transition-colors duration-300"
    >
      {/* Logo */}
      <div className="p-5 border-b border-gray-800">
        <Link to="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center shadow-lg shadow-emerald-500/20"
          >
            <Sparkles className="w-4 h-4 text-white" />
          </motion.div>
          <span className="text-base font-bold tracking-tight text-white">SkillLink X</span>
        </Link>
        <div className="flex items-center gap-2 mt-3">
          <span className={`w-2 h-2 rounded-full ${role === 'client' ? 'bg-blue-400' : 'bg-emerald-400'} animate-pulse`} />
          <p className="text-xs text-gray-500 capitalize">{role} Portal</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {links.map(({ label, path, icon: Icon }, i) => {
          const active = location.pathname === path;
          return (
            <motion.div
              key={path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                to={path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                  active
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-gray-500 hover:text-gray-200 hover:bg-gray-800/60"
                )}
              >
                <motion.div whileHover={{ scale: 1.2, rotate: active ? 0 : 5 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
                  <Icon className={cn("w-4 h-4 flex-shrink-0", active ? "text-emerald-400" : "text-gray-600 group-hover:text-gray-300")} />
                </motion.div>
                {label}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-800">
        <motion.button
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => base44.auth.logout('/')}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-all w-full group"
        >
          <motion.div whileHover={{ rotate: -10 }} transition={{ type: 'spring', stiffness: 400 }}>
            <LogOut className="w-4 h-4" />
          </motion.div>
          Sign Out
        </motion.button>
      </div>
    </motion.aside>
  );
}