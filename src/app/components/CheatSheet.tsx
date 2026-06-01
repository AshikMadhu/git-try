import { useState } from "react";
import { motion } from "motion/react";
import { Search, Copy, Check } from "lucide-react";

interface Command {
  command: string;
  purpose: string;
  example: string;
  category: string;
}

export function CheatSheet() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const commands: Command[] = [
    {
      command: "git init",
      purpose: "Initialize a new Git repository",
      example: "git init",
      category: "Setup",
    },
    {
      command: "git clone [url]",
      purpose: "Clone a repository from a URL",
      example: "git clone https://github.com/user/repo.git",
      category: "Setup",
    },
    {
      command: "git add .",
      purpose: "Stage all changes for commit",
      example: "git add .",
      category: "Staging",
    },
    {
      command: "git add [file]",
      purpose: "Stage specific file",
      example: "git add index.html",
      category: "Staging",
    },
    {
      command: "git commit -m",
      purpose: "Commit staged changes with a message",
      example: 'git commit -m "Add new feature"',
      category: "Committing",
    },
    {
      command: "git status",
      purpose: "Check repository status",
      example: "git status",
      category: "Info",
    },
    {
      command: "git log",
      purpose: "View commit history",
      example: "git log --oneline",
      category: "Info",
    },
    {
      command: "git remote add origin [url]",
      purpose: "Add remote repository",
      example: "git remote add origin https://github.com/user/repo.git",
      category: "Remote",
    },
    {
      command: "git push -u origin main",
      purpose: "Push commits to remote repository",
      example: "git push -u origin main",
      category: "Remote",
    },
    {
      command: "git pull",
      purpose: "Fetch and merge changes from remote",
      example: "git pull origin main",
      category: "Remote",
    },
    {
      command: "git branch",
      purpose: "List, create, or delete branches",
      example: "git branch feature-login",
      category: "Branching",
    },
    {
      command: "git checkout",
      purpose: "Switch branches or restore files",
      example: "git checkout feature-login",
      category: "Branching",
    },
    {
      command: "git merge",
      purpose: "Merge branches",
      example: "git merge feature-login",
      category: "Branching",
    },
  ];

  const categories = ["All", "Setup", "Staging", "Committing", "Info", "Remote", "Branching"];

  const filteredCommands = commands.filter((cmd) => {
    const matchesSearch =
      cmd.command.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cmd.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || cmd.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (command: string) => {
    navigator.clipboard.writeText(command);
    setCopiedCommand(command);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-4"
          >
            Git Command{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Cheat Sheet
            </span>
          </motion.h1>
          <p className="text-muted-foreground text-lg">
            Quick reference for essential Git commands
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search commands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border bg-card/50 backdrop-blur-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-primary text-white"
                      : "bg-card/50 text-muted-foreground hover:bg-muted border border-border"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Commands - Desktop Table / Mobile Cards */}
          <div className="rounded-2xl border border-border bg-card/30 backdrop-blur-xl overflow-hidden">
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border sticky top-0">
                  <tr>
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold">
                      Command
                    </th>
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold">
                      Purpose
                    </th>
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold">
                      Example
                    </th>
                    <th className="text-right px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCommands.map((cmd, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-4 lg:px-6 py-3 lg:py-4">
                        <code className="text-primary font-mono text-xs lg:text-sm">
                          {cmd.command}
                        </code>
                      </td>
                      <td className="px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm text-muted-foreground">
                        {cmd.purpose}
                      </td>
                      <td className="px-4 lg:px-6 py-3 lg:py-4">
                        <code className="text-xs font-mono text-foreground/70 bg-muted/50 px-2 lg:px-3 py-1 rounded-lg break-all">
                          {cmd.example}
                        </code>
                      </td>
                      <td className="px-4 lg:px-6 py-3 lg:py-4 text-right">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleCopy(cmd.example)}
                          className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                        >
                          {copiedCommand === cmd.example ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden divide-y divide-border">
              {filteredCommands.map((cmd, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <code className="text-primary font-mono text-sm block mb-1 break-all">
                        {cmd.command}
                      </code>
                      <p className="text-sm text-muted-foreground">
                        {cmd.purpose}
                      </p>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleCopy(cmd.example)}
                      className="flex-shrink-0 p-2 rounded-lg bg-primary/10 text-primary"
                    >
                      {copiedCommand === cmd.example ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </motion.button>
                  </div>
                  <code className="block text-xs font-mono text-foreground/70 bg-muted/50 px-3 py-2 rounded-lg break-all">
                    {cmd.example}
                  </code>
                </motion.div>
              ))}
            </div>

            {filteredCommands.length === 0 && (
              <div className="text-center py-12 text-muted-foreground text-sm">
                No commands found matching your search.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
