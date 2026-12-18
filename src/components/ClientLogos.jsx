import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import logo1 from '../assets/roling logos/logo 1.svg';
import logo2 from '../assets/roling logos/logo 2.svg';
import logo3 from '../assets/roling logos/logo 3.svg';
import logo4 from '../assets/roling logos/logo 4.svg';
import logo5 from '../assets/roling logos/logo 5.svg';

gsap.registerPlugin(ScrollTrigger);

const LOGOS = [
  { src: logo1, alt: 'Client logo 1' },
  { src: logo2, alt: 'Client logo 2' },
  { src: logo3, alt: 'Client logo 3' },
  { src: logo4, alt: 'Client logo 4' },
  { src: logo5, alt: 'Client logo 5' },
];

export default function ClientLogos() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Scroll scrub animation: moves from left to right based on scroll
      gsap.fromTo(
        trackRef.current,
        { x: '-50%' },
        {
          x: '0%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-white overflow-hidden relative border-t border-b border-gray-50"
      style={{ padding: '72px 0' }}
    >
      <div className="site-container">
        <h3
          className="text-center text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest"
          style={{ marginBottom: '36px' }}
        >
          Trusted by Innovative Companies
        </h3>
      </div>

      {/* Mask container to fade edges */}
      <div
        className="w-full relative"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        }}
      >
        {/* Moving Track */}
        <div
          ref={trackRef}
          className="flex items-center w-max"
          style={{ gap: '80px', padding: '0 16px' }}
        >
          {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((logo, idx) => (
            <div
              key={idx}
              className="flex shrink-0 items-center justify-center select-none"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                className="h-14 w-auto max-w-[200px] object-contain mix-blend-multiply opacity-80 transition-opacity duration-300 hover:opacity-100 sm:h-16 md:h-20 md:max-w-[240px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
