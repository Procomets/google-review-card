export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-white w-full scroll-mt-24"
      style={{ paddingTop: "80px", paddingBottom: "80px", backgroundColor: "#ffffff" }}
    >
      <div className="site-container max-w-4xl mx-auto px-6">
        <h2
          style={{
            fontSize: "clamp(32px, 4vw, 44px)",
            fontWeight: "800",
            color: "#111827",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: "24px",
          }}
        >
          Contact Us
        </h2>

        <div className="flex flex-col gap-6">
          <p style={{ fontSize: "16px", color: "#4B5563", lineHeight: 1.6, margin: 0 }}>
            Have questions about ordering your Google Review Smart Card or bulk pricing? Reach out to our team directly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            {/* Email */}
            <div>
              <span style={{ display: "block", fontSize: "14px", color: "#6B7280", fontWeight: "400", marginBottom: "6px" }}>
                Email:
              </span>
              <a
                href="mailto:procomets3@gmail.com"
                style={{ fontSize: "16px", fontWeight: "500", color: "#111827", textDecoration: "none" }}
                className="hover:underline"
              >
                procomets3@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div>
              <span style={{ display: "block", fontSize: "14px", color: "#6B7280", fontWeight: "400", marginBottom: "6px" }}>
                Phone:
              </span>
              <p style={{ fontSize: "16px", fontWeight: "500", color: "#111827", lineHeight: 1.5, margin: 0 }}>
                Chennai Office: +91 80151 16201<br />
                Support: +91 97890 07999
              </p>
            </div>

            {/* Office */}
            <div>
              <span style={{ display: "block", fontSize: "14px", color: "#6B7280", fontWeight: "400", marginBottom: "6px" }}>
                Office:
              </span>
              <p style={{ fontSize: "16px", fontWeight: "500", color: "#111827", lineHeight: 1.5, margin: 0 }}>
                Chennai, Tamil Nadu, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
