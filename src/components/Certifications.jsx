import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section section-bordered"
      tabIndex={-1}
    >
      <div className="container">
        <h2 className="section-heading">Certifications</h2>
        <ul className="cert-list">
          {portfolioData.certifications.map((cert) => (
            <li key={`${cert.title}-${cert.issuer}`} className="cert-item">
              <div className="cert-icon" aria-hidden="true">
                <Award size={18} strokeWidth={1.75} />
              </div>
              <div className="cert-info">
                <span className="cert-title">{cert.title}</span>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
