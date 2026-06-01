import { motion } from "motion/react";
import { GitBranch, GitCommit, Upload, RefreshCw, FileText, Eye } from "lucide-react";

interface CommandCard {
  icon: React.ReactNode;
  command: string;
  description: string;
  color: string;
}

export function QuickReferenceCards() {
  const commands: CommandCard[] = [
    {
      icon: <GitBranch className="w-6 h-6" />,
      command: "git init",
      description: "Initialize Git Repo",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      command: "git add .",
      description: "Stage All Files",
      color: "from-cyan-500 to-teal-500",
    },
    {
      icon: <GitCommit className="w-6 h-6" />,
      command: "git commit -m",
      description: "Commit Changes",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Upload className="w-6 h-6" />,
      command: "git push",
      description: "Push to GitHub",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      command: "git pull",
      description: "Pull Updates",
      color: "from-orange-500 to-yellow-500",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      command: "git status",
      description: "Check Status",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Quick Reference</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Essential Git commands at your fingertips
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4 sm:gap-6 max-w-7xl mx-auto">
          {commands.map((cmd, index) => (
            <motion.div
              key={cmd.command}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="group relative rounded-xl sm:rounded-2xl border border-border bg-gradient-to-br from-card to-card/50 backdrop-blur-xl p-4 sm:p-6 cursor-pointer overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cmd.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />

              {/* Icon */}
              <div
                className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br ${cmd.color} flex items-center justify-center text-white mb-3 sm:mb-4`}
              >
                {cmd.icon}
              </div>

              {/* Command */}
              <code className="relative block text-base sm:text-lg font-mono text-foreground mb-1 sm:mb-2 break-all">
                {cmd.command}
              </code>

              {/* Description */}
              <p className="relative text-xs sm:text-sm text-muted-foreground">
                {cmd.description}
              </p>

              {/* Hover Border Glow */}
              <div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                style={{
                  background: `linear-gradient(135deg, transparent, ${cmd.color})`,
                  filter: "blur(20px)",
                  zIndex: -1,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
