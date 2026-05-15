import { useRef, useState } from 'react'

export default function JoinCTA() {
  const [submitted, setSubmitted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (inputRef.current) inputRef.current.value = ''
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2400)
  }

  return (
    <section className="section" id="join">
      <div className="container">
        <div className="cta-block">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="eyebrow">Pridaj sa</div>
            <h2 className="section-title" style={{ fontSize: '36px', marginBottom: '16px' }}>
              Zaujíma ťa správa univerzity?
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--ink-3)', margin: '0 0 8px', lineHeight: 1.6, maxWidth: '56ch' }}>
              Prihlás sa do niektorej z pracovných skupín alebo sa zúčastni najbližšieho plenárneho
              zasadnutia AS STU. Pošleme ti pozvánku a podklady.
            </p>
          </div>
          <form className="cta-block__form" onSubmit={handleSubmit}>
            <input ref={inputRef} type="email" placeholder="meno@stuba.sk" required />
            <button type="submit" className="btn btn--primary">
              {submitted ? 'Ďakujeme ✓' : 'Prihlásiť'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
