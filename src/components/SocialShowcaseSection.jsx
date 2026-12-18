import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Volume2, VolumeX } from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const PROFILE_URL =
  "https://www.instagram.com/procomets?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==";

const PHONE_ITEMS = [
  {
    id: "reel-1",
    label: "Featured Reel",
    videoSrc: "/videos/reel-1.mp4",
    embedUrl: "https://www.instagram.com/reel/DfuSkfkO3oE/embed/",
    offsetClass: "lg:translate-y-4",
    isReel: true,
  },
  {
    id: "profile",
    label: "@procomets",
    imageSrc: "/images/procomets-ig-profile.jpg",
    externalUrl: PROFILE_URL,
    offsetClass: "lg:-translate-y-4 lg:scale-[1.03] z-10",
    isCenter: true,
  },
  {
    id: "reel-2",
    label: "Latest Reel",
    videoSrc: "/videos/reel-2.mp4",
    embedUrl: "https://www.instagram.com/reel/DcgRQWDRYRW/embed/",
    offsetClass: "hidden lg:flex lg:translate-y-4",
    isReel: true,
  },
];

function ReelPlayer({ item }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [useEmbedFallback, setUseEmbedFallback] = useState(false);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  if (useEmbedFallback) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-black">
        <div className="relative h-[544px] w-full overflow-hidden bg-black">
          <iframe
            src={item.embedUrl}
            title={`Instagram ${item.label}`}
            scrolling="no"
            style={{
              position: "absolute",
              top: "-92px",
              left: "50%",
              width: "306px",
              height: "620px",
              marginLeft: "-153px",
              transform: "scale(1.67)",
              transformOrigin: "center top",
              border: 0,
            }}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={toggleMute}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleMute();
        }
      }}
      aria-label={isMuted ? "Unmute video" : "Mute video"}
      className="relative h-full w-full cursor-pointer overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        src={item.videoSrc}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="auto"
        onError={() => setUseEmbedFallback(true)}
        className="h-full w-full object-cover"
      />

      {/* Mute / Unmute Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleMute();
        }}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-5 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-black/85"
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}

function PhoneMockup({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex w-full max-w-[328px] shrink-0 flex-col items-center ${item.offsetClass}`}
    >
      {/* iPhone Hardware Frame */}
      <div
        className={`relative w-full rounded-[44px] bg-[#111111] p-[11px] ${
          item.isCenter
            ? "shadow-[0_32px_70px_rgba(17,17,17,0.28)] ring-1 ring-white/15"
            : "shadow-[0_24px_55px_rgba(17,17,17,0.16)] ring-1 ring-black/10"
        }`}
      >
        {/* Inner Screen (306px x 620px tall iPhone ratio) */}
        <div
          className={`relative flex h-[620px] w-full flex-col overflow-hidden rounded-[34px] ${
            item.isReel ? "bg-black" : "bg-[#0c1014]"
          }`}
        >
          {/* Status Bar + Dynamic Island */}
          <div
            className={`z-20 flex h-10 shrink-0 items-center justify-between px-6 pt-1.5 text-white ${
              item.isReel
                ? "pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 to-transparent"
                : "relative bg-[#0c1014]"
            }`}
          >
            <span className="text-[12px] font-semibold tracking-tight">
              9:41
            </span>

            {/* Dynamic Island */}
            <div className="h-[22px] w-[86px] rounded-full bg-[#18181b] ring-1 ring-white/10" />

            {/* Signal & Battery indicators */}
            <div className="flex items-center gap-1.5">
              <div className="flex items-end gap-[1.5px]">
                <span className="h-1 w-[2px] rounded-full bg-current" />
                <span className="h-1.5 w-[2px] rounded-full bg-current" />
                <span className="h-2 w-[2px] rounded-full bg-current" />
                <span className="h-2.5 w-[2px] rounded-full bg-current" />
              </div>
              <div className="flex h-[10px] w-[18px] items-center rounded-[3px] border border-current p-[1.5px]">
                <div className="h-full w-full rounded-[1px] bg-current" />
              </div>
            </div>
          </div>

          {/* Viewport */}
          {item.isReel ? (
            <div className="relative h-full w-full overflow-hidden bg-black">
              <ReelPlayer item={item} />
            </div>
          ) : (
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open @procomets Instagram profile"
              className="block flex-1 overflow-hidden bg-[#0c1014]"
            >
              <img
                src={item.imageSrc}
                alt="Procomets Solutions Instagram profile"
                className="h-full w-full object-cover object-top"
              />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function SocialShowcaseSection() {
  return (
    <section
      id="social-visibility"
      className="w-full bg-[#f5f5f7] py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Split Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:mb-20 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-700 shadow-sm ring-1 ring-black/5">
              <InstagramIcon className="h-3.5 w-3.5" />
              Social Media Visibility
            </span>
            <h2
              style={{
                fontSize: "clamp(30px, 3vw, 44px)",
                fontWeight: 800,
                color: "#111111",
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                margin: 0,
              }}
            >
              Follow Our Journey on Instagram
            </h2>
          </div>

          <div className="flex max-w-md flex-col items-start gap-4 md:items-end md:text-right">
            <p className="text-sm text-neutral-600 sm:text-base">
              Behind-the-scenes builds, product launches, and digital systems
              shared daily on Instagram.
            </p>
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>@procomets</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </a>
          </div>
        </div>

        {/* Mobile/Tablet: 2 phones (Reel 1 + Profile Image); Desktop (lg+): 3-phone pyramid */}
        <div className="grid grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-7 xl:gap-10">
          {PHONE_ITEMS.map((item, index) => (
            <PhoneMockup key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
