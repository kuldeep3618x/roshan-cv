import { profile, stats } from '../data/cv.js';

const STACK = [
  { src: 'portfolio/sheet-07-thumb.jpg', alt: 'Portfolio sheet: Claude connected to the live model through MCP' },
  { src: 'portfolio/sheet-02-thumb.jpg', alt: 'Portfolio sheet: BIM-Q Central, the command centre of BIM' },
  { src: 'portfolio/sheet-06-thumb.jpg', alt: 'Portfolio sheet: Navisworks Tools Suite ribbon' },
];

const CHIPS = ['Revit API', 'Navisworks API', 'APS', 'Azure', 'Claude Code', 'MCP', 'C# / .NET', 'React', 'ISO 19650'];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export { GitHubIcon };

export default function Hero() {
  return (
    <section className="hero hero--x" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner hero__split">
        <div className="hero__copy">
          <p className="eyebrow">{profile.location} · open to new roles</p>
          <h1 className="hero__title">
            {profile.name}
            <span className="hero__role">{profile.title}</span>
          </h1>
          <p className="hero__sub">{profile.subtitle}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__cta">
            <a className="btn btn--primary" href={profile.cvFile} download>
              Download CV
            </a>
            <a className="btn btn--gold" href="#showcase">
              Visual portfolio
            </a>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon /> GitHub
            </a>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
          <ul className="hero__chips" aria-label="Core stack">
            {CHIPS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <a className="hero__stack" href="#showcase" aria-label="Open the visual portfolio">
          {STACK.map((s, i) => (
            <img key={s.src} className={`hero__sheet hero__sheet--${i + 1}`} src={s.src} alt={s.alt} width="640" height="452" />
          ))}
          <span className="hero__stack-tag">13-sheet visual portfolio →</span>
        </a>
      </div>

      <div className="container">
        <ul className="stats stats--5">
          {stats.map((s) => (
            <li key={s.label} className="stats__item">
              <span className="stats__value">{s.value}</span>
              <span className="stats__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
