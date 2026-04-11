import { motion } from "framer-motion";
import {
  Users, Clock, UserCheck, CalendarCheck, TrendingUp, BarChart3,
} from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MetricCard from "@/components/dashboard/MetricCard";
import DSICard from "@/components/dashboard/DSICard";
import Leaderboard from "@/components/dashboard/Leaderboard";
import MotivationalQuote from "@/components/dashboard/MotivationalQuote";
import MiniCalendar from "@/components/dashboard/MiniCalendar";
import BirthdayFeed from "@/components/dashboard/BirthdayFeed";

const Index = () => {
  return (
    <div className="flex items-stretch min-h-screen w-full bg-background">
      <DashboardSidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <motion.header
          className="border-b border-border/50 bg-card/50 backdrop-blur-md px-6 py-5 lg:px-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="ml-12 lg:ml-0">
            <h1 className="text-xl font-bold text-foreground">Digambar Medical</h1>
            <p className="text-xs text-muted-foreground">Welcome back, <span className="font-medium text-primary">Admin</span> — Here's what's happening today.</p>
          </div>
        </motion.header>

        <div className="p-4 lg:p-6 space-y-5">
          {/* Hero Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Total Staff"
              value={41}
              icon={Users}
              trend={{ value: 5.2, positive: true }}
              index={0}
            />
            <MetricCard
              title="Clocked Out"
              value={12}
              subtitle="Currently offline"
              icon={Clock}
              variant="danger"
              index={1}
            />
            <MetricCard
              title="Present Today"
              value={29}
              icon={UserCheck}
              variant="success"
              trend={{ value: 2.1, positive: true }}
              index={2}
            />
            <DSICard />
          </div>

          {/* Second row: small metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard title="Leaves Today" value={3} icon={CalendarCheck} variant="warning" index={4} />
            <MetricCard title="Tasks Due" value={17} icon={TrendingUp} variant="accent" index={5} />
            <MetricCard title="Pending Reviews" value={8} icon={BarChart3} index={6} />
            <MetricCard title="New Feedback" value={5} icon={TrendingUp} variant="success" index={7} />
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left: Leaderboard + Quote */}
            <div className="lg:col-span-2 space-y-4">
              <Leaderboard />
              <MotivationalQuote />
            </div>

            {/* Right: Calendar + Birthdays */}
            <div className="space-y-4">
              <MiniCalendar />
              <BirthdayFeed />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
