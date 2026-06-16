import { memo } from "react";
import GeneratorCard from "../../generators/GeneratorCard";

const GeneratorsSection = memo(function GeneratorsSection({
  generators,
  onGeneratorClick,
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {generators.map((generator) => (
        <GeneratorCard
          key={generator.id}
          title={generator.title}
          description={generator.description}
          icon={generator.icon}
          onClick={() => onGeneratorClick(generator.id)}
        />
      ))}
    </section>
  );
});

export default GeneratorsSection;

// Made with Bob
