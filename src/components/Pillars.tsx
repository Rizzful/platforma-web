const pillars = [
  {
    num: '01 — Hlas',
    title: 'Pripomienkujeme rozhodnutia STU.',
    body: 'Predkladáme stanoviská k legislatívnym návrhom, štipendijnému poriadku a smerniciam pred ich prijatím akademickým senátom.',
  },
  {
    num: '02 — Sieť',
    title: 'Spájame samosprávy fakúlt.',
    body: 'Lokálne študentské časti AS na siedmich fakultách dostávajú spoločný priestor — prenos skúseností, koordinácia káuz, vzájomná podpora.',
  },
  {
    num: '03 — Tvorba',
    title: 'Pripravujeme konkrétne návrhy.',
    body: 'Každá pracovná skupina uzatvára ročník samostatným dokumentom s konkrétnymi odporúčaniami a harmonogramom pre vedenie STU.',
  },
]

export default function Pillars() {
  return (
    <section className="section section--tight" id="pillars">
      <div className="container">
        <div className="pillars">
          {pillars.map(({ num, title, body }) => (
            <div className="pillar" key={num}>
              <div className="pillar__num">{num}</div>
              <h3 className="pillar__title">{title}</h3>
              <p className="pillar__body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
