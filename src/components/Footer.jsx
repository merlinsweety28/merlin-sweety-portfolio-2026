import { Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { fullName, email, linkedinUrl } = portfolioData.profile;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          <p>Designed and developed by {fullName}.</p>
          <p className="footer-copyright">
            &copy; {currentYear} {fullName}. All rights reserved.
          </p>
        </div>

        <div className="footer-links">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${email}`}
            className="footer-icon-link"
            aria-label="Send email"
          >
            <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
