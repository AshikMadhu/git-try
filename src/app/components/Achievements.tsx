import { motion } from "motion/react";
import { Trophy, Lock, Zap, Award, Star } from "lucide-react";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  progress?: number;
  maxProgress?: number;
}

interface AchievementsProps {
  completedSteps: number;
}

export function Achievements({ completedSteps }: AchievementsProps) {
  const achievements: Achievement[] = [
    {
      id: "beginner",
      title: "Git Beginner",
      description: "Complete your first step",
      icon: <Star className="w-6 h-6" />,
      unlocked: completedSteps >= 1,
      progress: Math.min(completedSteps, 1),
      maxProgress: 1,
    },
    {
      id: "first-commit",
      title: "First Commit",
      description: "Successfully commit your changes",
      icon: <Zap className="w-6 h-6" />,
      unlocked: completedSteps >= 5,
      progress: Math.min(completedSteps, 5),
      maxProgress: 5,
    },
    {
      id: "repo-connected",
      title: "Repository Connected",
      description: "Link your local repo to GitHub",
      icon: <Award className="w-6 h-6" />,
      unlocked: completedSteps >= 7,
      progress: Math.min(completedSteps, 7),
      maxProgress: 7,
    },
    {
      id: "github-master",
      title: "GitHub Master",
      description: "Complete all learning steps",
      icon: <Trophy className="w-6 h-6" />,
      unlocked: completedSteps >= 11,
      progress: Math.min(completedSteps, 11),
      maxProgress: 11,
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Achievements</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Track your progress and unlock rewards
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`
                relative rounded-2xl border p-6 transition-all
                ${
                  achievement.unlocked
                    ? "border-primary/50 bg-gradient-to-br from-primary/10 to-accent/10"
                    : "border-border bg-card/30 opacity-60"
                }
              `}
            >
              {/* Icon */}
              <div
                className={`
                mb-4 w-16 h-16 rounded-2xl flex items-center justify-center
                ${
                  achievement.unlocked
                    ? "bg-gradient-to-br from-primary to-accent text-white"
                    : "bg-muted text-muted-foreground"
                }
              `}
              >
                {achievement.unlocked ? achievement.icon : <Lock className="w-6 h-6" />}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-1">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {achievement.description}
              </p>

              {/* Progress Bar */}
              {achievement.maxProgress && !achievement.unlocked && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>
                      {achievement.progress}/{achievement.maxProgress}
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${
                          ((achievement.progress || 0) /
                            achievement.maxProgress) *
                          100
                        }%`,
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              )}

              {/* Unlocked Badge */}
              {achievement.unlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 px-2 py-1 rounded-full bg-success text-white text-xs font-semibold"
                >
                  Unlocked
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
