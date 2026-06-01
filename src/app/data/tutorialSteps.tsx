import { StepContent } from "../components/StepCard";
import {
  CheckCircle,
  FolderOpen,
  GitBranch,
  FileText,
  GitCommit,
  Github,
  Link,
  GitMerge,
  Upload,
  RefreshCw,
  BookOpen,
} from "lucide-react";

export const tutorialSteps: StepContent[] = [
  {
    id: "prerequisites",
    stepNumber: 1,
    title: "Prerequisites",
    icon: <CheckCircle />,
    difficulty: "Beginner",
    estimatedTime: "2 min",
    description: (
      <div className="space-y-4">
        <p>Before we begin, make sure you have the following installed:</p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>
            <strong className="text-foreground">Git</strong> - Version control
            system
          </li>
          <li>
            <strong className="text-foreground">VS Code</strong> - Code editor
          </li>
          <li>
            <strong className="text-foreground">GitHub Account</strong> - For
            hosting your code
          </li>
        </ul>
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 mt-4">
          <p className="text-sm">
            <strong className="text-primary">Verify Git Installation:</strong>{" "}
            Open your terminal and run the command below to check if Git is
            installed.
          </p>
        </div>
      </div>
    ),
    command: "git --version",
    commandOutput: "git version 2.39.0",
    tips: [
      "If Git is not installed, download it from git-scm.com",
      "VS Code has built-in terminal support - press Ctrl+` to open it",
    ],
  },
  {
    id: "open-project",
    stepNumber: 2,
    title: "Open Your Project in VS Code",
    icon: <FolderOpen />,
    difficulty: "Beginner",
    estimatedTime: "1 min",
    description: (
      <div className="space-y-4">
        <p>
          Open VS Code and navigate to your project folder. You can do this by:
        </p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Using File → Open Folder from the menu</li>
          <li>Dragging your project folder into VS Code</li>
          <li>Using the terminal: <code className="text-primary">code .</code></li>
        </ul>
      </div>
    ),
    illustration: (
      <div className="flex items-center justify-center py-8">
        <div className="text-center space-y-4">
          <FolderOpen className="w-24 h-24 mx-auto text-primary" />
          <p className="text-lg font-semibold">Your Project Folder</p>
          <div className="flex items-center gap-4 justify-center">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <p className="text-sm text-muted-foreground">Ready for Git</p>
          </div>
        </div>
      </div>
    ),
    tips: [
      "Make sure you're in the root directory of your project",
      "The integrated terminal in VS Code will open at your project root",
    ],
  },
  {
    id: "initialize-git",
    stepNumber: 3,
    title: "Initialize Git Repository",
    icon: <GitBranch />,
    difficulty: "Beginner",
    estimatedTime: "1 min",
    description: (
      <div className="space-y-4">
        <p>
          Initialize Git in your project folder. This creates a hidden{" "}
          <code className="text-primary">.git</code> folder that tracks all
          your changes.
        </p>
        <p className="text-muted-foreground">
          This is the first step in version control. Once initialized, Git will
          start monitoring your project files.
        </p>
      </div>
    ),
    command: "git init",
    commandOutput: "Initialized empty Git repository in /your/project/.git/",
    illustration: (
      <div className="flex items-center justify-center py-8">
        <div className="flex items-center gap-8">
          <div className="text-center">
            <FolderOpen className="w-16 h-16 text-muted-foreground mb-2" />
            <p className="text-sm">Regular Folder</p>
          </div>
          <GitBranch className="w-12 h-12 text-accent" />
          <div className="text-center">
            <GitBranch className="w-16 h-16 text-success mb-2" />
            <p className="text-sm">Git Repository</p>
          </div>
        </div>
      </div>
    ),
    tips: [
      "You only need to run git init once per project",
      "The .git folder is hidden - use 'ls -a' to see it",
    ],
  },
  {
    id: "add-files",
    stepNumber: 4,
    title: "Stage Your Files",
    icon: <FileText />,
    difficulty: "Beginner",
    estimatedTime: "1 min",
    description: (
      <div className="space-y-4">
        <p>
          Add all your project files to the staging area. The staging area is
          like a preparation zone before committing changes.
        </p>
        <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
          <p className="text-sm">
            <strong className="text-accent">What does this do?</strong> The dot
            (.) means "all files". Git will track all files in your current
            directory.
          </p>
        </div>
      </div>
    ),
    command: "git add .",
    tips: [
      "You can add specific files with: git add filename.txt",
      "Use 'git status' to see what files are staged",
      "Files in .gitignore won't be added",
    ],
  },
  {
    id: "commit-changes",
    stepNumber: 5,
    title: "Commit Your Changes",
    icon: <GitCommit />,
    difficulty: "Beginner",
    estimatedTime: "2 min",
    description: (
      <div className="space-y-4">
        <p>
          Create your first commit with a descriptive message. A commit is like
          a snapshot of your project at this moment.
        </p>
        <p className="text-muted-foreground">
          The <code className="text-primary">-m</code> flag lets you add a
          commit message inline. Make it descriptive and meaningful!
        </p>
      </div>
    ),
    command: 'git commit -m "Initial commit"',
    commandOutput: `[main (root-commit) abc1234] Initial commit
 5 files changed, 120 insertions(+)
 create mode 100644 index.html
 create mode 100644 style.css`,
    tips: [
      'Use present tense in commit messages: "Add feature" not "Added feature"',
      "Keep commit messages under 50 characters for the first line",
      "Be specific about what changed",
    ],
  },
  {
    id: "create-github-repo",
    stepNumber: 6,
    title: "Create GitHub Repository",
    icon: <Github />,
    difficulty: "Beginner",
    estimatedTime: "3 min",
    description: (
      <div className="space-y-4">
        <p>Now let's create a new repository on GitHub to host your code.</p>
        <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
          <li>Go to github.com and log in</li>
          <li>Click the "+" icon in the top right</li>
          <li>Select "New repository"</li>
          <li>Give it a name (same as your project folder)</li>
          <li>
            <strong className="text-foreground">
              Do NOT initialize with README
            </strong>
          </li>
          <li>Click "Create repository"</li>
        </ol>
      </div>
    ),
    illustration: (
      <div className="flex items-center justify-center py-8">
        <div className="text-center space-y-6">
          <Github className="w-24 h-24 mx-auto text-foreground" />
          <div className="space-y-2">
            <p className="text-lg font-semibold">Create New Repository</p>
            <div className="flex items-center gap-3 justify-center">
              <div className="px-4 py-2 rounded-lg bg-muted/50 text-sm">
                Repository Name
              </div>
              <div className="px-4 py-2 rounded-lg bg-success/20 text-success text-sm font-semibold">
                Create
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    tips: [
      "Repository name should match your project folder name",
      "You can make it public or private",
      "Don't add README, .gitignore, or license yet",
    ],
  },
  {
    id: "connect-remote",
    stepNumber: 7,
    title: "Connect Remote Repository",
    icon: <Link />,
    difficulty: "Intermediate",
    estimatedTime: "2 min",
    description: (
      <div className="space-y-4">
        <p>
          Link your local repository to the GitHub repository you just created.
        </p>
        <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
          <p className="text-sm">
            <strong className="text-warning">Important:</strong> Replace the
            URL with your actual repository URL from GitHub. You'll find this
            on your repository page.
          </p>
        </div>
      </div>
    ),
    command: "git remote add origin https://github.com/username/repo.git",
    tips: [
      "Copy the exact URL from your GitHub repository page",
      "The word 'origin' is the default name for your remote",
      "Use 'git remote -v' to verify the connection",
    ],
  },
  {
    id: "set-main-branch",
    stepNumber: 8,
    title: "Set Main Branch",
    icon: <GitMerge />,
    difficulty: "Intermediate",
    estimatedTime: "1 min",
    description: (
      <div className="space-y-4">
        <p>
          Rename your default branch to "main" to match GitHub's convention.
        </p>
        <p className="text-muted-foreground">
          GitHub now uses "main" as the default branch name instead of
          "master". This command ensures your local repository matches.
        </p>
      </div>
    ),
    command: "git branch -M main",
    commandOutput: "Branch 'main' set up to track remote branch 'main' from 'origin'.",
    tips: [
      "The -M flag renames the branch even if it already exists",
      "This is a one-time setup step",
    ],
  },
  {
    id: "push-code",
    stepNumber: 9,
    title: "Push Code to GitHub",
    icon: <Upload />,
    difficulty: "Intermediate",
    estimatedTime: "2 min",
    description: (
      <div className="space-y-4">
        <p>
          Finally, push your code to GitHub! This uploads all your commits to
          the remote repository.
        </p>
        <div className="p-4 rounded-xl bg-success/5 border border-success/20">
          <p className="text-sm">
            <strong className="text-success">What happens:</strong> The{" "}
            <code>-u</code> flag sets up tracking, so future pushes only need{" "}
            <code>git push</code>
          </p>
        </div>
      </div>
    ),
    command: "git push -u origin main",
    commandOutput: `Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 8 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (5/5), 450 bytes | 450.00 KiB/s, done.
Total 5 (delta 0), reused 0 (delta 0)
To https://github.com/username/repo.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.`,
    illustration: (
      <div className="flex items-center justify-center py-8">
        <div className="flex items-center gap-8">
          <div className="text-center">
            <GitBranch className="w-16 h-16 text-primary mb-2" />
            <p className="text-sm">Local Repository</p>
          </div>
          <Upload className="w-12 h-12 text-success animate-pulse" />
          <div className="text-center">
            <Github className="w-16 h-16 text-foreground mb-2" />
            <p className="text-sm">GitHub Repository</p>
          </div>
        </div>
      </div>
    ),
    tips: [
      "You may need to authenticate with GitHub",
      "After this, use just 'git push' for future updates",
      "Visit your GitHub repository to see your code live!",
    ],
  },
  {
    id: "future-updates",
    stepNumber: 10,
    title: "Making Future Updates",
    icon: <RefreshCw />,
    difficulty: "Intermediate",
    estimatedTime: "5 min",
    description: (
      <div className="space-y-4">
        <p>
          Now that your repository is set up, here's the workflow for future
          updates:
        </p>
        <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
          <li>
            <strong className="text-foreground">Make changes</strong> to your
            files
          </li>
          <li>
            <strong className="text-foreground">Stage changes:</strong>{" "}
            <code className="text-primary">git add .</code>
          </li>
          <li>
            <strong className="text-foreground">Commit:</strong>{" "}
            <code className="text-primary">git commit -m "description"</code>
          </li>
          <li>
            <strong className="text-foreground">Push:</strong>{" "}
            <code className="text-primary">git push</code>
          </li>
        </ol>
      </div>
    ),
    illustration: (
      <div className="py-8">
        <div className="flex flex-col items-center gap-4">
          <div className="w-full max-w-md space-y-3">
            {[
              { icon: <FileText />, text: "1. Edit Files", color: "text-blue-400" },
              { icon: <FileText />, text: "2. git add .", color: "text-cyan-400" },
              { icon: <GitCommit />, text: '3. git commit -m "..."', color: "text-purple-400" },
              { icon: <Upload />, text: "4. git push", color: "text-green-400" },
            ].map((step, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-3 rounded-xl bg-muted/30 border border-border"
              >
                <div className={`${step.color}`}>{step.icon}</div>
                <span className="text-sm font-mono">{step.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    tips: [
      "Pull before pushing if working with others: git pull",
      "Commit often with meaningful messages",
      "You can use 'git status' anytime to check your repository state",
    ],
  },
  {
    id: "cheat-sheet",
    stepNumber: 11,
    title: "Quick Reference",
    icon: <BookOpen />,
    difficulty: "Beginner",
    estimatedTime: "2 min",
    description: (
      <div className="space-y-4">
        <p>
          Congratulations! You've learned the complete Git workflow. Here are
          the essential commands you'll use regularly:
        </p>
        <div className="grid gap-3 mt-4">
          {[
            { cmd: "git status", desc: "Check repository status" },
            { cmd: "git add .", desc: "Stage all changes" },
            { cmd: 'git commit -m "msg"', desc: "Commit with message" },
            { cmd: "git push", desc: "Push to GitHub" },
            { cmd: "git pull", desc: "Pull latest changes" },
            { cmd: "git log", desc: "View commit history" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border"
            >
              <code className="text-sm text-primary font-mono">{item.cmd}</code>
              <span className="text-sm text-muted-foreground">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    tips: [
      "Bookmark this page for quick reference",
      "Practice these commands regularly",
      "Check out the Interactive Terminal to practice safely",
    ],
  },
];
