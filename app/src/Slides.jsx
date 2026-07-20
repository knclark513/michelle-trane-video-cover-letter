// The eight slides, recreated 1:1 from the Claude Design prototype.
// Each is a plain presentational component rendered onto the 1920×1080 canvas.
//
// To drop in Michelle's real headshot: place the image at app/public/headshot.jpg
// (or set HEADSHOT_SRC below to any URL). Until then the placeholder renders.
const HEADSHOT_SRC = null // e.g. `${import.meta.env.BASE_URL}headshot.jpg`

function Cover() {
  return (
    <section className="slide s-cover">
      <div className="eyebrow-row">
        <div className="eyebrow-tick" />
        <div className="s-cover__eyebrow">A VIDEO COVER LETTER</div>
      </div>
      <div className="s-cover__row">
        <div style={{ flex: 1 }}>
          <div className="s-cover__name">Michelle L. Taylor</div>
          <div className="s-cover__role">Candidate — VP, Enterprise Quality</div>
          <div className="s-cover__org">Trane Technologies · Global Integrated Supply Chain</div>
        </div>
        <div
          className="headshot"
          style={HEADSHOT_SRC ? { backgroundImage: `url(${HEADSHOT_SRC})` } : undefined}
        >
          {!HEADSHOT_SRC && <span>headshot</span>}
        </div>
      </div>
    </section>
  )
}

function ReturnToTrane() {
  return (
    <section className="slide s-return">
      <div className="eyebrow eyebrow--light">A RETURN TO TRANE</div>
      <div className="s-return__head">I know Trane from the inside.</div>
      <div className="quote-row" style={{ marginTop: 8 }}>
        <div className="quote-bar" />
        <div className="s-return__body">
          <strong>Director, Advanced Quality Planning — Commercial HVAC</strong>, 2021–2024. I
          understand the products, the operating culture, and the people.
        </div>
      </div>
    </section>
  )
}

function Mandate() {
  return (
    <section className="slide s-mandate">
      <div className="eyebrow">THE ENTERPRISE QUALITY MANDATE</div>
      <div className="card-grid">
        <div className="stat-card">
          <div className="stat-card__num num-gold">50%</div>
          <div className="stat-card__label">reduction in Cost of Poor Quality by 2030</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__num num-teal">1</div>
          <div className="stat-card__label">unified global quality management system</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__num num-blue">All</div>
          <div className="stat-card__label">quality as everyone's responsibility</div>
        </div>
      </div>
      <div className="s-mandate__foot">
        I've spent three decades standing up exactly these systems across global, multi-plant
        operations.
      </div>
    </section>
  )
}

function CompetitiveAdvantage() {
  return (
    <section className="slide s-adv">
      <div className="eyebrow eyebrow--light">QUALITY AS THE COMPETITIVE ADVANTAGE</div>
      <div className="s-adv__head">
        Within my first <span className="hi">90 days</span>, I led the Quality Critical Strategic
        Decisions process — the five-year roadmap to make quality Trane's competitive advantage.
      </div>
      <div className="quote-row" style={{ marginTop: 8 }}>
        <div className="quote-bar" />
        <div className="s-adv__body">
          A cross-functional roadmap and operating model — connecting field reliability data back to
          engineering and design.
        </div>
      </div>
    </section>
  )
}

function ProvenImpact() {
  return (
    <section className="slide s-impact">
      <div className="eyebrow">PROVEN IMPACT AT TRANE</div>
      <div className="s-impact__grid">
        <div className="metric">
          <div className="metric__num num-gold">$100M</div>
          <div className="metric__label">in quality improvements across product platforms</div>
        </div>
        <div className="metric">
          <div className="metric__num num-teal">$48.5M</div>
          <div className="metric__label">in quality cost savings captured</div>
        </div>
        <div className="metric">
          <div className="metric__num num-blue">$3.5B</div>
          <div className="metric__label">revenue growth supported, 2021–2024</div>
        </div>
      </div>
      <div className="s-impact__foot">
        By embedding reliability and structured problem-solving into New Product Development.
      </div>
    </section>
  )
}

function Roadmap() {
  return (
    <section className="slide s-roadmap">
      <div className="s-roadmap__eyebrow-row">
        <div className="eyebrow eyebrow--light">A ROADMAP TO CUT COPQ IN HALF</div>
      </div>
      <div className="pillar-grid">
        <div className="pillar">
          <div className="pillar__title">First-Pass Yield ↑</div>
          <div className="pillar__body">
            An operating model that improves manufacturing productivity with rigor.
          </div>
        </div>
        <div className="pillar">
          <div className="pillar__title">Design for Manufacturing</div>
          <div className="pillar__body">
            Design-for-quality that reduces warranty cost at the source.
          </div>
        </div>
        <div className="pillar">
          <div className="pillar__title">Data &amp; AI</div>
          <div className="pillar__body">
            Analytics that turn field signals into engineering action.
          </div>
        </div>
      </div>
      <div className="roadmap-banner">
        <div className="roadmap-banner__num">−50%</div>
        <div className="roadmap-banner__text">
          Reliable products protect margin, cash flow, and growth.
        </div>
      </div>
    </section>
  )
}

function Breadth() {
  return (
    <section className="slide s-breadth">
      <div className="eyebrow">THREE DECADES, SIX CONTINENTS</div>
      <div className="s-breadth__grid">
        <div className="bigstat">
          <div className="bigstat__num">30+</div>
          <div className="bigstat__label">years in global quality</div>
        </div>
        <div className="bigstat">
          <div className="bigstat__num">6</div>
          <div className="bigstat__label">continents of operations</div>
        </div>
        <div className="bigstat">
          <div className="bigstat__num">400</div>
          <div className="bigstat__label">person organization led</div>
        </div>
      </div>
      <div className="chips">
        <span className="chip">Automotive</span>
        <span className="chip">Industrial</span>
        <span className="chip">Utility</span>
        <span className="chip">Supplier · Manufacturing · Customer Quality</span>
      </div>
      <div className="quote-row">
        <div className="quote-bar" />
        <div className="s-breadth__quote">
          Leading with purpose — Co-Chair of the Black Employee Network, investing in people and
          their careers.
        </div>
      </div>
    </section>
  )
}

function Close() {
  return (
    <section className="slide s-close">
      <div className="s-close__head">Quality can be Trane's greatest competitive advantage.</div>
      <div className="s-close__sub">
        I'd be honored to lead that work. <span className="accent">Let's boldly go.</span>
      </div>
      <div className="s-close__contact-row">
        <div className="eyebrow-tick" />
        <div className="s-close__contact">
          Michelle L. Taylor · (317) 946-1188 · mpt20487@gmail.com · linkedin.com/in/mlt8
        </div>
      </div>
    </section>
  )
}

export const SLIDES = [
  Cover,
  ReturnToTrane,
  Mandate,
  CompetitiveAdvantage,
  ProvenImpact,
  Roadmap,
  Breadth,
  Close,
]
