interface WG {
  code: string
  title: string
  desc: string
  count: number
  status: string
  badgeCls: string
}

const wgs: WG[] = [
  { code: 'WG-01', title: 'Vnútorný systém kvality (VSK)', desc: 'Revízia procesov VSK, návrhy zlepšení a participácia študentov v hodnotení vzdelávacieho procesu.', count: 14, status: 'aktívna', badgeCls: 'badge--green' },
  { code: 'WG-02', title: 'Digitalizácia & AIS', desc: 'Návrhy úprav akademického informačného systému, e-learningu a nástrojov pre študijné záležitosti.', count: 22, status: 'aktívna', badgeCls: 'badge--green' },
  { code: 'WG-03', title: 'Internacionalizácia & Erasmus+', desc: 'Podmienky a procesy mobilít, podpora prichádzajúcich študentov, jazyková politika fakúlt.', count: 9, status: 'aktívna', badgeCls: 'badge--green' },
  { code: 'WG-04', title: 'Ubytovanie & internáty', desc: 'Stav ŠD Mladá Garda, ŠD Mladosť a ďalších. Bodovací systém, údržba, ceny ubytovania.', count: 18, status: 'aktívna', badgeCls: 'badge--green' },
  { code: 'WG-05', title: 'Doktorandi & vedecká činnosť', desc: 'Postavenie doktorandov, financovanie, dizertačné štandardy a publikačná etika.', count: 7, status: 'rozbieha sa', badgeCls: 'badge--gold' },
  { code: 'WG-06', title: 'Štipendiá & sociálne zázemie', desc: 'Sociálne, motivačné a mimoriadne štipendiá. Pravidlá a financovanie pre fakulty STU.', count: 11, status: 'aktívna', badgeCls: 'badge--green' },
  { code: 'WG-07', title: 'Mentálne zdravie & poradenstvo', desc: 'Dostupnosť psychologickej pomoci, prevencia vyhorenia, koordinácia s centrami fakúlt.', count: 8, status: 'aktívna', badgeCls: 'badge--green' },
  { code: 'WG-08', title: 'Spolupráca s praxou', desc: 'Stáže, semestrálne projekty s firmami, kariérne centrá a podmienky duálnych programov.', count: 12, status: 'aktívna', badgeCls: 'badge--green' },
  { code: 'WG-09', title: 'Komunikácia & PR platformy', desc: 'Vnútorná aj vonkajšia komunikácia výstupov, web platformy, koordinácia so spolkami.', count: 6, status: 'rozbieha sa', badgeCls: 'badge--gold' },
]

export default function WorkingGroups() {
  return (
    <section className="section" id="groups">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap', marginBottom: '48px' }}>
          <div>
            <div className="eyebrow">Pracovné skupiny · Working groups</div>
            <h2 className="section-title">Deväť tematických skupín.</h2>
            <p className="section-lead" style={{ marginBottom: 0 }}>
              Každá skupina má svojho leadera, mentora z vedenia STU a vlastný harmonogram.
              Skupiny sú otvorené pre všetkých študentov STU.
            </p>
          </div>
          <a href="#join" className="btn btn--ghost">Pridať sa do skupiny</a>
        </div>

        <div className="wg-grid">
          {wgs.map(({ code, title, desc, count, status, badgeCls }) => (
            <div className="wg-card" key={code}>
              <div className="wg-card__top">
                <span className="wg-card__code">{code}</span>
                <span className={`badge ${badgeCls}`}>
                  <span className="dot" />{status}
                </span>
              </div>
              <h3 className="wg-card__title">{title}</h3>
              <p className="wg-card__desc">{desc}</p>
              <div className="wg-card__meta">
                <span><span className="wg-card__count">{count}</span> členov</span>
                <span>celouniverzitná</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
