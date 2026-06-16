import { memo } from "react";

const CTASection = memo(function CTASection({ onGetStarted }) {
  return (
    <section className="mt-20 text-center">
      <div className="text-white rounded-2xl p-8 md:p-12 max-w-3xl mx-auto shadow-xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Save Time?
        </h2>
        <p className="text-lg md:text-xl mb-6 text-blue-100">
          Join thousands of teachers using AI to create better educational
          content
        </p>
        <button
          onClick={onGetStarted}
          className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors shadow-lg"
        >
          Get Started Now
        </button>
      </div>
    </section>
  );
});

export default CTASection;

// Made with Bob
