import { memo } from "react";

const HeroSection = memo(function HeroSection() {
  return (
    <header className="text-center mb-16 ">
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
        EduGen AI
      </h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto text-center">
        AI-Powered Educational Content Generator
      </p>
      <p className="text-base md:text-lg text-gray-500 mt-4 max-w-2xl mx-auto text-center">
        Create comprehensive lesson plans, engaging quizzes, and interactive
        worksheets in minutes
      </p>
    </header>
  );
});

export default HeroSection;

// Made with Bob
