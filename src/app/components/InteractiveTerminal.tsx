import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Play } from "lucide-react";

interface TerminalOutput {
  type: "input" | "output" | "error" | "success";
  text: string;
}

export function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalOutput[]>([
    {
      type: "output",
      text: "Welcome to the Git Terminal Simulator! Try running commands like 'git init', 'git add .', or 'git status'.",
    },
  ]);

  const commandResponses: Record<string, TerminalOutput> = {
    "git init": {
      type: "success",
      text: "Initialized empty Git repository in /project/.git/",
    },
    "git add .": {
      type: "success",
      text: "Files staged successfully. Use 'git status' to see staged files.",
    },
    "git status": {
      type: "output",
      text: `On branch main
Your branch is up to date with 'origin/main'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        modified:   src/app.js
        new file:   README.md`,
    },
    'git commit -m "first commit"': {
      type: "success",
      text: "[main abc1234] first commit\n 2 files changed, 45 insertions(+)\n create mode 100644 README.md",
    },
    "git remote add origin": {
      type: "success",
      text: "Remote 'origin' added successfully.",
    },
    "git branch -M main": {
      type: "success",
      text: "Branch 'main' set as default.",
    },
    "git push -u origin main": {
      type: "success",
      text: `Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Writing objects: 100% (3/3), 240 bytes | 240.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0)
To github.com:username/repo.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.`,
    },
    help: {
      type: "output",
      text: `Available commands:
  git init           - Initialize a new Git repository
  git add .          - Stage all files
  git status         - Show working tree status
  git commit -m ""   - Commit staged changes
  git remote add     - Add a remote repository
  git branch -M      - Rename branch
  git push -u        - Push commits to remote
  clear              - Clear terminal
  help               - Show this message`,
    },
  };

  const handleRunCommand = () => {
    if (!input.trim()) return;

    const newHistory: TerminalOutput[] = [
      ...history,
      { type: "input", text: input },
    ];

    const response =
      commandResponses[input.trim()] ||
      commandResponses[input.trim().split('"')[0].trim()];

    if (input.trim() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (response) {
      newHistory.push(response);
    } else {
      newHistory.push({
        type: "error",
        text: `Command not found: ${input}. Type 'help' for available commands.`,
      });
    }

    setHistory(newHistory);
    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleRunCommand();
    }
  };

  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-4"
          >
            Interactive{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Terminal
            </span>
          </motion.h1>
          <p className="text-muted-foreground text-lg">
            Practice Git commands in a safe, simulated environment
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-hidden border border-border bg-[#1a1f2e] shadow-2xl"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0d111b] border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Terminal className="w-4 h-4" />
              <span>Git Terminal Simulator</span>
            </div>
          </div>

          {/* Terminal Output */}
          <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm h-64 sm:h-96 overflow-y-auto overflow-x-auto custom-scrollbar">
            <AnimatePresence>
              {history.map((entry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-3"
                >
                  {entry.type === "input" ? (
                    <div className="flex items-start gap-2">
                      <span className="text-success select-none">$</span>
                      <span className="text-foreground">{entry.text}</span>
                    </div>
                  ) : (
                    <div
                      className={`whitespace-pre-wrap ${
                        entry.type === "error"
                          ? "text-destructive"
                          : entry.type === "success"
                          ? "text-success"
                          : "text-muted-foreground"
                      }`}
                    >
                      {entry.text}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Input Line */}
            <div className="flex items-center gap-2">
              <span className="text-success select-none">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a Git command..."
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground/50"
                autoFocus
              />
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="px-6 py-4 border-t border-border/50 bg-[#0d111b] flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              Type 'help' for available commands
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRunCommand}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold"
            >
              <Play className="w-4 h-4" />
              Run Command
            </motion.button>
          </div>
        </motion.div>

        {/* Quick Command Buttons */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
          {[
            "git init",
            "git add .",
            "git status",
            'git commit -m "initial"',
          ].map((cmd) => (
            <motion.button
              key={cmd}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setInput(cmd)}
              className="p-3 rounded-xl border border-border bg-card/50 hover:bg-muted transition-colors text-sm font-mono"
            >
              {cmd}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
