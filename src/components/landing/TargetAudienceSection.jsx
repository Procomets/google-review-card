import React, { useState } from 'react';

const INDUSTRIES_DATA = [
  {
    id: 'cafe',
    label: 'CAFES',
    title: 'CAFES & BAKERIES',
    category: 'Hospitality & Food',
    image: '/images/use-case-cafe.webp',
    rating: '4.9★',
    metricNum: '+380%',
    metricLabel: 'Review Growth',
    desc: 'Delight morning commuters and pastry fans. Place a smart NFC standee right next to the coffee pickup bar or checkout register for effortless reviews while drinks are prepared. Customers wait 30–60 seconds for their barista drink — prime time for a 3-second contactless tap that builds dominant local Google Map rankings.',
    placement: 'POS & Coffee Pickup Bar',
    customerName: 'Sarah Jenkins',
    customerQuote: 'Tapped my iPhone to the NFC standee on the counter while waiting for my oat milk latte. The Google Review page popped up instantly and I posted 5 stars before my drink was ready!',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
        <line x1="6" y1="1" x2="6" y2="4"></line>
        <line x1="10" y1="1" x2="10" y2="4"></line>
        <line x1="14" y1="1" x2="14" y2="4"></line>
      </svg>
    )
  },
  {
    id: 'salon',
    label: 'SALONS',
    title: 'SALONS & SPAS',
    category: 'Beauty & Personal Care',
    image: '/images/use-case-salon.webp',
    rating: '5.0★',
    metricNum: '+420%',
    metricLabel: 'Rating Jump',
    desc: 'Clients are never happier than right after looking in the mirror. A quick tap at the stylist station or reception desk locks in verified 5-star ratings without any awkward requests. Turn fresh hairstyles and relaxing spa treatments into instant organic word-of-mouth momentum.',
    placement: 'Styling Mirror & Checkout Desk',
    customerName: 'Elena Rostova',
    customerQuote: 'My clients love how futuristic it feels. They tap their phone right at the mirror standee and the 5-star review dialog is primed. We added 140 new reviews in just 6 weeks!',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="3"></circle>
        <circle cx="6" cy="18" r="3"></circle>
        <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
        <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
        <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
      </svg>
    )
  },
  {
    id: 'gym',
    label: 'FITNESS',
    title: 'GYMS & FITNESS',
    category: 'Health & Fitness',
    image: '/images/use-case-gym.webp',
    rating: '4.9★',
    metricNum: '+510%',
    metricLabel: 'Member Shoutouts',
    desc: 'Empower members hitting personal records or completing classes to shout out your trainers and clean facilities. Position the durable, sweat-resistant card at front check-in or smoothie bar for high-energy post-workout engagement that attracts new local members.',
    placement: 'Member Check-In & Juice Bar',
    customerName: 'Marcus Vance',
    customerQuote: 'Members tap the card on their way out past the juice bar. We broke our monthly Google review record in the first 14 days without spending a dime on ads.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5h11"></path>
        <path d="M6 20v-2a6 6 0 0 1 12 0v2"></path>
        <circle cx="12" cy="10" r="4"></circle>
        <path d="M2 12h3"></path>
        <path d="M19 12h3"></path>
      </svg>
    )
  },
  {
    id: 'retail',
    label: 'RETAIL',
    title: 'RETAIL SHOPS',
    category: 'Boutiques & Retail',
    image: '/images/use-case-retail.webp',
    rating: '4.8★',
    metricNum: '+350%',
    metricLabel: 'Local Pack SEO',
    desc: 'Boutiques, pet stores, florists, and repair shops can turn everyday shoppers into dominant local SEO rankings. While the cashier wraps purchases or bags items, customers enjoy 15 seconds of idle counter time to tap their phone and leave verified feedback.',
    placement: 'Cash Wrap & Packing Counter',
    customerName: 'David Chen',
    customerQuote: 'Zero apps required for shoppers. While we bag their items, they tap and leave glowing feedback. It has significantly increased our foot traffic from Google Maps!',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
      </svg>
    )
  },
  {
    id: 'dining',
    label: 'DINING',
    title: 'RESTAURANTS & BARS',
    category: 'Dining & Hospitality',
    image: '/images/hero-bg-storefront.webp',
    rating: '4.9★',
    metricNum: '12x',
    metricLabel: 'Review Rate',
    desc: 'Capitalize on that delightful final moment when guests finish dessert or receive their check. Present a tabletop NFC card alongside the bill or host stand for instant reviews before diners walk out the door, propelling your restaurant into Google Top 3 Local Pack.',
    placement: 'Tabletop Presenter & Host Stand',
    customerName: 'Chef Antonio Moretti',
    customerQuote: 'Having the card on the table presenter has doubled our weekend reviews. Diners tap their phone while splitting the check and leave glowing feedback in seconds.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path>
        <path d="M7 2v20"></path>
        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>
      </svg>
    )
  }
];

const TRUSTED_COMPANIES = [
  {
    name: 'NEXUS',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
        <polyline points="2 17 12 22 22 17"></polyline>
        <polyline points="2 12 12 17 22 12"></polyline>
      </svg>
    )
  },
  {
    name: 'JOB HUB PRO',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
    )
  },
  {
    name: 'SRI JOTHI MOULDING WORKS',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 19 8 19 16 12 22 5 16 5 8 12 2"></polygon>
      </svg>
    )
  },
  {
    name: 'THINK LITMUS',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    )
  },
  {
    name: 'ZENITH',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 22 12 12 22 2 12 12 2"></polygon>
      </svg>
    )
  },
  {
    name: 'FORGIT',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    )
  }
];

export default function TargetAudienceSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isNfcActive, setIsNfcActive] = useState(false);

  const activeIndustry = INDUSTRIES_DATA[activeIdx];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % INDUSTRIES_DATA.length);
  };

  return (
    <section className="section-padding who-should-use-section" id="target-audience">
      <div className="container">
        {/* Interactive Split Showcase: Left Dynamic Narrative + Right Expanding Image Strips */}
        <div className="audience-accordion-stage">
          {/* Left Column: Dynamic Content that changes based on touched/active image */}
          <div className="audience-editorial-col" key={activeIndustry.id}>
            <div className="editorial-meta-pill">
              <span className="editorial-cat">{activeIndustry.category}</span>
              <span className="editorial-rating">{activeIndustry.rating}</span>
            </div>

            {/* Wide Luxury Heading (Matching SCULPTURES in Reference Screenshot) */}
            <h2 className="editorial-headline">{activeIndustry.title}</h2>

            {/* Narrative Editorial Description */}
            <p className="editorial-desc">{activeIndustry.desc}</p>

            {/* Key Details Row */}
            <div className="editorial-details-row">
              <div className="detail-item">
                <span className="detail-lbl">BEST PLACEMENT</span>
                <span className="detail-val">{activeIndustry.placement}</span>
              </div>
              <div className="detail-item">
                <span className="detail-lbl">IMPACT METRIC</span>
                <span className="detail-val">{activeIndustry.metricNum} {activeIndustry.metricLabel}</span>
              </div>
            </div>

            {/* Verified Customer Testimonial Quote */}
            <div className="editorial-quote-box">
              <div className="quote-author-row">
                <span className="quote-stars">★★★★★</span>
                <span className="quote-name">{activeIndustry.customerName}</span>
                <span className="quote-badge">Verified Review</span>
              </div>
              <p className="quote-text">"{activeIndustry.customerQuote}"</p>
            </div>

            {/* Action Row */}
            <div className="editorial-action-row">
              <button
                className={`btn btn-dark-minimal ${isNfcActive ? 'active' : ''}`}
                onClick={() => {
                  setIsNfcActive(true);
                  setTimeout(() => setIsNfcActive(false), 2400);
                }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                  <path d="M8.5 15.5a6 6 0 0 1 7 0"></path>
                  <circle cx="12" cy="18.5" r="1.5"></circle>
                </svg>
                <span>{isNfcActive ? '⚡ Google Review Page Triggered!' : 'Tap To Test NFC Experience'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Expanding Image Strips Gallery (Reference Screenshot Style) */}
          <div className="audience-strips-wrapper">
            <div className="audience-strips-track">
              {INDUSTRIES_DATA.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={item.id}
                    className={`audience-strip-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onTouchStart={() => setActiveIdx(idx)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${item.title}`}
                  >
                    {/* 100% Full Opacity Photo - Unobstructed */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="strip-real-img"
                      loading="lazy"
                      decoding="async"
                      width="500"
                      height="560"
                    />

                    {/* Gradient Scrim for Label Legibility */}
                    <div className="strip-bottom-scrim"></div>

                    {/* Strip Text Label (Centered / Bottom matching reference) */}
                    <div className="strip-label-box">
                      <span className="strip-label-text">{item.label}</span>
                    </div>

                    {/* Active Bottom Glow Indicator */}
                    {isActive && <div className="strip-active-indicator"></div>}
                  </div>
                );
              })}
            </div>

            {/* Next Chevron Circle Button (Matching the Reference Image > Button) */}
            <button
              className="strip-next-circle-btn"
              onClick={handleNext}
              aria-label="Next industry view"
              title="Next industry"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* Minimalist Trusted Companies & Stats Section (Exact Style of Image 1) */}
        <div className="audience-companies-stats-section">
          {/* Trusted Companies Bar with Infinite Left-to-Right Animation */}
          <div className="trusted-companies-header">
            <span className="trusted-companies-title">TRUSTED BY INNOVATIVE COMPANIES</span>
            <div className="trusted-marquee-wrapper" aria-label="Trusted company logos carousel">
              <div className="trusted-marquee-track">
                {/* First Set of Logos */}
                <div className="trusted-marquee-group">
                  {TRUSTED_COMPANIES.map((company, cIdx) => (
                    <div key={`c1-${cIdx}`} className="trusted-company-item">
                      <span className="company-icon">{company.icon}</span>
                      <span className="company-name">{company.name}</span>
                    </div>
                  ))}
                </div>

                {/* Second Set of Logos (Duplicate for seamless loop) */}
                <div className="trusted-marquee-group" aria-hidden="true">
                  {TRUSTED_COMPANIES.map((company, cIdx) => (
                    <div key={`c2-${cIdx}`} className="trusted-company-item">
                      <span className="company-icon">{company.icon}</span>
                      <span className="company-name">{company.name}</span>
                    </div>
                  ))}
                </div>

                {/* Third Set of Logos (Buffer for ultrawide viewports) */}
                <div className="trusted-marquee-group" aria-hidden="true">
                  {TRUSTED_COMPANIES.map((company, cIdx) => (
                    <div key={`c3-${cIdx}`} className="trusted-company-item">
                      <span className="company-icon">{company.icon}</span>
                      <span className="company-name">{company.name}</span>
                    </div>
                  ))}
                </div>

                {/* Fourth Set of Logos (Buffer for ultrawide viewports) */}
                <div className="trusted-marquee-group" aria-hidden="true">
                  {TRUSTED_COMPANIES.map((company, cIdx) => (
                    <div key={`c4-${cIdx}`} className="trusted-company-item">
                      <span className="company-icon">{company.icon}</span>
                      <span className="company-name">{company.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4 Clean Bold Stats Numbers (Exact Typography from Image 1) */}
          <div className="clean-stats-grid">
            <div className="clean-stat-col">
              <div className="clean-stat-number">20+</div>
              <div className="clean-stat-label">Projects Delivered</div>
            </div>
            <div className="clean-stat-col">
              <div className="clean-stat-number">3+</div>
              <div className="clean-stat-label">Years in Business</div>
            </div>
            <div className="clean-stat-col">
              <div className="clean-stat-number">5+</div>
              <div className="clean-stat-label">Industries Served</div>
            </div>
            <div className="clean-stat-col">
              <div className="clean-stat-number">95%</div>
              <div className="clean-stat-label">Client Retention / Repeat Business Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
