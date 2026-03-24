import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import TopBar from './TopBar';
import ChatbotWidget from '@/components/shared/ChatbotWidget';
import { fadeUp } from '@/components/animations';

export default function DashboardLayout({ role }) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <MobileNav role={role} />
        <TopBar />
        <motion.main
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto"
        >
          <Outlet />
        </motion.main>
      </div>
      <ChatbotWidget role={role} />
    </div>
  );
}