interface Person {
  initials: string
  name: string
  role: string
  faculty: string
  degree: string
  wg: string
}

const people: Person[] = [
  { initials: 'EH', name: 'Eva Hriňová', role: 'Predsedníčka ŠČ AS STU', faculty: 'FEI', degree: 'Ing. 2. ročník', wg: 'Lead WG-06 Štipendiá' },
  { initials: 'MT', name: 'Marek Tomáš', role: 'Podpredseda — Kvalita', faculty: 'SjF', degree: 'Ing. 1. ročník', wg: 'Lead WG-01 VSK' },
  { initials: 'PH', name: 'Petra Halász', role: 'Lead — Digitalizácia', faculty: 'FIIT', degree: 'PhD. 2. ročník', wg: 'WG-02 AIS a e-learning' },
  { initials: 'JV', name: 'Jakub Veselý', role: 'Lead — Internacionalizácia', faculty: 'SvF', degree: 'Ing. 2. ročník', wg: 'WG-03 Erasmus+' },
  { initials: 'AK', name: 'Adam Kollár', role: 'Lead — Ubytovanie', faculty: 'FEI', degree: 'Bc. 3. ročník', wg: 'WG-04 Internáty STU' },
  { initials: 'TK', name: 'Tomáš Kraj', role: 'Lead — Doktorandi', faculty: 'SjF', degree: 'PhD. 3. ročník', wg: 'WG-05 Vedecká činnosť' },
  { initials: 'LD', name: 'Lukáš Dúbravský', role: 'Delegát ŠRVŠ', faculty: 'MTF', degree: 'Ing. 1. ročník', wg: 'Politika vysokých škôl' },
  { initials: 'ŠH', name: 'Šimon Holec', role: 'Lead — Komunikácia', faculty: 'FA', degree: 'Mgr. 2. ročník', wg: 'WG-09 PR platformy' },
]

export default function People() {
  return (
    <section className="section" id="people">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap', marginBottom: '48px' }}>
          <div>
            <div className="eyebrow">Ľudia · People</div>
            <h2 className="section-title">Predsedníctvo a leadovia skupín.</h2>
            <p className="section-lead" style={{ marginBottom: 0 }}>
              Volení zástupcovia študentskej časti AS STU a leadovia deviatich pracovných skupín.
            </p>
          </div>
          <a href="#join" className="btn btn--ghost">Všetkých 86 členov</a>
        </div>

        <div className="people-grid">
          {people.map(({ initials, name, role, faculty, degree, wg }) => (
            <div className="person" key={name}>
              <div className="person__avatar">{initials}</div>
              <h3 className="person__name">{name}</h3>
              <div className="person__role">{role}</div>
              <div className="person__meta">
                <strong>{faculty}</strong> · {degree}<br />
                {wg}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
