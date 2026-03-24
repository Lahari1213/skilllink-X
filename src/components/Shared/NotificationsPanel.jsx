import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, CheckCheck, Trash2, FolderOpen, FileText, DollarSign, MessageCircle, Zap } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

const typeIcon = {
  project: { icon: FolderOpen, color: 'text-blue-400 bg-blue-400/10' },
  proposal: { icon: FileText, color: 'text-purple-400 bg-purple-400/10' },
  payment: { icon: DollarSign, color: 'text-emerald-400 bg-emerald-400/10' },
  message: { icon: MessageCircle, color: 'text-amber-400 bg-amber-400/10' },
  system: { icon: Zap, color: 'text-gray-400 bg-gray-400/10' },
};

export default function NotificationsPanel({ onClose }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const user = await base44.auth.me();
      const data = await base44.entities.Notification.filter({ user_email: user.email }, '-created_date', 30);
      // Seed demo notifications if empty
      if (data.length === 0) {
        const demos = [
          { title: 'New Proposal Received', message: 'A freelancer submitted a proposal for your React project.', type: 'proposal', is_read: false, user_email: user.email },
          { title: 'Payment Released', message: '$1,200 has been released from escrow to your account.', type: 'payment', is_read: false, user_email: user.email },
          { title: 'Project Completed', message: 'Your "E-commerce Dashboard" project has been marked complete.', type: 'project', is_read: true, user_email: user.email },
          { title: 'New Message', message: 'You have a new message from Alex regarding the mobile app project.', type: 'message', is_read: true, user_email: user.email },
        ];
        await base44.entities.Notification.bulkCreate(demos);
        const fresh = await base44.entities.Notification.filter({ user_email: user.email }, '-created_date', 30);
        setNotifications(fresh);
      } else {
        setNotifications(data);
      }
    } catch (e) {
      setNotifications([]);
    }
    setLoading(false);
  };

  useEffect(() => { loadNotifications(); }, []);

  const markAllRead = async () => {
    const unread = notifications.filter(n => !n.is_read);
    await Promise.all(unread.map(n => base44.entities.Notification.update(n.id, { is_read: true })));
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  const clearAll = async () => {
    await Promise.all(notifications.map(n => base44.entities.Notification.delete(n.id)));
    setNotifications([]);
  };

  const toggleRead = async (n) => {
    await base44.entities.Notification.update(n.id, { is_read: !n.is_read });
    setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, is_read: !x.is_read } : x));
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
      className="absolute right-0 top-12 w-96 max-w-[calc(100vw-1rem)] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl z-50 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-emerald-500" />
          <span className="font-semibold text-gray-900 dark:text-white text-sm">Notifications</span>
          {unreadCount > 0 && (
            <span className="text-xs bg-emerald-500 text-white rounded-full px-2 py-0.5 font-bold">{unreadCount}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <button onClick={markAllRead} title="Mark all read" className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-emerald-500 transition-colors">
              <CheckCheck className="w-4 h-4" />
            </button>
          )}
          {notifications.length > 0 && (
            <button onClick={clearAll} title="Clear all" className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-red-400 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="max-h-[420px] overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12 text-gray-400 text-sm">Loading...</div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 gap-2 text-gray-400">
            <Bell className="w-8 h-8 opacity-30" />
            <span className="text-sm">No notifications</span>
          </div>
        ) : (
          <AnimatePresence>
            {notifications.map((n, i) => {
              const { icon: Icon, color } = typeIcon[n.type] || typeIcon.system;
              return (
                <motion.button
                  key={n.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => toggleRead(n)}
                  className={`w-full text-left flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors border-b border-gray-50 dark:border-gray-800 last:border-0 ${!n.is_read ? 'bg-emerald-50/40 dark:bg-emerald-900/10' : ''}`}
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mt-0.5 ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`text-xs font-semibold truncate ${n.is_read ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>{n.title}</p>
                      {!n.is_read && <span className="flex-shrink-0 w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{n.message}</p>
                    <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">
                      {formatDistanceToNow(new Date(n.created_date), { addSuffix: true })}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}