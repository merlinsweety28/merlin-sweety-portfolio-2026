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
            <li>
              <a href={`mailto:${profile.email}`} className="contact-item contact-item-link">
                <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{profile.email}</span>
                </div>
              </a>
            </li>

            <li>
              <a href={`tel:${profile.phone}`} className="contact-item contact-item-link">
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">{profile.phone}</span>
                </div>
              </a>
            </li>

            <li>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item contact-item-link"
              >
                <Linkedin size={18} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">{profile.linkedinLabel}</span>
                </div>
              </a>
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
