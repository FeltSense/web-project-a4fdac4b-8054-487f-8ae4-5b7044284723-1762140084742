export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0118] via-[#1a0b2e] to-[#16213e] relative overflow-hidden">
  {/* Animated Neural Network Background */}
  <div className="absolute inset-0 opacity-20">
    <div className="absolute top-20 left-10 w-64 h-64 bg-[#7C3AED] rounded-full filter blur-[100px] animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#06B6D4] rounded-full filter blur-[120px] animate-pulse" style={{animationDelay: '1s'}}></div>
    <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-[#EC4899] rounded-full filter blur-[100px] animate-pulse" style={{animationDelay: '2s'}}></div>
  </div>

  {/* Grid Pattern Overlay */}
  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
    {/* Header Section */}
    <div className="text-center mb-16 space-y-6">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#7C3AED]/20 to-[#06B6D4]/20 border border-[#7C3AED]/30 rounded-full backdrop-blur-sm">
        <div className="w-2 h-2 bg-[#06B6D4] rounded-full animate-pulse"></div>
        <span className="text-[#06B6D4] text-sm font-medium">AI-Powered Solutions</span>
      </div>
      
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
        <span className="bg-gradient-to-r from-white via-[#06B6D4] to-[#7C3AED] bg-clip-text text-transparent">
          Transform Your Business
        </span>
        <br />
        <span className="text-white">with Neural Intelligence</span>
      </h1>
      
      <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
        Get your complete AI-powered website with cutting-edge machine learning capabilities. 
        One payment, lifetime access to enterprise-grade AI solutions.
      </p>
    </div>

    {/* Pricing Card */}
    <div className="max-w-2xl mx-auto">
      <div className="relative group">
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#06B6D4] rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
        
        {/* Main Card */}
        <div className="relative bg-gradient-to-br from-[#1a0b2e]/90 to-[#16213e]/90 backdrop-blur-xl border border-[#7C3AED]/30 rounded-2xl p-8 sm:p-12 shadow-2xl">
          {/* Popular Badge */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-6 py-2 rounded-full shadow-lg">
              <span className="text-white font-bold text-sm tracking-wide">⚡ MOST POPULAR</span>
            </div>
          </div>

          {/* Plan Name */}
          <div className="text-center mb-8 mt-4">
            <h2 className="text-3xl font-bold text-white mb-2">NeuralForge Complete</h2>
            <p className="text-gray-400">Everything you need to harness AI power</p>
          </div>

          {/* Price */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-6xl sm:text-7xl font-bold bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] bg-clip-text text-transparent">
                $29
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-400">
              <span className="text-lg">One-time payment</span>
              <span className="px-3 py-1 bg-[#7C3AED]/20 border border-[#7C3AED]/30 rounded-full text-[#06B6D4] text-sm font-medium">
                Lifetime Access
              </span>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4 mb-10">
            <div className="flex items-start gap-4 group/item">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">Custom AI/ML Model Development</p>
                <p className="text-gray-400 text-sm mt-1">Tailored neural networks designed specifically for your business needs</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group/item">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">AI Integration & Automation</p>
                <p className="text-gray-400 text-sm mt-1">Seamlessly integrate intelligent automation into your existing workflows</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group/item">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">Natural Language Processing Solutions</p>
                <p className="text-gray-400 text-sm mt-1">Advanced NLP for chatbots, sentiment analysis, and text understanding</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group/item">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">Computer Vision Applications</p>
                <p className="text-gray-400 text-sm mt-1">Image recognition, object detection, and visual intelligence systems</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group/item">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">Predictive Analytics & Data Science</p>
                <p className="text-gray-400 text-sm mt-1">Transform raw data into actionable insights with ML-powered forecasting</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group/item">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">AI Strategy Consulting</p>
                <p className="text-gray-400 text-sm mt-1">Expert guidance on implementing AI solutions for maximum business impact</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=a4fdac4b-8054-487f-8ae4-5b7044284723'}
            className="w-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white px-8 py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-[#7C3AED]/50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group/btn"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>Get Started - $29</span>
              <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#EC4899] to-[#7C3AED] opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
          </button>

          {/* Trust Badges */}
          <div className="mt-8 pt-8 border-t border-[#7C3AED]/20">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Instant Access</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Lifetime Updates</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust Section */}
      <div className="mt-12 text-center">
        <p className="text-gray-400 mb-4">Trusted by innovative companies worldwide</p>
        <div className="flex items-center justify-center gap-8 opacity-50">
          <div className="w-24 h-8 bg-gradient-to-r from-[#7C3AED]/20 to-[#06B6D4]/20 rounded"></div>
          <div className="w-24 h-8 bg-gradient-to-r from-[#06B6D4]/20 to-[#EC4899]/20 rounded"></div>
          <div className="w-24 h-8 bg-gradient-to-r from-[#EC4899]/20 to-[#7C3AED]/20 rounded"></div>
        </div>
      </div>
    </div>
  </div>
</div>
  );
}