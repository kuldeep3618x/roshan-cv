import { profile } from '../data/cv.js';
import Reveal from './Reveal.jsx';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal className="contact__card">
          <p className="eyebrow eyebrow--light">Contact</p>
          <h2>Let’s automate the work around your design delivery.</h2>
          <ul className="contact__list">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                {profile.linkedinLabel}
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a href={profile.github} target="_blank" rel="noreferrer">
                {profile.githubLabel}
              </a>
            </li>
            <li>
              <span>Portfolio</span>
              <a href={profile.portfolioFile} target="_blank" rel="noreferrer">
                Visual portfolio (PDF, 13 sheets)
              </a>
            </li>
            <li>
              <span>Location</span>
              <span>{profile.location}</span>
            </li>
          </ul>
          <div className="contact__btns">
            <a className="btn btn--accent" href={profile.cvFile} download>
              Download CV (PDF)
            </a>
            <a className="btn btn--gold" href={profile.portfolioFile} target="_blank" rel="noreferrer">
              Visual portfolio (PDF)
            </a>
          </div>
        </Reveal>
        <p className="footer">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </section>
  );
}
