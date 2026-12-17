import React, { useState, useRef, useEffect } from 'react';

export default function HeroSection() {
  const [viewMode, setViewMode] = useState('3d'); // '3d' or 'photo'
  const [isFlipped, setIsFlipped] = useState(false);
  const cardViewportRef = useRef(null);
  const cardGlareRef = useRef(null);
  const badgeTopLeftRef = useRef(null);
  const badgeBottomRightRef = useRef(null);

  // 3D Tilt & Specular Glare Handling
  const handleMouseMove = (e) => {
    if (isFlipped || !cardViewportRef.current) return;
    const rect = cardViewportRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 16;

    cardViewportRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    if (cardGlareRef.current) {
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      cardGlareRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0) 70%)`;
    }
  };

  const handleMouseLeave = () => {
    if (isFlipped || !cardViewportRef.current) return;
    cardViewportRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    if (cardGlareRef.current) {
      cardGlareRef.current.style.background = `radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0) 70%)`;
    }
  };

  const handleTouchMove = (e) => {
    if (isFlipped || !cardViewportRef.current || !e.touches || !e.touches[0]) return;
    const touch = e.touches[0];
    const rect = cardViewportRef.current.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 14;

    cardViewportRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const toggleFlip = () => {
    const nextFlipped = !isFlipped;
    setIsFlipped(nextFlipped);
    if (cardViewportRef.current) {
      cardViewportRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    }
  };

  // Badges subtle parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.pageYOffset;
      if (scrollY < 900) {
        if (badgeTopLeftRef.current) {
          badgeTopLeftRef.current.style.transform = `translateY(${scrollY * -0.1}px) rotate(${scrollY * -0.01 - 1}deg)`;
        }
        if (badgeBottomRightRef.current) {
          badgeBottomRightRef.current.style.transform = `translateY(${scrollY * -0.07}px) rotate(${scrollY * 0.01 + 1}deg)`;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        {/* Hero Left Column: Headline and CTAs */}
        <div className="hero-content">

          <h1 className="hero-headline">
            Get More 5-Star <br />
            <span className="text-gradient">Google Reviews</span> With Just One Tap.
          </h1>

          <p className="hero-description">
            Customers tap their phone to your smart NFC card—only 5-star reviews go to Google while 1–3 star feedback is routed privately to you. Exclusive to Procomets in India.
          </p>

          <div className="hero-cta-group">
            <a href="#contact" className="btn btn-primary btn-lg">
              Order Your NFC Card
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="#interactive-simulator" className="btn btn-outline btn-lg">
              Try Live Demo
            </a>
          </div>

          {/* Trust Signals */}
          <div className="hero-trust-badges">
            <div className="trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Zero Monthly Subscriptions</span>
            </div>
            <div className="trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Works with iOS & Android</span>
            </div>
            <div className="trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Waterproof & Durable PVC</span>
            </div>
          </div>
        </div>

        {/* Hero Right Column: 3D Card Interactive Showcase */}
        <div className="hero-visual-wrapper">
          <div className="floating-accent-glow"></div>

          {/* View Switcher */}
          {/* <div className="view-toggle-bar" role="tablist" aria-label="Card view selection">
            <button
              className={`view-toggle-btn ${viewMode === '3d' ? 'active' : ''}`}
              onClick={() => setViewMode('3d')}
              role="tab"
              aria-selected={viewMode === '3d'}
            >
              Interactive 3D Card
            </button>
            <button
              className={`view-toggle-btn ${viewMode === 'photo' ? 'active' : ''}`}
              onClick={() => setViewMode('photo')}
              role="tab"
              aria-selected={viewMode === 'photo'}
            >
              Countertop Photo
            </button>
          </div> */}

          {/* 3D Card Stage */}
          <div
            id="hero-3d-stage"
            className="hero-3d-stage-hook"
            style={{ display: 'block' }}
            aria-label="Google Review NFC Smart Card Showcase"
          >
            <div
              className="card-3d-viewport"
              id="interactive-card-3d"
              ref={cardViewportRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseLeave}
            >
              <div className={`card-3d-inner ${isFlipped ? 'flipped' : ''}`} id="card-inner-mesh">
                {/* Front Face: Vertical Google Review Card Image */}
                <div className="card-face card-front exact-card-front">
                  <img
                    src="/images/google-review-card.webp"
                    alt="Google Review NFC Smart Card - We Would Appreciate Your Google Review"
                    className="exact-card-img"
                    id="hero-card-img"
                    width="468"
                    height="466"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="card-glare" id="card-glare" ref={cardGlareRef}></div>
                </div>

                {/* Back Face: NFC + QR Dual Tech */}
                <div className="card-face card-back exact-card-back">
                  <div className="card-back-badge">NFC + QR DUAL TECH</div>
                  <h3 className="card-back-title">SMART REVIEW STANDEE</h3>
                  <div className="card-back-chip-icon">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M6 18a6 6 0 0 1 0-12"/><path d="M10 20a10 10 0 0 1 0-16"/><path d="M14 22a14 14 0 0 1 0-20"/>
                    </svg>
                  </div>
                  <div className="card-back-instructions">
                    <p>1. Tap smartphone to NFC chip</p>
                    <p>2. Direct review page opens instantly</p>
                    <p>3. Submit 5-star Google review</p>
                  </div>
                  <div className="card-back-footer">
                    <span>PROCOMETS</span> &bull; <span>MODEL: VERT-PRO-V2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Photo Fallback View */}
          {/* <div
            className={`photo-display-container ${viewMode === 'photo' ? 'active' : ''}`}
            id="photo-display-container"
            style={{ display: viewMode === 'photo' ? 'block' : 'none' }}
            aria-label="Studio photo of Google Review Standee"
          >
            <img
              src="/images/google-review-card.webp"
              alt="Google Review Smart NFC Card Standee"
              width="360"
              height="360"
              loading="eager"
              decoding="async"
            />
          </div> */}



          {/* NFC Radar Pulse Waves Behind Card */}
          <div className="nfc-radar-pulse" aria-hidden="true">
            <div className="radar-ring ring-1"></div>
            <div className="radar-ring ring-2"></div>
            <div className="radar-ring ring-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
