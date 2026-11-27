import SkillsSection from "../components/SkillsSection";
import uses from "../data/uses";
import "../styles/Skills.scss";

const Uses = () => {
  return (
    <div className="skills-page">
      <h2 className="skills-page__title">Uses</h2>
      {uses.map((section) => (
        <SkillsSection key={section.title} {...section} />
      ))}
    </div>
  );
};

export default Uses;
