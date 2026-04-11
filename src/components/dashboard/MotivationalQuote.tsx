import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const MotivationalQuote = () => {
  return (
    <motion.div
      className="glass-card rounded-2xl p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="absolute top-0 right-0 h-24 w-24 rounded-bl-full bg-gradient-to-bl from-primary/10 to-transparent" />
      <div className="relative z-10">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
            Daily Insight
          </span>
        </div>
        <blockquote className="text-base font-medium italic leading-relaxed text-card-foreground">
          "The only way to do great work is to love what you do. Stay hungry, stay foolish."
        </blockquote>
        <p className="mt-3 text-xs font-medium text-muted-foreground">— Steve Jobs</p>
      </div>
    </motion.div>
  );
};

export default MotivationalQuote;
