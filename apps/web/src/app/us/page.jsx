import { ArrowRight, Check } from "lucide-react";
import { useState, useEffect } from "react";

export default function CashBalancePage() {
  const [currentAmount, setCurrentAmount] = useState(1);

  useEffect(() => {
    const targetAmount = 750; // Changed from 1000 to 750
    const duration = 800; // Faster animation - reduced from 2000ms to 800ms
    const steps = 40; // Reduced steps for smoother, faster animation
    const increment = targetAmount / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setCurrentAmount(Math.floor(1 + increment * currentStep));
      } else {
        setCurrentAmount(targetAmount);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Mobile viewport and TikTok browser optimizations */}
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
      />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="format-detection" content="telephone=no" />
      <meta name="theme-color" content="#7ED321" />

      {/* TikTok specific optimizations */}
      <meta name="referrer" content="no-referrer-when-downgrade" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="bytedance-verification-code" content="open-link" />
      <meta property="al:web:should_fallback" content="false" />

      {/* Performance optimizations */}
      <meta name="preload" content="true" />
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      <link rel="dns-prefetch" href="//ucarecdn.com" />
      <link rel="dns-prefetch" href="//uplevelrewarded.com" />

      {/* Preload fonts for faster loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />

      <div className="min-h-screen bg-gradient-to-b from-[#7ED321] to-[#4CAF50] flex items-center justify-center p-3 sm:p-4">
        {/* Main Card - Optimized for mobile */}
        <div className="bg-white rounded-[20px] sm:rounded-[24px] p-6 sm:p-8 max-w-[340px] w-full shadow-2xl mx-auto">
          {/* Cash App Logo */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <img
              src="https://ucarecdn.com/eb7e5cda-b5ee-41c1-a911-2f33dae44644/-/format/auto/"
              alt="Cash App Logo"
              className="w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] rounded-[14px] sm:rounded-[16px] shadow-lg"
              loading="eager"
            />
          </div>

          {/* Title - Mobile optimized */}
          <h1
            className="text-center text-[24px] sm:text-[28px] font-black text-[#1A1A1A] mb-3 leading-tight"
            style={{
              fontFamily:
                "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Cash Balance
          </h1>

          {/* Verification Badge - Touch friendly */}
          <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
            <span className="text-[#666666] text-[13px] sm:text-[14px] font-medium">
              Verified by TikTok
            </span>
            <img
              src="https://ucarecdn.com/ccb2dc3f-e44d-495a-aeb3-31f234e48d1c/-/format/auto/"
              alt="TikTok Verification"
              className="w-[15px] h-[15px] sm:w-[16px] sm:h-[16px]"
              loading="eager"
            />
          </div>

          {/* Amount - Larger for mobile readability */}
          <div className="text-center mb-1">
            <span
              className="text-[48px] sm:text-[56px] font-black text-[#4CAF50] leading-none"
              style={{
                fontFamily:
                  "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
              }}
            >
              ${currentAmount.toLocaleString()}
            </span>
          </div>

          {/* Deposited Text */}
          <p className="text-center text-[#4CAF50] font-semibold text-[16px] sm:text-[18px] mb-6 sm:mb-8 leading-tight">
            deposited to you
          </p>

          {/* Steps - Mobile optimized spacing */}
          <div className="bg-[#F8F9FA] rounded-[14px] sm:rounded-[16px] p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="space-y-[14px] sm:space-y-[18px]">
              <div className="flex items-center gap-3">
                <div className="bg-[#4CAF50] text-white rounded-full w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] flex items-center justify-center text-[11px] sm:text-[12px] font-bold flex-shrink-0">
                  1
                </div>
                <span className="text-[#1A1A1A] font-semibold text-[14px] sm:text-[15px]">
                  Click The Button Below
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#4CAF50] text-white rounded-full w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] flex items-center justify-center text-[11px] sm:text-[12px] font-bold flex-shrink-0">
                  2
                </div>
                <span className="text-[#1A1A1A] font-semibold text-[14px] sm:text-[15px]">
                  Enter Your Email & Info
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#4CAF50] text-white rounded-full w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] flex items-center justify-center text-[11px] sm:text-[12px] font-bold flex-shrink-0">
                  3
                </div>
                <span className="text-[#1A1A1A] font-semibold text-[14px] sm:text-[15px]">
                  <span className="border-b-2 border-[#4CAF50]">
                    Complete Recommended Deals
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#4CAF50] text-white rounded-full w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] flex items-center justify-center text-[11px] sm:text-[12px] font-bold flex-shrink-0">
                  4
                </div>
                <span className="text-[#1A1A1A] font-semibold text-[14px] sm:text-[15px]">
                  Claim Reward & Repeat
                </span>
              </div>
            </div>
          </div>

          {/* CTA Button - Now using anchor tag with href */}
          <a
            href="https://trkfy.org/aff_c?offer_id=1084&aff_id=14375"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-gradient-to-r from-[#4CAF50] to-[#2E7D32] text-white font-black text-[16px] sm:text-[18px] py-[14px] sm:py-[16px] rounded-[14px] sm:rounded-[16px] shadow-lg active:shadow-md transition-all duration-150 active:scale-[0.98] flex items-center justify-center gap-2 mb-4 sm:mb-6 touch-manipulation no-underline"
            style={{ minHeight: "48px" }}
          >
            Get Your $750
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>

          {/* Trustpilot Rating - Mobile friendly */}
          <div className="flex items-center justify-center gap-2 pt-3 sm:pt-4 border-t border-[#E5E7EB]">
            <span className="text-[#333333] text-[12px] sm:text-[13px] font-medium">
              Excellent
            </span>
            <img
              src="https://ucarecdn.com/aa72d579-30a6-46a1-9651-47a3630dafd7/-/format/auto/"
              alt="5 Star Rating"
              className="h-[14px] sm:h-[16px] w-auto"
            />
            <span className="text-[#333333] text-[12px] sm:text-[13px] font-medium flex items-center gap-1">
              <img
                src="https://ucarecdn.com/489df3b6-c5e3-4763-a703-32f5878f6421/-/format/auto/"
                alt="Trustpilot"
                className="w-[13px] h-[13px] sm:w-[14px] sm:h-[14px]"
              />
              Trustpilot
            </span>
          </div>
        </div>
      </div>
    </>
  );
}