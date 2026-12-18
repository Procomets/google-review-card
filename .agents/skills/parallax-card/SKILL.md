---
name: parallax-card
description: >-
  Create editorial project showcase cards with an image-only scroll parallax
  effect using Framer Motion (useScroll, useSpring, useTransform) and Tailwind CSS.
  Use when the user asks to add a parallax card, a project showcase card, or a
  two-column + full-width featured card grid.
---

# Parallax Card Skill

Build editorial showcase cards where the card frame and overlay typography scroll normally while the background image glides noticeably slower on scroll.

## Layout & Sizing

Use a 2-column grid (`grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6`) inside `max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12`:

- **Standard Card** (half-width in 2-column row):
  `h-[360px] sm:h-[440px] lg:h-[520px] xl:h-[560px]`
- **Large Featured Card** (full-width below the 2-column row):
  `md:col-span-2 h-[400px] sm:h-[500px] lg:h-[600px] xl:h-[660px]`

## Image-Only Scroll Parallax Implementation

1. **Wrap each card** in a component that holds `const cardRef = useRef(null)`.
2. **Track live viewport scroll** with Framer Motion (avoids stale trigger offsets if other sections pin or resize):
   ```jsx
   const { scrollYProgress } = useScroll({
     target: cardRef,
     offset: ["start end", "end start"],
   });

   const smoothProgress = useSpring(scrollYProgress, {
     stiffness: 70,
     damping: 24,
     mass: 0.6,
   });

   const imageY = useTransform(smoothProgress, [0, 1], ["-8%", "8%"]);
   ```
3. **Oversize the parallax layer** inside `overflow-hidden rounded-[20px]` so translating `±14%` never exposes empty edges:
   ```jsx
   <motion.div
     style={{ y: imageY }}
     className="pointer-events-none absolute -top-[18%] left-0 h-[136%] w-full will-change-transform"
   >
     <img
       src={image}
       alt={alt}
       loading="lazy"
       className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
     />
   </motion.div>
   ```
4. **Add overlay typography & contrast scrim**:
   - Gradient scrim: `bg-gradient-to-b from-black/45 via-transparent to-black/55`
   - Top-left (`p-6 sm:p-8 lg:p-9`): Project title (`fontWeight: 500`, `clamp(24px, 2.3vw, 34px)`) and location/subtitle (`fontWeight: 400`, `rgba(255, 255, 255, 0.92)`).
   - Bottom-left (`p-6 sm:p-8 lg:p-9`): Category/scope tag (`fontWeight: 500`, `clamp(15px, 1.2vw, 18px)`).

## Verification

- Run `npm run build` to confirm there are no syntax or bundling errors.
