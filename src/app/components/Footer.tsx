import { motion } from "motion/react";
import { Github, Code, GitBranch } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 backdrop-blur-xl mt-12 sm:mt-16 lg:mt-20">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logos */}
          <div className="flex items-center gap-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 rounded-xl bg-muted/50"
            >
              <Github className="w-6 h-6 text-foreground" />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="p-3 rounded-xl bg-muted/50"
            >
              <Code className="w-6 h-6 text-primary" />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 rounded-xl bg-muted/50"
            >
              <GitBranch className="w-6 h-6 text-accent" />
            </motion.div>
          </div>

          {/* Tagline */}
          <div className="text-center md:text-right">
            <p className="text-muted-foreground text-sm">
              Built for developers who prefer learning by doing.
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Master Git & GitHub with interactive lessons
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 Git Learning Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
