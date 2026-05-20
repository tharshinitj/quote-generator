function SkillCard({ title, items }) {
  return (
    <article className="glass-card skill-card">
      <h3>{title}</h3>
      <div className="skill-list">
        {items.map((skill) => (
          <div key={skill.name} className="skill-item">
            <div className="skill-meta">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="progress-track">
              <span className="progress-fill" style={{ width: `${skill.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default SkillCard;

