import { memo } from "react";

const FeatureCard = memo(function FeatureCard({ icon, title, description }) {
  return (
    <article className="text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </article>
  );
});

export default FeatureCard;

// Made with Bob
