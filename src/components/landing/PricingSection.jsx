import React, { useState } from 'react';
import { Star, ShieldCheck, RefreshCw, Truck, Award, Lock, Tag } from 'lucide-react';

const UNIT_PRICE = 600;
const MRP_PRICE = 799;

const PRODUCT_IMAGES = [
  {
    src: '/images/google-review-card.webp',
    alt: 'Google Review Smart NFC Card Standee - Front View',
  },
  {
    src: '/images/step1-nfc-tap.jpg',
    alt: 'Customer tapping phone on NFC desk standee',
  },
  {
    src: '/images/step2-instant-form.jpg',
    alt: 'Instant 5-star Google review prompt on smartphone',
  },
  {
    src: '/images/step3-review-success.jpg',
    alt: 'Business owner with 5-star review confirmation',
  },
];

export default function PricingSection({ onSelectPackage }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(50, prev + 1));
  };

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 1 && val <= 100) {
      setQuantity(val);
    } else if (e.target.value === '') {
      setQuantity(1);
    }
  };

  const totalPrice = quantity * UNIT_PRICE;

  const handleBuyNow = () => {
    if (onSelectPackage) {
      onSelectPackage(quantity.toString());
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section-padding pricing-section" id="pricing">
      <div className="container">
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '48px' }}>
          <h2 className="section-title">Order Your Smart Google Review Card</h2>
          <p className="section-subtitle">
            One-time purchase of ₹600 per card with a 1-year warranty covering free replacement of your activation link.
          </p>
        </div>

        {/* Amazon-style Product Listing Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Thumbnail Strip + Main Product Image */}
            <div className="lg:col-span-5 flex flex-col-reverse sm:flex-row gap-4">
              {/* Vertical Thumbnails */}
              <div className="flex sm:flex-col gap-2.5 justify-center sm:justify-start">
                {PRODUCT_IMAGES.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`w-14 h-14 rounded-lg border-2 overflow-hidden bg-gray-50 transition-all shrink-0 ${
                      selectedImage === idx
                        ? 'border-[#007185] ring-2 ring-[#007185]/20'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Product Image */}
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full aspect-square max-w-[380px] bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center p-4 overflow-hidden">
                  <img
                    src={PRODUCT_IMAGES[selectedImage].src}
                    alt={PRODUCT_IMAGES[selectedImage].alt}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                <span className="mt-3 text-xs text-[#007185] font-medium">
                  Select a thumbnail to preview
                </span>
              </div>
            </div>

            {/* Right Column: Amazon-style Product Details */}
            <div className="lg:col-span-7 flex flex-col">
              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold text-[#0F1111] leading-snug">
                Procomets Google Review Smart Standee (NFC + QR Code) — Instant 1-Tap Google Review Card for Shops, Cafes &amp; Businesses
              </h3>

              {/* Store Link */}
              <a
                href="#how-it-works"
                className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline mt-1 w-fit"
              >
                Visit the Procomets Store
              </a>

              {/* Rating & Choice Badge */}
              <div className="flex flex-wrap items-center gap-2 mt-2 text-sm">
                <span className="font-semibold text-[#0F1111]">4.8</span>
                <div className="flex items-center text-[#FFA41C]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFA41C] text-[#FFA41C]" />
                  ))}
                </div>
                <span className="text-[#007185]">(120+ reviews)</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="inline-flex items-center bg-[#232F3E] text-white text-xs font-semibold px-2.5 py-0.5 rounded-sm">
                  Procomets&apos;s <span className="text-[#FF9900] ml-1">Choice</span>
                </span>
                <span className="text-xs text-[#565959]">
                  300+ bought in past month
                </span>
              </div>

              <hr className="my-4 border-gray-200" />

              {/* Price Block */}
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-light text-[#CC0C39]">-25%</span>
                <div className="flex items-start text-[#0F1111]">
                  <span className="text-sm font-medium mt-1">₹</span>
                  <span className="text-3xl font-semibold leading-none">{UNIT_PRICE}</span>
                </div>
                <span className="text-sm text-[#565959]">per card</span>
              </div>

              <div className="text-xs text-[#565959] mt-1">
                M.R.P.: <span className="line-through">₹{MRP_PRICE}</span>
              </div>
              <div className="text-sm text-[#0F1111] mt-1">
                Inclusive of all taxes
              </div>

              {/* Offers / Warranty Cards */}
              <div className="mt-4">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F1111] mb-2">
                  <Tag className="w-4 h-4 text-[#C7511F]" />
                  <span>Warranty &amp; Offers</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="border border-gray-200 rounded-lg p-3 bg-white shadow-xs">
                    <div className="text-xs font-bold text-[#0F1111]">1 Year Warranty</div>
                    <p className="text-xs text-[#565959] mt-1 leading-relaxed">
                      Covers free replacement of your activation link anytime within 1 year.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3 bg-white shadow-xs">
                    <div className="text-xs font-bold text-[#0F1111]">Zero Subscriptions</div>
                    <p className="text-xs text-[#565959] mt-1 leading-relaxed">
                      One-time ₹600 payment per card. No monthly or hidden fees.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3 bg-white shadow-xs">
                    <div className="text-xs font-bold text-[#0F1111]">5-Star Smart Filter (India Exclusive)</div>
                    <p className="text-xs text-[#565959] mt-1 leading-relaxed">
                      Restricts 1–3 star reviews privately and sends only 5-star reviews to Google.
                    </p>
                  </div>
                </div>
              </div>

              {/* Service / Trust Icons Row */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 py-4 my-4 border-y border-gray-200 text-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#007185]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#007185] leading-tight">1 Year Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#007185]">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#007185] leading-tight">Free Link Replacement</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#007185]">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#007185] leading-tight">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#007185]">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#007185] leading-tight">Top Brand</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#007185]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-[#007185] leading-tight">Secure Transaction</span>
                </div>
              </div>

              {/* Quantity & Buy Now Box */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#0F1111]">Quantity:</span>
                  <div className="inline-flex items-center border border-gray-300 rounded-lg bg-white">
                    <button
                      type="button"
                      onClick={handleDecrement}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="px-3 py-1.5 text-gray-700 hover:bg-gray-100 disabled:opacity-40 rounded-l-lg font-semibold"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={quantity}
                      onChange={handleQuantityChange}
                      aria-label="Card quantity"
                      className="w-12 text-center text-sm font-semibold text-[#0F1111] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleIncrement}
                      aria-label="Increase quantity"
                      className="px-3 py-1.5 text-gray-700 hover:bg-gray-100 rounded-r-lg font-semibold"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm text-[#565959]">
                    Total: <strong className="text-[#0F1111]">₹{totalPrice.toLocaleString('en-IN')}</strong>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  id="btn-buy-now"
                  className="bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[#0F1111] font-semibold text-sm px-7 py-3 rounded-full shadow-xs transition-colors cursor-pointer"
                >
                  Buy Now — ₹{totalPrice.toLocaleString('en-IN')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
