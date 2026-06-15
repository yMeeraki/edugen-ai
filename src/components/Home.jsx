import GeneratorCard from "../generators/GeneratorCard";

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
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            EduGen AI
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            AI-Powered Educational Content Generator
          </p>
          <p className="text-base md:text-lg text-gray-500 mt-4 max-w-2xl mx-auto">
            Create comprehensive lesson plans, engaging quizzes, and interactive
            worksheets in minutes
          </p>
        </header>

        {/* Generator Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {GENERATORS.map((generator) => (
            <GeneratorCard
              key={generator.id}
              title={generator.title}
              description={generator.description}
              icon={generator.icon}
              onClick={() => onNavigate(generator.id)}
            />
          ))}
        </section>

        {/* Features Section */}
        <section className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose EduGen AI?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-20 text-center">
          <div className="bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-3xl mx-auto shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Save Time?
            </h2>
            <p className="text-lg md:text-xl mb-6 text-blue-100">
              Join thousands of teachers using AI to create better educational
              content
            </p>
            <button
              onClick={() => onNavigate("lesson-plan")}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              Get Started Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;

// Made with Bob
