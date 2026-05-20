import SectionTitle from "../components/SectionTitle";

function AboutSection({ aboutData }) {
  return (
    <section id="about" className="section">
      <SectionTitle
        eyebrow="About Me"
        title="Crafting reliable products with a strong user focus"
        description="A quick look at my background, education, hands-on experience, and the direction I want my career to grow."
      />
      <div className="about-grid">
        <article className="glass-card about-card about-main">
          <h3>Detailed Bio</h3>
          <p>{aboutData.bio}</p>
        </article>

        <article className="glass-card about-card">
          <h3>Education</h3>
          <ul>
            {aboutData.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="glass-card about-card">
          <h3>Experience</h3>
          <ul>
            {aboutData.experience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="glass-card about-card">
          <h3>Career Objective</h3>
          <p>{aboutData.objective}</p>
        </article>
      </div>
    </section>
  );
}

export default AboutSection;

