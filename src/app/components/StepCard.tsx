import { motion } from "motion/react";
import { ChevronRight, ChevronLeft, Clock } from "lucide-react";
import { TerminalCommand } from "./TerminalCommand";
import { ReactNode } from "react";

export interface StepContent {
  id: string;
  stepNumber: number;
  title: string;
  icon: ReactNode;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  description: ReactNode;
  command?: string;
  commandOutput?: string;
  illustration?: ReactNode;
  tips?: string[];
}

interface StepCardProps {
  step: StepContent;
  isExpanded: boolean;
  onNext: () => void;
  onPrevious: () => void;
  showPrevious: boolean;
  showNext: boolean;
  progress: number;
}

export function StepCard({
  step,
  isExpanded,
  onNext,
  onPrevious,
  showPrevious,
  showNext,
  progress,
}: StepCardProps) {
  const difficultyColors = {
    Beginner: "bg-success/10 text-success border-success/20",
    Intermediate: "bg-warning/10 text-warning border-warning/20",
    Advanced: "bg-destructive/10 text-destructive border-destructive/20",
  };

  return (
    <motion.div
      layout
      initial={false}
      className="rounded-2xl border border-border bg-gradient-to-br from-card to-card/50 backdrop-blur-xl overflow-hidden"
    >
      {/* Step Header */}
      <div className="p-4 sm:p-6 border-b border-border">
        <div className="flex items-start gap-3 sm:gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0"
          >
            {step.icon}
          </motion.div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap mb-1 sm:mb-2">
              <span className="text-xs sm:text-sm text-muted-foreground">
                Step {step.stepNumber}
              </span>
              <span
                className={`text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border ${
                  difficultyColors[step.difficulty]
                }`}
              >
                {step.difficulty}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {step.estimatedTime}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight">{step.title}</h2>
          </div>
        </div>
      </div>

      {/* Expandable Content */}
      <motion.div
        initial={false}
        animate={{
          height: isExpanded ? "auto" : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Description */}
          <div className="prose prose-invert max-w-none">
            {step.description}
          </div>

          {/* Command */}
          {step.command && (
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                TERMINAL COMMAND
              </h3>
              <TerminalCommand
                command={step.command}
                output={step.commandOutput}
              />
            </div>
          )}

          {/* Illustration */}
          {step.illustration && (
            <div className="p-6 rounded-2xl bg-muted/30 border border-border">
              {step.illustration}
            </div>
          )}

          {/* Tips */}
          {step.tips && step.tips.length > 0 && (
            <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
              <h4 className="text-sm font-semibold text-accent mb-2">
                💡 Pro Tips
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {step.tips.map((tip, index) => (
                  <li key={index}>• {tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="p-4 sm:p-6 border-t border-border bg-muted/20">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0 mb-4">
            {showPrevious && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onPrevious}
                className="flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-border hover:bg-muted transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm sm:text-base">Previous</span>
              </motion.button>
            )}

            {showNext && (
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold sm:ml-auto"
              >
                <span className="text-sm sm:text-base">Next Step</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            )}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Course Progress</span>
              <span className="font-semibold text-primary">{progress}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-accent to-secondary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
