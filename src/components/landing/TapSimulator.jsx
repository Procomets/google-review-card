import React, { useState } from 'react';

export default function TapSimulator() {
  const [phoneState, setPhoneState] = useState('idle'); // 'idle' or 'active'
  const [selectedRating, setSelectedRating] = useState(5);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [phoneBouncing, setPhoneBouncing] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  const handleTapSimulation = () => {
    setPhoneBouncing(true);
    setTimeout(() => {
      setPhoneBouncing(false);
      setPhoneState('active');
    }, 300);
  };

  const handlePostReview = () => {
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setPhoneState('idle');
    setIsSubmitted(false);
    setSelectedRating(5);
    setFeedbackText('');
  };

  return (
    <div className="simulator-container" id="interactive-simulator">
      <div className="sim-info">
        <h3>Test The Tap Experience Right Now</h3>
        <p>
          Experience firsthand what your customers will see on their smartphone screen when they tap your smart review card.
        </p>
        <ul className="sim-features-list">
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Direct deep-link to Google Review dialogue
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Pre-selects 5 stars to maximize customer convenience
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Compatible with all modern iPhones and Android devices
          </li>
        </ul>
        <button
          className="btn btn-outline"
          id="btn-trigger-tap"
          onClick={handleTapSimulation}
        >
          Simulate Card Tap
        </button>
      </div>

      <div className="sim-interactive-area">
        <div
          className="mockup-phone"
          id="sim-phone"
          style={{
            transform: phoneBouncing ? 'scale(0.96)' : 'scale(1)',
            transition: 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        >
          <div className="phone-notch"></div>

          <div className="phone-screen" id="sim-screen">
            {/* Idle State: NFC Detection Zone */}
            {phoneState === 'idle' && (
              <div className="phone-state-idle" id="sim-state-idle" style={{ display: 'flex' }}>
                <button
                  className="nfc-tap-target-btn"
                  id="sim-tap-icon-btn"
                  onClick={handleTapSimulation}
                  title="Tap to simulate NFC card reading"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                    <path d="M8.5 15.5a6 6 0 0 1 7 0"></path>
                    <path d="M12 18.5a1.5 1.5 0 0 1 0-3 1.5 1.5 0 0 1 0 3z"></path>
                  </svg>
                </button>
                <span className="sim-idle-text">Tap The Card Here</span>
                <span className="sim-idle-sub">Click icon to simulate NFC detection</span>
              </div>
            )}

            {/* Active State: Official Google Review Dialog Mockup */}
            {phoneState === 'active' && (
              <div className="phone-state-active" id="sim-state-active" style={{ display: 'flex' }}>
                <div className="google-review-header">
                  <svg viewBox="0 0 24 24" width="24" height="24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.94H1.27v3.15C3.26 21.36 7.35 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.26c-.25-.72-.38-1.49-.38-2.26s.13-1.54.38-2.26V6.59H1.27C.46 8.21 0 10.05 0 12s.46 3.79 1.27 5.41l4.01-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.27 6.59l4.01 3.15c.95-2.84 3.6-4.99 6.72-4.99z"/>
                  </svg>
                  <div>
                    <div className="business-name-sim">Your Business Name</div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Post publicly to Google</div>
                  </div>
                </div>

                <div style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 600, color: '#1e293b' }}>
                  Rate your experience
                </div>

                <div className="interactive-stars-row" id="sim-star-container">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className={`sim-star-btn ${star <= selectedRating ? 'rated' : ''}`}
                      onClick={() => setSelectedRating(star)}
                      aria-label={`${star} star`}
                    >
                      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    </button>
                  ))}
                </div>

                <textarea
                  className="sim-feedback-input"
                  placeholder="Share details of your own experience... (optional)"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                />

                <button
                  className="sim-submit-btn"
                  id="sim-post-btn"
                  onClick={handlePostReview}
                  disabled={isSubmitted}
                  style={isSubmitted ? { backgroundColor: '#10b981' } : {}}
                >
                  {isSubmitted ? 'Review Submitted!' : 'Post Review'}
                </button>

                {isSubmitted && (
                  <div className="sim-success-toast" id="sim-success-toast" style={{ display: 'block' }}>
                    🎉 5-Star Review Published!
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <button className="reset-sim-btn" id="btn-reset-sim" onClick={handleReset}>
          Reset Simulator
        </button>
      </div>
    </div>
  );
}
