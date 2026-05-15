interface TimelineItem {
  date: string
  title: string
  meta: string[]
  cls: string
  badge: { cls: string; label: string; dot?: boolean }
}

const items: TimelineItem[] = [
  {
    date: '23.–25. JAN 2026',
    title: 'III. ročník Študentskej platformy',
    meta: ['Bratislava, Rektorát STU', '86 účastníkov', 'otvorenie ročníka'],
    cls: 'past',
    badge: { cls: 'badge--gray', label: 'prebehlo' },
  },
  {
    date: '14. MÁJ 2026',
    title: 'Hlasovanie o návrhu rozpočtu 2026',
    meta: ['AS STU plénum', '28 : 4 : 2'],
    cls: 'past',
    badge: { cls: 'badge--gray', label: 'prebehlo' },
  },
  {
    date: '22. MÁJ 2026',
    title: 'WG-01 Kvalita — pracovné stretnutie',
    meta: ['14:00 – 16:00', 'FEI, A301'],
    cls: 'next',
    badge: { cls: 'badge--crimson', label: 'najbližšie', dot: true },
  },
  {
    date: '27. MÁJ 2026',
    title: 'Plenárne zasadnutie AS STU',
    meta: ['09:00 – 13:00', 'Rektorát, miestnosť 240', 'verejné'],
    cls: '',
    badge: { cls: 'badge--outline', label: 'RSVP' },
  },
  {
    date: '10. JÚN 2026',
    title: 'WG-02 Digitalizácia — kick-off',
    meta: ['15:00 – 17:00', 'FIIT, A4.20'],
    cls: '',
    badge: { cls: 'badge--green', label: 'otvorené' },
  },
  {
    date: '22.–24. JAN 2027',
    title: 'IV. ročník Študentskej platformy',
    meta: ['Bratislava, Rektorát STU', 'plánované'],
    cls: '',
    badge: { cls: 'badge--outline', label: 'save the date' },
  },
]

export default function Schedule() {
  return (
    <section className="section section--paper-2" id="schedule">
      <div className="container">
        <div className="eyebrow">Program · Schedule</div>
        <h2 className="section-title">Harmonogram ročníka 2026.</h2>
        <p className="section-lead">
          Tri dni pracovných stretnutí v januári a kontinuálna online agenda po zvyšok roka.
          Plenárne zasadnutia AS STU sú otvorené pre všetkých študentov.
        </p>

        <div className="timeline">
          {items.map(({ date, title, meta, cls, badge }) => (
            <div className={`tl-item${cls ? ` ${cls}` : ''}`} key={date + title}>
              <div className="tl-date">{date}</div>
              <div>
                <div className="tl-title">{title}</div>
                <div className="tl-meta">
                  {meta.map((m, i) => <span key={i}>{m}</span>)}
                </div>
              </div>
              <span className={`badge ${badge.cls}`}>
                {badge.dot && <span className="dot" />}
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
