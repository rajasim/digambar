import { motion } from "framer-motion";
import { Cake, PartyPopper } from "lucide-react";

const birthdays = [
  { name: "Neha Kulkarni", date: "Apr 5", avatar: "NK" },
  { name: "Deepak Joshi", date: "Apr 8", avatar: "DJ" },
];

const BirthdayFeed = () => {
  return (
    <motion.div
      className="glass-card rounded-2xl p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <div className="mb-4 flex items-center gap-2">
        <Cake className="h-4 w-4 text-accent" />
        <h3 className="text-sm font-semibold text-card-foreground">Upcoming Birthdays</h3>
      </div>

      {birthdays.length > 0 ? (
        <div className="space-y-3">
          {birthdays.map((b, i) => (
            <motion.div
              key={b.name}
              className="flex items-center gap-3 rounded-xl bg-muted/40 p-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                {b.avatar}
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-card-foreground">{b.name}</p>
                <p className="text-[10px] text-muted-foreground">{b.date}</p>
              </div>
              <PartyPopper className="h-4 w-4 text-warning" />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-6 text-center">
          <Cake className="mb-2 h-8 w-8 text-muted-foreground/40" />
          <p className="text-xs text-muted-foreground">Celebrate tomorrow!</p>
        </div>
      )}
    </motion.div>
  );
};

export default BirthdayFeed;
