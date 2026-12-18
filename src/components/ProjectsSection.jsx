import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const projects = [
  {
    title: "Perla ERP",
    location: "India",
    category: "Enterprise ERP System",
    image: "/images/project-perla-erp.jpg",
    alt: "Perla ERP enterprise resource planning dashboard on laptop",
  },
  {
    title: "Sri Jothi Moulding Works",
    location: "India",
    category: "Custom Manufacturing ERP",
    image: "/images/project-srijothi-erp.jpg",
    alt: "Sri Jothi Moulding Works manufacturing operations dashboard on laptop",
  },
  {
    title: "Perla ERP",
    location: "India",
    category: "ERP System & Web Platform",
    image: "/images/project-perla-erp-featured.jpg",
    alt: "Perla ERP close-up web platform and analytics showcase on laptop",
    featured: true,
  },
  {
    title: "Zion Metal Works",
    location: "India",
    category: "Business Analytics & ERP",
    image: "/images/analytics-dashboard.png",
    alt: "Zion Metal Works executive analytics and ERP dashboard",
  },
  {
    title: "Procomets Review Card",
    location: "India",
    category: "NFC Smart Tap & SaaS",
    image: "/images/step1-nfc-tap.jpg",
    alt: "Procomets NFC Google Review Card tapped by smartphone on counter",
  },
];

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.6,
  });

  // Image moves slower than the card while scrolling through the viewport
  const imageY = useTransform(smoothProgress, [0, 1], ["-8%", "8%"]);

  const heightClass = project.featured
    ? "md:col-span-2 h-[400px] sm:h-[500px] lg:h-[600px] xl:h-[660px]"
    : "h-[360px] sm:h-[440px] lg:h-[520px] xl:h-[560px]";

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative w-full overflow-hidden rounded-[20px] bg-neutral-900 shadow-sm ${heightClass}`}
    >
      {/* Oversized parallax layer so image moves slower than scroll without exposing edges */}
      <motion.div
        style={{ y: imageY }}
        className="pointer-events-none absolute -top-[18%] left-0 h-[136%] w-full will-change-transform"
      >
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </motion.div>

      {/* Subtle top and bottom gradients for crisp white text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/60"
      />

      {/* Top-left: Project name & location */}
      <div className="absolute left-0 top-0 p-6 sm:p-8 lg:p-9">
        <h3
          className="text-white"
          style={{
            fontSize: "clamp(24px, 2.3vw, 34px)",
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            color: "#ffffff",
            margin: 0,
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: "clamp(20px, 1.9vw, 28px)",
            fontWeight: 400,
            lineHeight: 1.2,
            letterSpacing: "-0.015em",
            color: "rgba(255, 255, 255, 0.92)",
            margin: "2px 0 0 0",
          }}
        >
          {project.location}
        </p>
      </div>

      {/* Bottom-left: Category / scope */}
      <div className="absolute bottom-0 left-0 p-6 sm:p-8 lg:p-9">
        <span
          style={{
            fontSize: "clamp(15px, 1.2vw, 18px)",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: "#ffffff",
          }}
        >
          {project.category}
        </span>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="w-full bg-white py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 text-center md:mb-10">
          <h2
            style={{
              fontSize: "clamp(30px, 2.8vw, 40px)",
              fontWeight: 800,
              color: "#111111",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Our Projects
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={`${project.title}-${index}`} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
