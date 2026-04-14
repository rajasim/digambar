import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Building2, Users, FolderCog, Gift, TrendingUp,
  MessageSquare, Sparkles, CalendarCheck, UserPlus, Clock, ClipboardList,
  BarChart3, Shield, FileText, Heart, ChevronDown, Menu, X,
  Briefcase, Star, ListTodo, UserCheck, Zap, AlertCircle,
  FileDown, Trophy, CalendarClock 
} from "lucide-react";

const navGroups = [
  {
    label: "Master Config",
    items: [
      { icon: Building2, label: "Firm", route: "/firm" },
      { icon: Briefcase, label: "Department", route: "/department" },
      { icon: FolderCog, label: "Category", route: "/category" },
      { icon: Gift, label: "Rewards", route: "/rewards" },
      { icon: TrendingUp, label: "Performance", route: "/performance" },
      { icon: MessageSquare, label: "Feedback", route: "/feedback" },
      { icon: Sparkles, label: "Surprise", route: "/surprise" },
      { icon: CalendarCheck, label: "Follow Up", route: "/followup" },
    ],
  },
  {
    label: "Staff Core",
    items: [
      { icon: UserPlus, label: "Staff", route: "/staff" },
      { icon: Clock, label: "Shifts", route: "/shifts" },
      { icon: Star, label: "Feedback", route: "/staff-feedback" },
      { icon: CalendarCheck, label: "Leaves", route: "/leaves" },
      { icon: ListTodo, label: "Add Task", route: "/add-task" },
      { icon: UserCheck, label: "Attendance", route: "/attendance" },
      { icon: Heart, label: "Motivational", route: "/motivational" },
      { icon: AlertCircle, label: "DSI", route: "/dsi" },
    ],
  },
  {
    label: "Reports",
    items: [
      { icon: FileDown, label: "Import Report", route: "/reports/import" },
      { icon: MessageSquare, label: "Feedbacks Report", route: "/reports/feedbacks" },
      { icon: Trophy, label: "Rewards Report", route: "/reports/rewards" },
      { icon: CalendarClock, label: "Shifts Report", route: "/reports/shifts" },
      { icon: Users, label: "Staffs Report", route: "/reports/staffs" },
    ]
  },
  {
    label: "Compliance",
    items: [
      { icon: Shield, label: "HR Policy", route: "/hr-policy" },
      { icon: FileText, label: "Staff Policy", route: "/staff-policy" },
    ]
  }
];

const DashboardSidebar = () => {
  const [expanded, setExpanded] = useState<string | null>("Master Config");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const currentGroup = navGroups.find(group => 
      group.items.some(item => item.route === path)
    );
    if (currentGroup) {
      setExpanded(currentGroup.label);
    }
  }, [location.pathname]);

  const getActiveItemLabel = () => {
    const path = location.pathname;
    if (path === "/") return "Dashboard";
    for (const group of navGroups) {
      const found = group.items.find(item => item.route === path);
      if (found) return found.label;
    }
    return "";
  };
  
  const activeItem = getActiveItemLabel();

  return (
    <>
      <button onClick={() => setMobileOpen(true)} className="fixed left-4 top-4 z-50 rounded-xl bg-sidebar p-2.5 shadow-lg lg:hidden">
        <Menu className="h-5 w-5 text-sidebar-foreground" />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={() => setMobileOpen(false)} 
          />
        )}
      </AnimatePresence>

      <motion.aside className={`fixed left-0 top-0 z-50 flex min-h-screen h-full w-64 flex-col bg-sidebar lg:relative lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 lg:transition-none`}>
        <div className="flex items-center justify-between border-b border-sidebar-border px-5 py-5 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-bold">ERP Suite</span>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden">
            <X className="h-5 w-5 text-sidebar-muted" />
          </button>
        </div>

        <div className="px-3 pt-4 pb-2">
          <button onClick={() => navigate("/")} className={`sidebar-nav-item w-full ${activeItem === "Dashboard" ? "active" : ""}`}>
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {navGroups.map((group) => (
            <div key={group.label} className="mt-2">
              <button 
                onClick={() => setExpanded(expanded === group.label ? null : group.label)} 
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted hover:text-sidebar-foreground transition-colors"
              >
                {group.label}
                <ChevronDown className={`h-3 w-3 transition-transform ${expanded === group.label ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {expanded === group.label && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: "auto", opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }} 
                    className="overflow-hidden"
                  >
                    {group.items.map((item, idx) => (
                      <button 
                        key={`${item.label}-${idx}`} 
                        onClick={() => { if (item.route) navigate(item.route); setMobileOpen(false); }} 
                        className={`sidebar-nav-item w-full ${activeItem === item.label ? "active" : ""}`}
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
      </motion.aside>
    </>
  );
};

export default DashboardSidebar;