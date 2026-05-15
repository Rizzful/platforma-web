import StuLogo from './StuLogo'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-mark">
              <StuLogo width={92} height={26} />
              <div className="txt">
                <strong>SLOVENSKÁ TECHNICKÁ UNIVERZITA</strong><br />
                ŠTUDENTSKÁ PLATFORMA
              </div>
            </div>
            <p>
              Iniciatíva študentskej časti AS STU. Tri dni v roku fyzicky, celoročne online.
              Sme otvorení pre všetkých študentov bakalárskeho, inžinierskeho aj doktorandského štúdia.
            </p>
            <p style={{ marginBottom: 0, color: 'rgba(255,255,255,.7)', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>
              <a href="mailto:platforma@stuba.sk">platforma@stuba.sk</a>
            </p>
          </div>

          <div className="footer__col">
            <h4>Platforma</h4>
            <ul>
              <li><a href="#about">O platforme</a></li>
              <li><a href="#groups">Pracovné skupiny</a></li>
              <li><a href="#schedule">Program</a></li>
              <li><a href="#people">Ľudia</a></li>
              <li><a href="#glossary">Pojmy a skratky</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Samospráva</h4>
            <ul>
              <li><a href="#">Akademický senát STU</a></li>
              <li><a href="#">Študentská časť AS</a></li>
              <li><a href="#">Senáty fakúlt</a></li>
              <li><a href="#">Delegáti ŠRVŠ</a></li>
              <li><a href="#">Dokumenty na stiahnutie</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Kontakt</h4>
            <ul>
              <li>Slovenská technická univerzita</li>
              <li>Vazovova 5</li>
              <li>812 43 Bratislava</li>
              <li style={{ marginTop: '8px' }}><a href="#">stuba.sk →</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2024 — 2026 STU · Študentská platforma</span>
          <span>v.3.2026.05</span>
        </div>
      </div>
    </footer>
  )
}
