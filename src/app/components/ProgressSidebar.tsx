import { motion } from "motion/react";
import { Check, Lock } from "lucide-react";

export interface Step {
  id: string;
  title: string;
  completed: boolean;
  locked: boolean;
}

interface ProgressSidebarProps {
  steps: Step[];
  currentStepId: string;
  onStepClick: (stepId: string) => void;
}

export function ProgressSidebar({ steps, currentStepId, onStepClick }: ProgressSidebarProps) {
  return (
    <div className="sticky top-20 h-fit">
      <div className="rounded-xl lg:rounded-2xl border border-border bg-card/50 backdrop-blur-xl p-4 lg:p-6">
        <h3 className="font-semibold text-base lg:text-lg mb-4 lg:mb-6">Learning Progress</h3>

        <div className="space-y-2">
          {steps.map((step, index) => {
            const isActive = step.id === currentStepId;
            const isCurrent = !step.completed && !step.locked;

            return (
              <motion.button
                key={step.id}
                onClick={() => !step.locked && onStepClick(step.id)}
                disabled={step.locked}
                whileHover={!step.locked ? { x: 4 } : {}}
                className={`
                  w-full flex items-center gap-2 lg:gap-3 p-2.5 lg:p-3 rounded-lg lg:rounded-xl text-left transition-all
                  ${isActive ? 'bg-primary/20 border border-primary/50' : 'hover:bg-muted/50'}
                  ${step.locked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className={`
                  w-7 h-7 lg:w-8 lg:h-8 rounded-lg flex items-center justify-center flex-shrink-0
                  ${step.completed ? 'bg-success text-white' : ''}
                  ${isActive ? 'bg-primary text-white' : ''}
                  ${!step.completed && !isActive ? 'bg-muted' : ''}
                `}>
                  {step.completed ? (
                    <Check className="w-4 lg:w-5 h-4 lg:h-5" />
                  ) : step.locked ? (
                    <Lock className="w-3.5 lg:w-4 h-3.5 lg:h-4" />
                  ) : (
                    <span className="text-xs lg:text-sm font-semibold">{index + 1}</span>
                  )}
                </div>

                <span className={`
                  text-xs lg:text-sm flex-1 leading-tight
                  ${isActive ? 'text-foreground font-semibold' : ''}
                  ${step.completed ? 'text-muted-foreground' : ''}
                  ${isCurrent && !isActive ? 'text-foreground' : ''}
                `}>
                  {step.title}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="w-2 h-2 rounded-full bg-primary"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Overall Progress */}
        <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t border-border">
          <div className="flex items-center justify-between text-xs lg:text-sm mb-2">
            <span className="text-muted-foreground">Overall Progress</span>
            <span className="font-semibold text-primary">
              {Math.round((steps.filter(s => s.completed).length / steps.length) * 100)}%
            </span>
          </div>
          <div className="h-1.5 lg:h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: 0 }}
              animate={{
                width: `${(steps.filter(s => s.completed).length / steps.length) * 100}%`
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
