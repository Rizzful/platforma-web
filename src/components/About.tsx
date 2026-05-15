const faculties = [
  { abbr: 'SvF', name: 'Stavebná fakulta' },
  { abbr: 'SjF', name: 'Strojnícka fakulta' },
  { abbr: 'FEI', name: 'Fakulta elektrotechniky a informatiky' },
  { abbr: 'FCHPT', name: 'Fakulta chemickej a potravinárskej technológie' },
  { abbr: 'FA', name: 'Fakulta architektúry a dizajnu' },
  { abbr: 'MTF', name: 'Materiálovotechnologická fakulta' },
  { abbr: 'FIIT', name: 'Fakulta informatiky a informačných technológií' },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="copy">
            <div className="eyebrow">O platforme</div>
            <h2 className="section-title">Spoločný priestor pre študentskú samosprávu STU.</h2>
            <p>
              Študentská platforma vznikla v roku 2024 ako odpoveď na potrebu prepojiť
              študentskú časť Akademického senátu, lokálne fakultné samosprávy
              a delegátov do národných orgánov. Tri dni v roku sa stretáme fyzicky,
              zvyšok roka pracujeme v deviatich tematických skupinách.
            </p>
            <p>
              Pripravujeme stanoviská pre vedenie univerzity, vyjednávame zmeny
              vo vnútornom systéme kvality, ubytovaní, štipendiách a digitalizácii.
              Každý ročník uzatvárame zápisom konkrétnych odporúčaní a harmonogramom
              pre nasledujúce mesiace.
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '28px' }}>
              <span className="badge badge--crimson"><span className="dot" /> Tretí ročník</span>
              <span className="badge badge--outline">2024 — 2026</span>
              <span className="badge badge--outline">Bratislava · online</span>
            </div>
          </div>

          <aside className="faculty-panel">
            <div className="faculty-panel__head">
              <div className="eyebrow" style={{ marginBottom: '8px' }}>Fakulty STU</div>
              <div className="faculty-panel__count">7</div>
              <div className="faculty-panel__hint">zastúpených fakúlt</div>
            </div>
            <ul className="faculty-list">
              {faculties.map(({ abbr, name }) => (
                <li key={abbr}>
                  <span className="abbr">{abbr}</span>
                  <span className="name">{name}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
