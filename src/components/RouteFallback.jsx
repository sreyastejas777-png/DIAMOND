import { motion } from 'framer-motion';

export default function RouteFallback() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, delay: 0.1 }}
      className="mx-auto max-w-[1400px] min-h-[65svh] px-5 py-12 md:px-8 animate-pulse"
    >
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-4 mb-12">
        <div className="h-4 w-32 rounded-full bg-accent/25" />
        <div className="h-10 w-72 rounded-xl bg-primary/15 dark:bg-white/15" />
        <div className="h-4 w-full max-w-md rounded-full bg-primary/10 dark:bg-white/10" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-64 rounded-3xl bg-surface border border-border shadow-soft p-6 flex flex-col justify-between"
          >
            <div className="h-32 rounded-2xl bg-primary/10 dark:bg-white/10" />
            <div className="space-y-2">
              <div className="h-5 w-2/3 rounded-lg bg-primary/15 dark:bg-white/15" />
              <div className="h-3.5 w-full rounded-full bg-primary/10 dark:bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
