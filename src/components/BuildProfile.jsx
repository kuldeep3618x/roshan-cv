import { profile, releases } from '../data/cv.js';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { GitHubIcon } from './Hero.jsx';

const AZURE = [
  { name: 'BIM-Q Central', text: 'APS platform with eight QA/QC boards and AddinHub, the add-in control board.' },
  { name: 'ACC Model Health Check', text: 'Batch QA of ACC Revit models in cloud Revit through Design Automation.' },
  { name: 'TIDP/MIDP Checker', text: 'Planned deliverables against what is issued in ACC, in one run.' },
  { name: 'Company challenge app', text: 'A 45-day staff wellness challenge: Node.js, React and Three.js.' },
];

const AGENTS = [
  'revit-addin-engineer',
  'navisworks-addin-engineer',
  'aps-webapp-builder',
  'design-automation-engineer',
  'azure-deployer',
  'release-manager',
  'aec-code-reviewer',
  'bim-data-analyst',
];

const MAX = Math.max(...releases.rows.flatMap((r) => r.counts));

export default function BuildProfile() {
  return (
    <section className="section section--dark build" id="build">
      <div className="container">
        <SectionHead kicker="How I build" title="AI-first, cloud-hosted, released often" />

        <div className="build__grid">
          <Reveal className="bcard bcard--ai">
            <p className="bcard__kicker">Claude Code · MCP</p>
            <h3>Claude, connected to the live model</h3>
            <p>
              Two MCP servers let Claude query, analyse and, only after a person switches on <b>Allow Changes</b>, edit live Revit and
              Navisworks models: clear heights by ray-casting, travel distances, sight lines and batch parameter edits with a dry run.
            </p>
            <div className="flowline" aria-label="Claude to MCP server to Revit add-in">
              <span>Claude</span>
              <i />
              <span>MCP server</span>
              <i />
              <span>Revit / Navisworks</span>
            </div>
            <div className="bnums">
              <div>
                <b>22</b>
                <span>skills</span>
              </div>
              <div>
                <b>11</b>
                <span>agents</span>
              </div>
              <div>
                <b>22</b>
                <span>Claude Code projects</span>
              </div>
            </div>
            <ul className="tagcloud">
              {AGENTS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="bcard bcard--azure" delay={80}>
            <p className="bcard__kicker">Microsoft Azure</p>
            <h3>Four web apps live on App Service</h3>
            <ul className="azlist">
              {AZURE.map((a) => (
                <li key={a.name}>
                  <b>{a.name}</b>
                  <span>{a.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="bcard bcard--rel" delay={120}>
            <p className="bcard__kicker">Release record</p>
            <h3>Versioned releases per month, Sep to Dec 2026</h3>
            <table className="relchart">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  {releases.months.map((m) => (
                    <th key={m} scope="col">
                      {m}
                    </th>
                  ))}
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                {releases.rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">{r.name}</th>
                    {r.counts.map((c, i) => (
                      <td key={releases.months[i]} title={`${r.name}, ${releases.months[i]}: ${c} releases`}>
                        <span className="relchart__bar" style={{ height: `${Math.max(2, (c / MAX) * 64)}px` }} />
                        <span className="relchart__val">{c}</span>
                      </td>
                    ))}
                    <td className="relchart__tot">{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="bcard__note">Counted from each product's changelog; December to the 10th.</p>
          </Reveal>

          <Reveal className="bcard bcard--gh" delay={160}>
            <p className="bcard__kicker">GitHub</p>
            <h3>On GitHub since 2019</h3>
            <ol className="ghline">
              <li>
                <b>2019</b> pyRevit and Dynamo scripting
              </li>
              <li>
                <b>2022</b> Forge, Design Automation and C# add-ins
              </li>
              <li>
                <b>2023</b> Revit SDK samples, Dynamo sandbox
              </li>
              <li>
                <b>2026</b> Add-in suites, APS platform, MCP servers, batch engines (private repositories)
              </li>
            </ol>
            <div className="bcard__links">
              <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
                <GitHubIcon /> {profile.githubLabel}
              </a>
              <a className="btn btn--ghost" href="https://github.com/kuldeep3618x/roshan-cv" target="_blank" rel="noreferrer">
                This site's source ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
