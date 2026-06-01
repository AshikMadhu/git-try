import { motion } from "motion/react";
import { Rocket, GitBranch, Github, Terminal } from "lucide-react";

interface HeroSectionProps {
  onStartLearning: () => void;
  onViewWorkflow: () => void;
}

export function HeroSection({ onStartLearning, onViewWorkflow }: HeroSectionProps) {
  const floatingCommands = [
    "git init",
    "git add .",
    'git commit -m "first commit"',
    "git remote add origin",
    "git push -u origin main",
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating Background Commands */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        {floatingCommands.map((cmd, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-primary/30"
            initial={{ opacity: 0, y: 100 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              y: [100, -100],
              x: Math.random() * 100 - 50,
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              delay: i * 2,
            }}
            style={{
              left: `${10 + i * 18}%`,
              fontSize: "14px",
            }}
          >
            $ {cmd}
          </motion.div>
        ))}
      </div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full border border-primary/20 bg-primary/5"
            >
              <span className="text-sm text-primary">Interactive Learning Platform</span>
            </motion.div>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Push Code to{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  GitHub
                </span>
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>
                Like a Pro
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Master the complete Git workflow from VS Code to GitHub with an
                interactive step-by-step learning experience.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={onStartLearning}
                className="relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-white font-semibold overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center gap-2">
                  <Rocket className="w-5 h-5" />
                  Start Learning
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onViewWorkflow}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-2xl border-2 border-primary/30 text-foreground font-semibold hover:bg-primary/10 transition-colors"
              >
                View Workflow
              </motion.button>
            </div>
          </motion.div>

          {/* Right Side - 3D Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-square">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 rounded-full blur-3xl" />

              {/* Main Illustration Container */}
              <div className="relative z-10 space-y-6">
                {/* VS Code Window */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="relative p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    <div className="w-3 h-3 rounded-full bg-warning" />
                    <div className="w-3 h-3 rounded-full bg-success" />
                  </div>
                  <div className="flex items-center gap-3">
                    <Terminal className="w-8 h-8 text-primary" />
                    <div className="flex-1">
                      <div className="h-3 bg-muted rounded w-3/4 mb-2" />
                      <div className="h-3 bg-muted/50 rounded w-1/2" />
                    </div>
                  </div>
                </motion.div>

                {/* Connecting Arrow */}
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center justify-center"
                >
                  <GitBranch className="w-12 h-12 text-accent" />
                </motion.div>

                {/* GitHub */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  className="relative p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border backdrop-blur-xl"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-12 h-12 text-foreground" />
                    <div className="flex-1">
                      <div className="h-4 bg-muted rounded w-2/3 mb-2" />
                      <div className="h-3 bg-success/50 rounded w-1/3" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
