import { useState } from "react";
import { motion } from "motion/react";
import { StepCard } from "./StepCard";
import { ProgressSidebar, Step } from "./ProgressSidebar";
import { tutorialSteps } from "../data/tutorialSteps";

export function LearningSection() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const steps: Step[] = tutorialSteps.map((step, index) => ({
    id: step.id,
    title: step.title,
    completed: completedSteps.has(step.id),
    locked: index > currentStepIndex + 1,
  }));

  const handleNext = () => {
    const currentStep = tutorialSteps[currentStepIndex];
    setCompletedSteps((prev) => new Set([...prev, currentStep.id]));

    if (currentStepIndex < tutorialSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleStepClick = (stepId: string) => {
    const index = tutorialSteps.findIndex((s) => s.id === stepId);
    if (index !== -1 && index <= currentStepIndex + 1) {
      setCurrentStepIndex(index);
    }
  };

  const progress = Math.round(
    (completedSteps.size / tutorialSteps.length) * 100
  );

  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4"
          >
            Interactive{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Learning Path
            </span>
          </motion.h1>
          <p className="text-muted-foreground text-base sm:text-lg">
            Follow these steps to master Git and GitHub
          </p>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr] gap-6 lg:gap-8 max-w-7xl mx-auto">
          {/* Sidebar */}
          <div className="hidden lg:block">
            <ProgressSidebar
              steps={steps}
              currentStepId={tutorialSteps[currentStepIndex].id}
              onStepClick={handleStepClick}
            />
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            {tutorialSteps.map((step, index) => (
              <StepCard
                key={step.id}
                step={step}
                isExpanded={index === currentStepIndex}
                onNext={handleNext}
                onPrevious={handlePrevious}
                showPrevious={index > 0}
                showNext={index < tutorialSteps.length - 1}
                progress={progress}
              />
            ))}
          </div>
        </div>

        {/* Mobile Progress - Bottom */}
        <div className="lg:hidden mt-8">
          <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                Overall Progress
              </span>
              <span className="font-semibold text-primary">{progress}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="mt-4 text-sm text-muted-foreground text-center">
              Step {currentStepIndex + 1} of {tutorialSteps.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
