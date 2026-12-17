import React, { useEffect, useRef } from 'react';

export default function AmbientBackground() {
  const particlesRef = useRef([]);

  useEffect(() => {
    // Parallax particle drift on scroll
    const onScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      particlesRef.current.forEach((elem) => {
        if (!elem) return;
        const speed = parseFloat(elem.getAttribute('data-parallax')) || 0.2;
        const yOffset = scrollY * speed;
        const rotation = (scrollY * speed * 0.12).toFixed(2);
        elem.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) rotate(${rotation}deg)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="site-ambient-bg" id="site-ambient-bg" aria-hidden="true">
      {/* Subtle Modern Tech Grid Pattern */}
      <div className="ambient-tech-grid" />


    </div>
  );
}
