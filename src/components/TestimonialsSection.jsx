import { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Procomets Solutions transformed our operations with a smart, reliable ERP built around our business. It has made our processes faster, simpler, and more efficient.",
    name: "Aanantha Krishnan",
    role: "CEO of Sri Jothi Moulding Works",
    avatar: "https://media.licdn.com/dms/image/v2/D5603AQE4R1Z-8gfySw/profile-displayphoto-crop_800_800/B56Z.iI0i0JgAI-/0/1785131649906?e=1788393600&v=beta&t=tUs7DpQrevwW1mtt_6K_ccfnONYrrmb1Tp_AU8fi1Ac"
  },
  {
    quote: "Working with Procomets felt like having an internal team rather than an external agency. They were proactive, detail-oriented, and genuinely invested in our outcome.",
    name: "Daniel Morgan",
    role: "Product Director at TechPulse",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "Their ability to listen, challenge assumptions, and translate complex ideas into a clean digital system made a real difference for our brand.",
    name: "Elena Rossi",
    role: "Managing Partner at FR Capital",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "A rare mix of strategic thinking and flawless technical execution. They elevated our entire platform faster than we thought possible.",
    name: "Michael Turner",
    role: "VP of Engineering at Radius Systems",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  }
];

export default function TestimonialsSection() {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileScrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMobileScroll = () => {
    if (!mobileScrollRef.current) return;
    const container = mobileScrollRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.scrollWidth / testimonials.length;
    const newIndex = Math.round(scrollLeft / cardWidth);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < testimonials.length) {
      setActiveIndex(newIndex);
    }
  };

  const scrollToCard = (idx) => {
    if (!mobileScrollRef.current) return;
    const container = mobileScrollRef.current;
    const card = container.children[idx];
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  return (
    <section ref={containerRef} className="bg-white">
          
      <div 
        className="block overflow-hidden px-6 sm:px-10 md:px-16 lg:px-24" 
        style={{ 
          paddingTop: "64px",
          paddingBottom: "64px",
          backgroundColor: "#ffffff", 
          borderTop: "1px solid #F3F4F6",
          width: "100%" 
        }}
      >
        <div style={{ padding: "0 20px", marginBottom: "32px", textAlign: "center" }}>
          <h2 
            style={{ 
              fontSize: "36px", 
              fontWeight: 800, 
              color: "#111111", 
              letterSpacing: "-0.03em",
              margin: 0
            }}
          >
            Testimonials
          </h2>
        </div>

        {/* Horizontal Swipeable Carousel */}
        <div 
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="cards-carousel overflow-x-auto snap-x snap-mandatory"
          style={{ 
            display: "flex",
            gap: "16px",
            padding: "0 24px 16px 24px",
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
            width: "100%"
          }}
        >
          {testimonials.map((test, index) => (
            <div 
              key={index}
              className="snap-center shrink-0 w-[85vw] md:w-[calc(50%-8px)]"
              style={{
                minWidth: "280px",
                maxWidth: "100%", // Let tailwind class handle the width on desktop, cap on mobile
                backgroundColor: "#f4f5f7",
                padding: "24px 20px",
                minHeight: "260px",
                borderRadius: "16px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: "1px solid rgba(0, 0, 0, 0.05)",
                boxShadow: "0 6px 20px rgba(0, 0, 0, 0.05)",
              }}
            >
              <div>
                {/* Brand Primary Accent Quote Badge (#D8FF00) */}
                <div 
                  style={{ 
                    width: "32px", 
                    height: "32px", 
                    borderRadius: "8px", 
                    color: "#151515", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    marginBottom: "16px",
                    flexShrink: 0
                  }}
                >
                  <svg width="15" height="13" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 24V14.4C0 6.4 4.8 1.6 12 0L13.6 3.2C8.8 4.4 6.4 7.2 6.4 11.2H12V24H0ZM16 24V14.4C16 6.4 20.8 1.6 28 0L29.6 3.2C24.8 4.4 22.4 7.2 22.4 11.2H28V24H16Z" fill="currentColor"/>
                  </svg>
                </div>

                {/* Quote Text */}
                <p 
                  style={{ 
                    color: "#1a1a1a", 
                    fontWeight: 600, 
                    fontSize: "15px", 
                    lineHeight: "1.6", 
                    margin: "0 0 20px 0" 
                  }}
                >
                  "{test.quote}"
                </p>
              </div>

              {/* Author Profile Footer */}
              <div 
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "12px", 
                  marginTop: "auto", 
                  paddingTop: "8px" 
                }}
              >
                <img 
                  src={test.avatar} 
                  alt={test.name} 
                  style={{ 
                    width: "40px", 
                    height: "40px", 
                    borderRadius: "9999px", 
                    objectFit: "cover", 
                    flexShrink: 0, 
                    border: "1px solid rgba(0,0,0,0.1)" 
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                  <h4 
                    style={{ 
                      fontWeight: 600, 
                      color: "#111111", 
                      lineHeight: 1.25, 
                      fontSize: "14.5px",
                      margin: 0
                    }}
                  >
                    {test.name}
                  </h4>
                  <p 
                    style={{ 
                      color: "#777777", 
                      fontWeight: 400, 
                      fontSize: "12px", 
                      margin: "2px 0 0 0" 
                    }}
                  >
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginTop: "24px" }}>
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToCard(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
              style={{
                width: activeIndex === idx ? "24px" : "8px",
                height: "8px",
                backgroundColor: activeIndex === idx ? "#111111" : "#D1D5DB",
                border: "none",
                borderRadius: "9999px",
                padding: 0,
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
