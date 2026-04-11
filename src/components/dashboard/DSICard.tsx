import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import ProgressRing from "./ProgressRing";

const DSICard = () => {
  return (
    <motion.div
      className="metric-card border-destructive/20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="relative z-10 flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Unsolved DSI</p>
          <p className="text-2xl font-bold text-card-foreground">393</p>
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="h-3 w-3 text-destructive" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-destructive">High Urgency</span>
          </div>
        </div>
        <ProgressRing value={393} max={500} size={70} />
      </div>
    </motion.div>
  );
};

export default DSICard;
