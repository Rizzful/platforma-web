const terms = [
  { term: 'AS STU', def: 'Akademický senát STU — „veľký senát". Najvyšší samosprávny orgán univerzity.' },
  { term: 'ŠČ AS STU', def: 'Študentská časť akademického senátu STU. Zastupuje študentov v rozhodovaní senátu.' },
  { term: 'AS <fakulta>', def: 'Akademický senát fakulty — „malý senát". Samosprávny orgán na úrovni fakulty.' },
  { term: 'VSK', def: 'Vnútorný systém pre zabezpečovanie kvality. Procesy hodnotenia a zlepšovania kvality vzdelávania.' },
  { term: 'ŠRVŠ', def: 'Študentská rada vysokých škôl. Reprezentatívny orgán študentov vysokých škôl Slovenskej republiky.' },
  { term: 'RVŠ', def: 'Rada vysokých škôl. Reprezentatívny orgán zamestnancov vysokých škôl SR.' },
  { term: 'SRK', def: 'Slovenská rektorská konferencia. Združenie rektorov slovenských vysokých škôl.' },
  { term: 'SAAVŠ', def: 'Slovenská akreditačná agentúra pre vysoké školstvo.' },
  { term: 'WG', def: 'Working groups — pracovné skupiny. Tematické skupiny v rámci Študentskej platformy.' },
]

export default function Glossary() {
  return (
    <section className="section section--paper-2" id="glossary">
      <div className="container">
        <div className="eyebrow">Pojmy & skratky · Glossary</div>
        <h2 className="section-title section-title--upper">Základné pojmy a skratky</h2>
        <p className="section-lead">
          Slovník skratiek, ktoré sa používajú v rámci AS STU, pracovných skupín a národných orgánov.
        </p>

        <div className="glossary">
          {terms.map(({ term, def }) => (
            <div className="glossary-item" key={term}>
              <div className="glossary-item__term">{term}</div>
              <div className="glossary-item__def">{def}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
