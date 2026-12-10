import { useCallback, useEffect, useState } from 'react';
import { profile, sheets } from '../data/cv.js';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

const full = (n) => `portfolio/sheet-${n}.jpg`;
const thumb = (n) => `portfolio/sheet-${n}-thumb.jpg`;

export default function Showcase() {
  const [open, setOpen] = useState(-1);
  const close = useCallback(() => setOpen(-1), []);
  const step = useCallback((d) => setOpen((i) => (i + d + sheets.length) % sheets.length), []);

  useEffect(() => {
    if (open < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step]);

  const s = open >= 0 ? sheets[open] : null;

  return (
    <section className="section showcase" id="showcase">
      <div className="container">
        <SectionHead kicker="Visual portfolio" title="The work, sheet by sheet" />
        <div className="showcase__bar">
          <p className="muted">
            Fourteen sheets: the platform, the Revit and Navisworks add-ins, cloud checks, the MCP servers that connect Claude to live
            models, batch engines, Azure, engineering practice and the release record. Click any sheet to open it full size; screens use sample data.
          </p>
          <div className="showcase__actions">
            <a className="btn btn--accent" href={profile.portfolioFile} target="_blank" rel="noreferrer">
              Portfolio PDF ↗
            </a>
            <a className="btn btn--outline" href={profile.cvFile} download>
              CV (PDF)
            </a>
          </div>
        </div>

        <ul className="showcase__grid">
          {sheets.map((sh, i) => (
            <Reveal as="li" key={sh.n} className={`sheet ${i === 0 ? 'sheet--wide' : ''}`} delay={(i % 3) * 70}>
              <button type="button" className="sheet__btn" onClick={() => setOpen(i)} aria-label={`Open sheet ${sh.n}: ${sh.title}`}>
                <img src={i === 0 ? full(sh.n) : thumb(sh.n)} alt="" loading="lazy" width={i === 0 ? 1680 : 640} height={i === 0 ? 1188 : 453} />
                <span className="sheet__cap">
                  <span className="sheet__tag">
                    {sh.n} · {sh.tag}
                  </span>
                  <span className="sheet__title">{sh.title}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {s && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Sheet ${s.n}: ${s.title}`} onClick={close}>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <img src={full(s.n)} alt={`Portfolio sheet ${s.n}: ${s.title}`} />
            <figcaption>
              <span>
                <b>{s.n} / {sheets.length}</b> · {s.title}
              </span>
              <span className="lightbox__nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous sheet">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next sheet">
                  →
                </button>
                <button type="button" onClick={close} aria-label="Close">
                  ✕
                </button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
