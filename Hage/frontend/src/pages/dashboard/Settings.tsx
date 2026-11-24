import { motion } from 'framer-motion';

export default function Settings() {
  return (
    <div className="max-w-[1600px] mx-auto w-full pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-500 dark:text-slate-400 mb-8">Manage app preferences.</p>
      </motion.div>
    </div>
  );
}
