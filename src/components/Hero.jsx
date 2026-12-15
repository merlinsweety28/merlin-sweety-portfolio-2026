import { ArrowRight, Download, Mail, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function resolveAssetUrl(path) {
  if (!path) return null;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

export default function Hero() {
  const { heroName, titles, heroIntro, photoUrl, resumeUrl } =
    portfolioData.profile;
  const resolvedPhotoUrl = resolveAssetUrl(photoUrl);
  const resolvedResumeUrl = resolveAssetUrl(resumeUrl);

  return (
    <section id="home" className="hero-section" tabIndex={-1}>
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-name">{heroName}</h1>
          <div className="hero-roles">
            <p className="hero-role-primary">{titles[0]}</p>
            <p className="hero-role-secondary">{titles[1]}</p>
          </div>
          <p className="hero-intro">{heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
            {resolvedResumeUrl && (
              <a
                href={resolvedResumeUrl}
                download
                className="btn btn-secondary"
              >
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Resume</span>
              </a>
            )}
          </div>
        </div>

        <div className="hero-media">
          {resolvedPhotoUrl ? (
            <div className="photo-frame">
              <img
                src={resolvedPhotoUrl}
                alt={`${portfolioData.profile.fullName} portrait`}
                className="profile-photo"
              />
            </div>
          ) : (
            <div
              className="photo-frame photo-placeholder"
              role="img"
              aria-label="Profile photograph space for Merlin Sweety M"
            >
              <User size={48} strokeWidth={1.25} aria-hidden="true" />
              <span className="photo-placeholder-initials">MS</span>
              <span className="photo-placeholder-caption">
                Profile Photo Pending Upload
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
