import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section section-bordered" tabIndex={-1}>
      <div className="container">
        <h2 className="section-heading">Technical Skills</h2>
        <div className="skills-grid">
          {portfolioData.technicalSkills.map((group) => (
            <div key={group.category} className="skill-group">
              <h3 className="skill-category">{group.category}</h3>
              <ul className="tag-list">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
