import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Menu, X, Sparkles, LayoutDashboard, FolderOpen, FileText, CreditCard, Settings, User, Briefcase, TrendingUp, LogOut, Sun, Moon } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useTheme } from '@/components/ThemeContext';

const clientLinks = [
  { label: 'Dashboard', path: '/ClientDashboard', icon: LayoutDashboard },
  { label: 'My Projects', path: '/ClientProjects', icon: FolderOpen },
  { label: 'Proposals', path: '/ClientProposals', icon: FileText },
  { label: 'Payments', path: '/ClientPayments', icon: CreditCard },
  { label: 'Settings', path: '/AppSettings', icon: Settings },
];

const freelancerLinks = [
  { label: 'Dashboard', path: '/FreelancerDashboard', icon: LayoutDashboard },
  { label: 'Browse Projects', path: '/BrowseProjects', icon: Briefcase },
  { label: 'My Proposals', path: '/MyProposals', icon: FileText },
  { label: 'Earnings', path: '/Earnings', icon: TrendingUp },
  { label: 'Profile', path: '/FreelancerProfile', icon: User },
];

export default function MobileNav({ role }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = role === 'client' ? clientLinks : freelancerLinks;
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="lg:hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-950 text-white border-b border-gray-800">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-sm">SkillLink X</span>
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="p-1.5 text-gray-400 hover:text-white transition-colors">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setOpen(!open)} className="p-1.5 text-gray-400 hover:text-white transition-colors">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="bg-gray-950 text-white px-3 pb-4 space-y-0.5 border-b border-gray-800">
          {links.map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors",
                location.pathname === path ? "text-emerald-400 bg-emerald-500/10" : "text-gray-500 hover:text-gray-200 hover:bg-gray-800"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
          <button
            onClick={() => base44.auth.logout('/')}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:text-red-400 w-full transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </nav>
      )}
    </div>
  );
}