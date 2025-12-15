export default function PreLandingPage() {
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

      {/* Performance optimizations */}
      <meta name="preload" content="true" />
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      <link rel="dns-prefetch" href="//ucarecdn.com" />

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
          {/* Question - Mobile optimized */}
          <h1
            className="text-center text-[26px] sm:text-[32px] font-black text-[#1A1A1A] mb-8 sm:mb-12 leading-tight"
            style={{
              fontFamily:
                "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Where do you live?
          </h1>

          {/* Country Selection Buttons */}
          <div className="space-y-4">
            {/* US Button */}
            <button
              onClick={() => (window.location.href = "/us")}
              className="w-full bg-gradient-to-r from-[#4CAF50] to-[#2E7D32] text-white font-black text-[18px] sm:text-[20px] py-[16px] sm:py-[18px] rounded-[16px] sm:rounded-[18px] shadow-lg active:shadow-md transition-all duration-150 active:scale-[0.98] touch-manipulation"
              style={{ minHeight: "56px" }}
            >
              🇺🇸 United States
            </button>

            {/* UK Button */}
            <button
              onClick={() => (window.location.href = "/us")}
              className="w-full bg-gradient-to-r from-[#4CAF50] to-[#2E7D32] text-white font-black text-[18px] sm:text-[20px] py-[16px] sm:py-[18px] rounded-[16px] sm:rounded-[18px] shadow-lg active:shadow-md transition-all duration-150 active:scale-[0.98] touch-manipulation"
              style={{ minHeight: "56px" }}
            >
              🇬🇧 United Kingdom
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
