function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="dot-bg hero__dots" aria-hidden="true" />
      <div className="container">
        <div className="hero__grid">
          <div>
            <div className="hero__kicker">
              <span className="dot" />
              III. ročník &nbsp;·&nbsp; 23.–25. január 2026
            </div>
            <h1 className="hero__title">
              Hlas študentov<br />
              <span className="accent">STU.</span>
              <span className="light"> Na jednom mieste.</span>
            </h1>
            <p className="hero__sub">
              Študentská platforma je iniciatíva Slovenskej technickej univerzity v Bratislave,
              ktorá spája volených zástupcov, pracovné skupiny a delegátov do národných orgánov
              okolo spoločných odporúčaní pre vedenie univerzity.
            </p>
            <div className="hero__actions">
              <a href="#about" className="btn btn--primary btn--lg">
                Spoznaj platformu
                <ArrowRight />
              </a>
              <a href="#join" className="btn btn--ghost btn--lg">Zapojiť sa</a>
            </div>
            <div className="hero__meta">
              <div>
                <div className="num">86</div>
                <div className="lbl">aktívnych účastníkov</div>
              </div>
              <div>
                <div className="num">9</div>
                <div className="lbl">pracovných skupín</div>
              </div>
              <div>
                <div className="num">7</div>
                <div className="lbl">fakúlt STU</div>
              </div>
            </div>
          </div>

          <aside className="hero__side" aria-label="Najbližšia udalosť">
            <div className="hero__side-eyebrow">
              <span className="dot" />
              Najbližšie
            </div>
            <div className="hero__side-date">22. MÁJ 2026</div>
            <h3 className="hero__side-title">
              WG-01 Kvalita —<br />pracovné stretnutie
            </h3>
            <div className="hero__side-meta">
              <div><span className="k">Čas</span><span className="v">14:00 – 16:00</span></div>
              <div><span className="k">Miesto</span><span className="v">FEI, miestnosť A301</span></div>
              <div><span className="k">Téma</span><span className="v">Revízia VSK § 4 — spätná väzba študentov</span></div>
              <div><span className="k">Vedie</span><span className="v">Marek Tomáš · doc. K. Brezáni</span></div>
            </div>
            <a href="#schedule" className="hero__side-cta">
              Pozrieť celý program
              <ArrowRight />
            </a>
            <div className="hero__side-pins" aria-hidden="true" />
          </aside>
        </div>
      </div>
    </section>
  )
}
