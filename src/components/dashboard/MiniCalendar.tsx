import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const eventDays = [3, 7, 12, 15, 22, 28];

const MiniCalendar = () => {
  const [showForm, setShowForm] = useState(false);
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const daysInMonth = 30;
  const startDay = 3; // April 2026 starts on Wednesday
  const today = 4;

  const blanks = Array.from({ length: startDay }, (_, i) => i);
  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <motion.div
      className="glass-card rounded-2xl p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-card-foreground">April 2026</h3>
        <div className="flex items-center gap-1">
          <button className="btn-press rounded-lg p-1.5 hover:bg-muted">
            <ChevronLeft className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          <button className="btn-press rounded-lg p-1.5 hover:bg-muted">
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-press ml-1 rounded-lg bg-primary/10 p-1.5 text-primary hover:bg-primary/20"
          >
            {showForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="space-y-2 rounded-xl bg-muted/50 p-3">
              <Input placeholder="Event title" className="h-8 text-xs bg-card border-border/50" />
              <Textarea placeholder="Description" className="min-h-[50px] text-xs bg-card border-border/50 resize-none" />
              <Button size="sm" className="h-7 w-full text-xs btn-press">Add Event</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-7 gap-0.5">
        {days.map((d) => (
          <div key={d} className="py-1 text-center text-[10px] font-medium text-muted-foreground">
            {d}
          </div>
        ))}
        {blanks.map((b) => (
          <div key={`b-${b}`} />
        ))}
        {dates.map((d) => (
          <button
            key={d}
            className={`btn-press relative flex h-8 w-full items-center justify-center rounded-lg text-xs font-medium transition-colors
              ${d === today
                ? "bg-primary text-primary-foreground"
                : "text-card-foreground hover:bg-muted"
              }`}
          >
            {d}
            {eventDays.includes(d) && (
              <span className="absolute bottom-1 h-1 w-1 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default MiniCalendar;
