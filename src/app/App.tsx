import { BrowserRouter, Routes, Route, useNavigate } from "react-router";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { LearningSection } from "./components/LearningSection";
import { WorkflowVisualizer } from "./components/WorkflowVisualizer";
import { InteractiveTerminal } from "./components/InteractiveTerminal";
import { CheatSheet } from "./components/CheatSheet";
import { Achievements } from "./components/Achievements";
import { QuickReferenceCards } from "./components/QuickReferenceCards";
import { Footer } from "./components/Footer";

function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <HeroSection
        onStartLearning={() => navigate("/learn")}
        onViewWorkflow={() => navigate("/workflow")}
      />
      <QuickReferenceCards />
      <Footer />
    </>
  );
}

function WorkflowPage() {
  const navigate = useNavigate();

  const handleNodeClick = (nodeId: string) => {
    navigate("/learn");
  };

  return (
    <>
      <WorkflowVisualizer onNodeClick={handleNodeClick} />
      <Footer />
    </>
  );
}

function AchievementsPage() {
  return (
    <>
      <Achievements completedSteps={0} />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearningSection />} />
            <Route path="/workflow" element={<WorkflowPage />} />
            <Route path="/terminal" element={<InteractiveTerminal />} />
            <Route path="/cheatsheet" element={<CheatSheet />} />
            <Route path="/achievements" element={<AchievementsPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}