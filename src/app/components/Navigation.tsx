import { motion } from "motion/react";
import { GitBranch, Home, BookOpen, Terminal, FileText, Award } from "lucide-react";
import { Link, useLocation } from "react-router";
import { MobileNav } from "./MobileNav";

export function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: <Home className="w-4 h-4" /> },
    { path: "/learn", label: "Learn", icon: <BookOpen className="w-4 h-4" /> },
    { path: "/workflow", label: "Workflow", icon: <GitBranch className="w-4 h-4" /> },
    { path: "/terminal", label: "Terminal", icon: <Terminal className="w-4 h-4" /> },
    { path: "/cheatsheet", label: "Cheat Sheet", icon: <FileText className="w-4 h-4" /> },
    { path: "/achievements", label: "Achievements", icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0"
            >
              <GitBranch className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </motion.div>
            <div className="hidden xs:block">
              <div className="font-bold text-base sm:text-lg leading-tight">Git Mastery</div>
              <div className="text-xs text-muted-foreground leading-tight">
                Interactive Learning
              </div>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
                      relative px-3 lg:px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors
                      ${
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }
                    `}
                  >
                    {item.icon}
                    <span className="hidden lg:inline">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="active-nav"
                        className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-xl -z-10"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Mobile Nav */}
          <MobileNav navItems={navItems} />
        </div>
      </div>
    </nav>
  );
}
