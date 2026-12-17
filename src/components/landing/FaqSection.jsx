import { useState } from "react";

const faqs = [
  {
    question: "How does the 5-star review filter work (and is it exclusive to Procomets)?",
    answer: "Yes—this smart filter is exclusively available on Procomets cards in India. When a customer taps or scans, 1–3 star ratings are restricted from going public and routed privately to your dashboard so you can resolve issues directly, while only 5-star reviews are sent to your Google Business Profile."
  },
  {
    question: "How does the Google Review Card work?",
    answer: "Simply tap the card against any NFC-enabled smartphone. It will instantly open a link directly to your Google My Business review page, allowing customers to leave a 5-star review in seconds without typing anything."
  },
  {
    question: "Do my customers need to download an app?",
    answer: "No app is required! The card uses NFC (Near Field Communication) technology, which is built natively into almost all modern iOS and Android smartphones. Just tap and go."
  },
  {
    question: "Is there a monthly subscription fee?",
    answer: "No, there are absolutely no ongoing subscription fees. You pay a one-time price for the card, and it works indefinitely."
  },
  {
    question: "What if a customer's phone doesn't have NFC?",
    answer: "Every card includes a custom QR code on the back. If a customer has an older phone or NFC is turned off, they can simply scan the QR code with their camera to reach your review page."
  },
  {
    question: "How do I set it up for my business?",
    answer: "You don't have to! We pre-program the card with your specific Google My Business link before shipping it. It arrives 100% ready to use out of the box."
  },
  {
    question: "Do you offer bulk discounts for multiple staff members or locations?",
    answer: "Yes! We offer significant discounts for bulk orders. If you have a large team, multiple salespeople, or several franchise locations, reach out to us via the contact form for a custom quote."
  },
  {
    question: "How long does shipping take?",
    answer: "Orders are typically processed and programmed within 1-2 business days. Standard shipping takes 3-5 business days depending on your location."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(1);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      className="relative w-full bg-white scroll-mt-24 transition-colors duration-300 flex flex-col items-center justify-center overflow-hidden"
      style={{ paddingTop: "80px", paddingBottom: "100px" }}
    >
      {/* Soft Ambient Gradient Backdrop (matching Home Page aesthetics) */}
      <div 
        className="absolute inset-0 pointer-events-none z-0" 
        aria-hidden="true"
      >
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full blur-[90px]"
          style={{
            background: "radial-gradient(circle, rgba(216, 255, 0, 0.08) 0%, rgba(216, 255, 0, 0.02) 55%, transparent 75%)"
          }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 75% 55% at 50% 50%, rgba(216, 255, 0, 0.04) 0%, transparent 70%)"
          }}
        />
      </div>

      <div className="relative z-10 site-container w-full flex flex-col items-center justify-center">
        <div 
          className="w-full flex flex-col items-center justify-center"
          style={{ maxWidth: "1080px", margin: "0 auto" }}
        >
          
          {/* Centered Section Header */}
          <h2 
            className="w-full font-bold text-[#111111] tracking-tight text-center"
            style={{ 
              fontSize: "clamp(24px, 3.2vw, 34px)", 
              marginBottom: "36px", 
              lineHeight: "1.2",
              textAlign: "center"
            }}
          >
            Frequently Asked Questions
          </h2>

          {/* Centered Cards Stack (Wider Container) */}
          <div 
            className="w-full flex flex-col items-center"
            style={{ gap: "12px", maxWidth: "1080px", margin: "0 auto" }}
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div 
                  key={index} 
                  className="w-full rounded-xl cursor-pointer select-none transition-all duration-200"
                  style={{
                    backgroundColor: isOpen ? "rgba(237, 237, 242, 0.9)" : "rgba(244, 245, 247, 0.8)",
                    backdropFilter: "blur(8px)",
                    padding: "16px 24px",
                    boxShadow: isOpen ? "0 4px 16px rgba(0,0,0,0.03)" : "none",
                    border: isOpen ? "1px solid rgba(0,0,0,0.08)" : "1px solid rgba(0,0,0,0.04)"
                  }}
                  onClick={() => toggleFAQ(index)}
                  onMouseEnter={(e) => {
                    if (!isOpen) e.currentTarget.style.backgroundColor = "rgba(234, 235, 240, 0.95)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isOpen) e.currentTarget.style.backgroundColor = "rgba(244, 245, 247, 0.8)";
                  }}
                >
                  {/* Question Header */}
                  <div className="flex items-center justify-between gap-4 w-full">
                    <h3 
                      className="font-semibold text-[#111111] leading-snug text-left"
                      style={{ fontSize: "15.5px" }}
                    >
                      {faq.question}
                    </h3>

                    {/* Minimal Icon (+ / x) */}
                    <div 
                      className="text-[#333333] shrink-0 flex items-center justify-center rounded-md transition-transform duration-300"
                      style={{ width: "24px", height: "24px" }}
                    >
                      {isOpen ? (
                        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                        </svg>
                      ) : (
                        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Accordion Answer */}
                  <div 
                    className={`grid transition-all duration-300 ease-in-out w-full ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                    style={{
                      marginTop: isOpen ? "12px" : "0px",
                      paddingTop: isOpen ? "12px" : "0px",
                      borderTop: isOpen ? "1px solid rgba(0,0,0,0.06)" : "none"
                    }}
                  >
                    <div className="overflow-hidden w-full">
                      <p 
                        className="text-[#444444] font-normal text-left"
                        style={{ fontSize: "14px", lineHeight: "1.6" }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
