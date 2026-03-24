import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Bell, ChevronLeft } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import { fadeDown } from '@/components/animations';
import { useNavigate } from 'react-router-dom';
import NotificationsPanel from '@/components/shared/NotificationsPanel';

export default function TopBar() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <motion.header
      variants={fadeDown}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-30 h-14 flex items-center justify-between px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300"
    >
      {/* Back Button */}
      <motion.button
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Back</span>
      </motion.button>

      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 hidden sm:block absolute left-1/2 -translate-x-1/2">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </p>

      <div className="flex items-center gap-2 ml-auto relative">
        {/* Notifications */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(s => !s)}
            className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 transition-colors"
          >
            <motion.div whileHover={{ rotate: [0, -15, 15, -8, 0] }} transition={{ duration: 0.5 }}>
              <Bell className="w-4 h-4" />
            </motion.div>
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-emerald-400 rounded-full" />
          </motion.button>
          <AnimatePresence>
            {showNotifications && (
              <NotificationsPanel onClose={() => setShowNotifications(false)} />
            )}
          </AnimatePresence>
        </div>

        {/* Theme toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-all duration-300 group"
        >
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {theme === 'dark'
              ? <Sun className="w-4 h-4 group-hover:text-amber-400 transition-colors" />
              : <Moon className="w-4 h-4 group-hover:text-indigo-500 transition-colors" />
            }
          </motion.div>
        </motion.button>
      </div>
    </motion.header>
  );
}