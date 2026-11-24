import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Crown, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function Settings() {
  const [firstName, setFirstName] = useState(() => localStorage.getItem('profile_firstName') || 'Trader');
  const [lastName, setLastName] = useState(() => localStorage.getItem('profile_lastName') || '');
  const email = localStorage.getItem('profile_email') || 'Not set';
  const role = localStorage.getItem('profile_role') || localStorage.getItem('user_role') || 'user';
  const plan = localStorage.getItem('profile_plan') || localStorage.getItem('hage_user_subscription_tier') || 'Free';
  const status = localStorage.getItem('profile_status') || localStorage.getItem('user_subscription_status') || 'Active';
  const [saved, setSaved] = useState(false);

  const fullName = `${firstName} ${lastName}`.trim() || 'Trader';
  const initials = fullName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('profile_firstName', firstName.trim() || 'Trader');
    localStorage.setItem('profile_lastName', lastName.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[1600px] mx-auto w-full pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
          <p className="text-gray-500 dark:text-slate-400">Manage your profile and account preferences.</p>
        </div>

        <Card className="max-w-2xl bg-white dark:bg-[#111722] border-gray-200/80 dark:border-[#1E293B]">
          <CardHeader className="border-b border-gray-100 dark:border-slate-800/80">
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="w-5 h-5 text-[#6355F6]" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Avatar & Summary */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#6355F6] flex items-center justify-center text-white font-bold text-xl shadow-sm shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">{fullName}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 flex items-center gap-1.5 truncate">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  {email}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#6355F6]/10 text-[#6355F6] border border-[#6355F6]/20 capitalize">
                    <Shield className="w-3 h-3" />
                    {role}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <Crown className="w-3 h-3" />
                    {plan} ({status})
                  </span>
                </div>
              </div>
            </div>

            {/* Editable Name Form */}
            <form onSubmit={handleSaveProfile} className="space-y-4 pt-4 border-t border-gray-100 dark:border-slate-800/80">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-[#1E293B] bg-white dark:bg-[#182030] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#6355F6]/30 focus:border-[#6355F6] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-[#1E293B] bg-white dark:bg-[#182030] text-gray-900 dark:text-white focus:ring-2 focus:ring-[#6355F6]/30 focus:border-[#6355F6] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-[#1E293B] bg-gray-50 dark:bg-[#182030]/60 text-gray-500 dark:text-slate-400 cursor-not-allowed"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                {saved && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    Profile saved
                  </span>
                )}
                <Button type="submit" className="bg-[#6355F6] hover:bg-[#5244E3] text-white text-xs font-semibold">
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
