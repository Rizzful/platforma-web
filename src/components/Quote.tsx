export default function Quote() {
  return (
    <section className="section section--ink">
      <div className="container">
        <div style={{ maxWidth: '900px', paddingLeft: '36px' }}>
          <p className="quote">
            Študentská platforma je miesto, kde sa zo sťažností stávajú konkrétne návrhy
            a kde zástupcovia siedmich fakúlt zistia, že riešia veľmi podobné veci.
          </p>
          <div style={{ marginTop: '32px', fontSize: '14px', color: 'rgba(255,255,255,.55)' }}>
            <strong style={{ color: '#fff', fontWeight: 600 }}>prof. K. Brezáni</strong>
            {' · '}
            mentor pracovných skupín, prorektor pre vzdelávanie
          </div>
        </div>
      </div>
    </section>
  )
}
