import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";

function SkillsSection({ skills }) {
  return (
    <section id="skills" className="section">
      <SectionTitle
        eyebrow="Skills"
        title="A balanced toolkit across frontend, backend, and data"
        description="These skill groups show the technologies I use most often when building modern, maintainable web applications."
      />
      <div className="skills-grid">
        <SkillCard title="Frontend Skills" items={skills.frontend} />
        <SkillCard title="Backend Skills" items={skills.backend} />
        <SkillCard title="Database Skills" items={skills.database} />
        <SkillCard title="Tools & Technologies" items={skills.tools} />
      </div>
    </section>
  );
}

export default SkillsSection;

