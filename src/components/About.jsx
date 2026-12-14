import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about, education, softSkills, languages } = portfolioData;

  return (
    <section id="about" className="section section-bordered" tabIndex={-1}>
      <div className="container">
        <div className="about-layout">
          <div className="about-bio">
            <h2 className="section-heading">{about.heading}</h2>
            <div className="prose">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-details">
            <div id="education" className="detail-block">
              <h2 className="section-subheading">{education.heading}</h2>
              <div className="education-card">
                <div className="education-icon" aria-hidden="true">
                  <GraduationCap size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="education-degree">{education.degree}</h3>
                  <p className="education-school">{education.institution}</p>
                  <p className="education-meta">
                    {education.location} · {education.period}
                  </p>
                </div>
              </div>
            </div>

            <div className="detail-block">
              <h3 className="group-label">Soft Skills</h3>
              <ul className="tag-list">
                {softSkills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h3 className="group-label">Languages</h3>
              <ul className="tag-list">
                {languages.map((language) => (
                  <li key={language} className="tag">
                    {language}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
