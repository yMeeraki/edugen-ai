import { useCallback } from "react";
import HeroSection from "./home/HeroSection";
import GeneratorsSection from "./home/GeneratorsSection";
import FeaturesSection from "./home/FeaturesSection";
import CTASection from "./home/CTASection";

// Configuration data extracted from component
const GENERATORS = [
  {
    id: "lesson-plan",
    title: "Lesson Plans",
    description:
      "Generate comprehensive lesson plans with objectives, activities, and assessments",
    icon: "📚",
  },
  {
    id: "quiz",
    title: "Quizzes",
    description:
      "Create engaging quizzes with multiple question types and answer keys",
    icon: "❓",
  },
  {
    id: "worksheet",
    title: "Worksheets",
    description:
      "Design interactive worksheets with practice problems and exercises",
    icon: "📝",
  },
];

const FEATURES = [
  {
    icon: "⚡",
    title: "Fast Generation",
    description: "Create content in seconds, not hours",
  },
  {
    icon: "🎯",
    title: "Grade-Appropriate",
    description: "Tailored content for K-12 students",
  },
  {
    icon: "📄",
    title: "Export Ready",
    description: "Download as PDF for easy printing",
  },
];

function Home({ onNavigate }) {
  // Memoized callback for generator navigation
  const handleGeneratorClick = useCallback(
    (generatorId) => {
      onNavigate(generatorId);
    },
    [onNavigate]
  );

  // Memoized callback for CTA button
  const handleGetStarted = useCallback(() => {
    onNavigate("lesson-plan");
  }, [onNavigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--secondary-light)] via-[var(--secondary)] to-[var(--secondary-dark)]">

      <div className="container mx-auto px-4 py-16">
        <HeroSection />
        <GeneratorsSection
          generators={GENERATORS}
          onGeneratorClick={handleGeneratorClick}
        />
        <FeaturesSection features={FEATURES} />
        <CTASection onGetStarted={handleGetStarted} />
      </div>
    </div>
  );
}

export default Home;

// Made with Bob
