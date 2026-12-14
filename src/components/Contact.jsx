import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { profile, contact } = portfolioData;

  return (
    <section id="contact" className="section section-bordered" tabIndex={-1}>
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-intro">
            <h2 className="section-heading">{contact.heading}</h2>
            <p className="contact-message">{contact.message}</p>
            <a
              href={`mailto:${profile.email}`}
              className="btn btn-primary contact-cta"
            >
              <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>

          <ul className="contact-list">
            <li className="contact-item">
              <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <span className="contact-label">Email</span>
                <a href={`mailto:${profile.email}`} className="contact-value">
                  {profile.email}
                </a>
              </div>
            </li>

            <li className="contact-item">
              <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <span className="contact-label">Phone</span>
                <a href={`tel:${profile.phone}`} className="contact-value">
                  {profile.phone}
                </a>
              </div>
            </li>

            <li className="contact-item">
              <Linkedin size={18} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <span className="contact-label">LinkedIn</span>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  {profile.linkedinLabel}
                </a>
              </div>
            </li>

            <li className="contact-item">
              <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <span className="contact-label">Location</span>
                <span className="contact-value contact-text">
                  {profile.location}
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
