import React, { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Bell, Shield, User, Sun, Moon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { useTheme } from '@/components/ThemeContext';

export default function AppSettings() {
  const { data: user } = useQuery({ queryKey: ['me'], queryFn: () => base44.auth.me() });
  const [form, setForm] = useState({ company_name: '', notifications_email: true, notifications_proposals: true });
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (user) setForm({ company_name: user.company_name || '', notifications_email: user.notifications_email !== false, notifications_proposals: user.notifications_proposals !== false });
  }, [user]);

  const mutation = useMutation({ mutationFn: (data) => base44.auth.updateMe(data), onSuccess: () => toast.success('Settings saved!') });

  const inputCls = "mt-1.5 rounded-xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <User className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{user?.full_name}</p>
            <p className="text-xs text-gray-400">{user?.email}</p>
          </div>
        </div>

        <div>
          <Label className="text-gray-600 dark:text-gray-300">Company / Organization Name</Label>
          <Input value={form.company_name} onChange={e => setForm({ ...form, company_name: e.target.value })} placeholder="Your company name" className={inputCls} />
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" /> Notifications
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700 dark:text-gray-300">Email Notifications</p>
              <p className="text-xs text-gray-400">Receive email updates about your projects</p>
            </div>
            <Switch checked={form.notifications_email} onCheckedChange={v => setForm({ ...form, notifications_email: v })} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700 dark:text-gray-300">Proposal Alerts</p>
              <p className="text-xs text-gray-400">Get notified when freelancers submit proposals</p>
            </div>
            <Switch checked={form.notifications_proposals} onCheckedChange={v => setForm({ ...form, notifications_proposals: v })} />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-400" />} Appearance
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700 dark:text-gray-300">Dark Mode</p>
              <p className="text-xs text-gray-400">Toggle dark/light theme</p>
            </div>
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h3 className="font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-emerald-400" /> Security
          </h3>
          <p className="text-sm text-gray-400">Smart contract payments are secured via Polygon network with automatic escrow.</p>
        </div>

        <Button onClick={() => mutation.mutate(form)} disabled={mutation.isPending}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-5 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300">
          <Save className="w-4 h-4 mr-2" />
          {mutation.isPending ? 'Saving...' : 'Save Settings'}
        </Button>
      </div>
    </div>
  );
}