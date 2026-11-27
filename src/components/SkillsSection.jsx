import SkillsCard from "./SkillsCard";

const SkillsSection = ({ title, items }) => {
  return (
    <section className="skills-page__section">
      <h3 className="skills-page__subtitle">{title}</h3>
      <div className="skills-page__cards">
        {items.map((item) => (
          <SkillsCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
