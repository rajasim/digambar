import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";

const winners = [
  { name: "Priya Sharma", score: 2480, rank: 1, avatar: "PS" },
  { name: "Rohit Verma", score: 2310, rank: 2, avatar: "RV" },
  { name: "Anjali Deshmukh", score: 2150, rank: 3, avatar: "AD" },
];

const podiumColors = [
  "from-warning to-warning/60",
  "from-muted-foreground/50 to-muted-foreground/30",
  "from-warning/60 to-warning/30",
];

const podiumIcons = [Trophy, Medal, Award];
const podiumHeights = ["h-28", "h-20", "h-16"];

const Leaderboard = () => {
  return (
    <motion.div
      className="glass-card rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-card-foreground">This Month's Winners</h3>
          <p className="text-xs text-muted-foreground">Top performers</p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          April 2026
        </span>
      </div>

      <div className="flex items-end justify-center gap-3 pt-4">
        {[1, 0, 2].map((idx) => {
          const winner = winners[idx];
          const Icon = podiumIcons[idx];
          return (
            <motion.div
              key={winner.rank}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + idx * 0.15 }}
            >
              <div className="relative mb-2">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${podiumColors[idx]} text-sm font-bold text-card`}>
                  {winner.avatar}
                </div>
                <div className="absolute -bottom-1 -right-1 rounded-full bg-card p-0.5">
                  <Icon className="h-3.5 w-3.5 text-warning" />
                </div>
              </div>
              <p className="text-xs font-medium text-card-foreground">{winner.name.split(" ")[0]}</p>
              <p className="text-[10px] text-muted-foreground">{winner.score} pts</p>
              <div className={`mt-2 w-16 rounded-t-lg bg-gradient-to-t ${podiumColors[idx]} ${podiumHeights[idx]}`} />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Leaderboard;
