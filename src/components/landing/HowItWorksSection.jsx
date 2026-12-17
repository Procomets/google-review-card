import React from 'react';
import TapSimulator from './TapSimulator';

const STEPS = [
  {
    number: 1,
    image: '/images/step1-nfc-tap.jpg',
    alt: 'Customer holding a smartphone near a minimalist NFC desk standee',
    title: 'Tap or Scan',
    description:
      'Customers tap their phone on the card or scan the QR code.',
  },
  {
    number: 2,
    image: '/images/step2-instant-form.jpg',
    alt: 'Smartphone displaying a clean 5-star review prompt on a stone desk',
    title: 'Review Page Opens',
    description:
      'Your Google review page opens instantly—no searching needed.',
  },
  {
    number: 3,
    image: '/images/step3-review-success.jpg',
    alt: 'Smiling business owner behind a bright counter with a 5-star review confirmation',
    title: 'Leave a Review',
    description:
      'They rate their experience and post a review in seconds.',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="section-padding how-it-works-section" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Three simple steps to turn happy customers into Google reviews.
          </p>
        </div>

        <div className="steps-grid" id="steps-container">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="step-card"
              data-step={step.number}
              id={`step-card-${step.number}`}
            >
              <div className="step-number-badge">{step.number}</div>

              <div className="step-media-box">
                <img
                  src={step.image}
                  alt={step.alt}
                  className="step-media-img"
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="200"
                />
              </div>

              <div className="step-content-box">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <TapSimulator />
      </div>
    </section>
  );
}
