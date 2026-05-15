import StuLogo from './StuLogo'

export default function DocBanner() {
  return (
    <div className="doc-banner">
      <div className="doc-banner__inner">
        <div className="doc-banner__logo">
          <StuLogo />
          <div className="doc-banner__brand">
            <strong>SLOVENSKÁ TECHNICKÁ UNIVERZITA V BRATISLAVE</strong>
            <span>ŠTUDENTSKÁ PLATFORMA</span>
          </div>
        </div>
      </div>
    </div>
  )
}
