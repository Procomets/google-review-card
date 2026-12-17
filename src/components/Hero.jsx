import { motion } from 'framer-motion';
import Button from './Button';
import ServiceCards from './ServiceCards';

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
};

export default function Hero() {
  return (
    <section 
      className="relative w-full flex flex-col items-center pt-48 pb-16" 
      style={{ paddingTop: '100px' }}
      id="hero"
    >
      {/* ─── Content Container ─── */}
      <div className="site-container relative z-20 flex flex-col items-center text-center">
        <div className="w-full max-w-[860px] flex flex-col items-center text-center">

          {/* ─── H1 ─── */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-center w-full text-3xl sm:text-4xl md:text-[44.8px] font-bold tracking-tight mx-auto text-text-primary"
            style={{ 
              fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
              lineHeight: '1.15' 
            }}
          >
            Custom ERP, AI Automation & Software <br className="hidden md:block" />
            Development for Businesses Scaling <br className="hidden md:block" />
            Beyond Manual Processes
          </motion.h1>

          {/* ─── H2 / Services List ─── */}
          <motion.h2
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-center w-full mt-6 md:mt-8 text-[#666666] text-[15px] sm:text-[16px] font-medium leading-[1.7]"
            style={{ fontFamily: '"Inter", system-ui, -apple-system, sans-serif' }}
          >
            Procomets builds business-specific ERP systems, AI automation, websites, mobile apps, and data dashboards <br className="hidden md:block" />
            for companies that need software built around how they actually operate, not a template they have to adapt to.
          </motion.h2>

          {/* ─── CTA Button ─── */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{ marginTop: '32px' }}
          >
            <Button
              variant="shiny"
              href="/#contact"
              className="text-sm px-8 py-3 shadow-2xl"
            >
              Get a Free Project Estimate
            </Button>
          </motion.div>
        </div>
      </div>

      {/* ─── Service Cards (Full Width) ─── */}
      <div className="mt-0 md:mt-0 w-full" style={{ overflow: 'visible' }}>
        <ServiceCards />
      </div>
    </section>
  );
}

