import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

interface MetricCardProps {
  title: string;
  value: number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; positive: boolean };
  variant?: "default" | "danger" | "success" | "warning" | "accent";
  index?: number;
}

const variantStyles = {
  default: "metric-card",
  danger: "metric-card pulse-glow border-destructive/30",
  success: "metric-card border-success/30",
  warning: "metric-card border-warning/30",
  accent: "metric-card border-accent/30",
};

const iconBgStyles = {
  default: "bg-primary/10 text-primary",
  danger: "bg-destructive/10 text-destructive",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  accent: "bg-accent/10 text-accent",
};

const MetricCard = ({ title, value, subtitle, icon: Icon, trend, variant = "default", index = 0 }: MetricCardProps) => {
  return (
    <motion.div
      className={variantStyles[variant]}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</p>
          <AnimatedCounter
            target={value}
            className="text-3xl font-bold text-card-foreground"
          />
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <div className={`flex items-center gap-1 text-xs font-medium ${trend.positive ? "text-success" : "text-destructive"}`}>
              <span>{trend.positive ? "↑" : "↓"} {trend.value}%</span>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
        <div className={`rounded-xl p-2.5 ${iconBgStyles[variant]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
};

export default MetricCard;
