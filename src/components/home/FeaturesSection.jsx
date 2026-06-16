import { memo } from "react";
import FeatureCard from "./FeatureCard";

const FeaturesSection = memo(function FeaturesSection({ features }) {
  return (
    <section className="mt-20 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
        Why Choose EduGen AI?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
});

export default FeaturesSection;

// Made with Bob
