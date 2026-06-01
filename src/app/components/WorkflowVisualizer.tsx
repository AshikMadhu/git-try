import { motion } from "motion/react";
import { FolderOpen, GitBranch, FileText, GitCommit, Github, Upload, CheckCircle } from "lucide-react";

interface WorkflowNode {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  command?: string;
}

interface WorkflowVisualizerProps {
  onNodeClick: (nodeId: string) => void;
}

export function WorkflowVisualizer({ onNodeClick }: WorkflowVisualizerProps) {
  const nodes: WorkflowNode[] = [
    {
      id: "open",
      title: "Open Project",
      icon: <FolderOpen className="w-6 h-6" />,
      description: "Start with your project folder",
    },
    {
      id: "init",
      title: "Initialize Git",
      icon: <GitBranch className="w-6 h-6" />,
      description: "Set up version control",
      command: "git init",
    },
    {
      id: "add",
      title: "Stage Files",
      icon: <FileText className="w-6 h-6" />,
      description: "Add files to staging",
      command: "git add .",
    },
    {
      id: "commit",
      title: "Commit Changes",
      icon: <GitCommit className="w-6 h-6" />,
      description: "Save your changes",
      command: 'git commit -m "message"',
    },
    {
      id: "create-repo",
      title: "Create Repository",
      icon: <Github className="w-6 h-6" />,
      description: "Make a new GitHub repo",
    },
    {
      id: "remote",
      title: "Connect Remote",
      icon: <Upload className="w-6 h-6" />,
      description: "Link to GitHub",
      command: "git remote add origin",
    },
    {
      id: "branch",
      title: "Set Main Branch",
      icon: <GitBranch className="w-6 h-6" />,
      description: "Configure default branch",
      command: "git branch -M main",
    },
    {
      id: "push",
      title: "Push Code",
      icon: <Upload className="w-6 h-6" />,
      description: "Upload to GitHub",
      command: "git push -u origin main",
    },
    {
      id: "complete",
      title: "Repository Live",
      icon: <CheckCircle className="w-6 h-6" />,
      description: "Your code is on GitHub!",
    },
  ];

  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-4"
          >
            Git Workflow{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Visualizer
            </span>
          </motion.h1>
          <p className="text-muted-foreground text-lg">
            Follow the complete journey from local code to GitHub repository
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary opacity-30" />

            {/* Nodes */}
            <div className="space-y-8">
              {nodes.map((node, index) => (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Node Circle */}
                  <div className="absolute left-0 top-6 z-10">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center cursor-pointer"
                      onClick={() => onNodeClick(node.id)}
                      style={{
                        boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)",
                      }}
                    >
                      {node.icon}
                    </motion.div>
                  </div>

                  {/* Node Content */}
                  <motion.div
                    whileHover={{ x: 4, boxShadow: "0 0 30px rgba(59, 130, 246, 0.2)" }}
                    onClick={() => onNodeClick(node.id)}
                    className="ml-16 sm:ml-24 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-gradient-to-br from-card to-card/50 backdrop-blur-xl cursor-pointer transition-all"
                  >
                    <h3 className="text-lg sm:text-xl font-bold mb-1">{node.title}</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm mb-2 sm:mb-3">
                      {node.description}
                    </p>
                    {node.command && (
                      <code className="inline-block px-4 py-2 rounded-lg bg-[#1a1f2e] text-primary text-sm font-mono border border-primary/20">
                        {node.command}
                      </code>
                    )}
                  </motion.div>

                  {/* Animated Connector */}
                  {index < nodes.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                      className="absolute left-7 top-20 w-1 h-8 bg-gradient-to-b from-accent to-transparent"
                      style={{ transformOrigin: "top" }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
