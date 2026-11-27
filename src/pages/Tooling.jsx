import SkillsSection from "../components/SkillsSection";
import tooling from "../data/tooling";
import "../styles/Skills.scss";

const Tooling = () => {
  return (
    <div className="skills-page">
      <h2 className="skills-page__title">Tooling</h2>
      {tooling.map((section) => (
        <SkillsSection key={section.title} {...section} />
      ))}
    </div>
  );
};

export default Tooling;
