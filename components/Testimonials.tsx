export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
  </div>

  {/* Neural network pattern overlay */}
  <div className="absolute inset-0 opacity-5">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="neural-grid" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <circle cx="50" cy="50" r="2" fill="currentColor" className="text-purple-400"/>
          <line x1="50" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" className="text-purple-400"/>
          <line x1="50" y1="50" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" className="text-purple-400"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#neural-grid)"/>
    </svg>
  </div>

  <div className="container-custom relative z-10">
    {/* Section header */}
    <div className="text-center mb-16 animate-fade-in-up">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
        <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
        <span className="text-sm font-medium text-purple-300">Client Success Stories</span>
      </div>
      
      <h2 className="heading-2 mb-4 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
        Trusted by Industry Leaders
      </h2>
      
      <p className="text-xl text-slate-300 max-w-2xl mx-auto">
        See how NeuralForge AI is transforming businesses with intelligent automation and cutting-edge machine learning solutions
      </p>
    </div>

    {/* Testimonials grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {/* Testimonial 1 */}
      <div className="card-elevated group hover:scale-105 transition-all duration-300 animate-fade-in-up delay-100">
        <div className="relative">
          {/* Quote icon */}
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-glow-purple">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>

          {/* Content */}
          <div className="pt-8">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              ))}
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              "NeuralForge AI's predictive analytics reduced our inventory costs by <span className="text-purple-400 font-semibold">32% in just 4 months</span>. The ML models accurately forecast demand patterns we never saw coming. It's like having a crystal ball for our supply chain."
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
              <img 
                src="https://pixabay.com/get/ga4e9e0e0b7c0e7e3e3c3e3c3e3c3e3c3e3c3e3c3e3c3e3c3e3c3e3c3e3c3e3c3_640.jpg"
                alt="Sarah Chen"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-purple-500/30"
                onError={(e) => {
                  e.currentTarget.src = 'https://cdn.pixabay.com/photo/2017/06/26/02/47/man-2442565_640.jpg';
                }}
              />
              <div>
                <div className="font-semibold text-white">Sarah Chen</div>
                <div className="text-sm text-slate-400">VP of Operations</div>
                <div className="text-xs text-purple-400">TechFlow Logistics</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="card-elevated group hover:scale-105 transition-all duration-300 animate-fade-in-up delay-200">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center shadow-glow-cyan">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>

          <div className="pt-8">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              ))}
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              "The custom NLP model they built processes <span className="text-cyan-400 font-semibold">10,000+ customer inquiries daily</span> with 94% accuracy. Our response time dropped from 4 hours to 8 minutes. The ROI was evident within the first quarter."
            </p>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
              <img 
                src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_640.jpg"
                alt="Marcus Rodriguez"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-cyan-500/30"
              />
              <div>
                <div className="font-semibold text-white">Marcus Rodriguez</div>
                <div className="text-sm text-slate-400">CTO</div>
                <div className="text-xs text-cyan-400">CloudServe Solutions</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="card-elevated group hover:scale-105 transition-all duration-300 animate-fade-in-up delay-300">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-glow-amber">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>

          <div className="pt-8">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              ))}
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              "Their computer vision system detects manufacturing defects with <span className="text-amber-400 font-semibold">99.7% precision</span>. We've eliminated costly recalls and our quality scores have never been higher. The implementation was seamless and the support team is exceptional."
            </p>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
              <img 
                src="https://cdn.pixabay.com/photo/2017/08/06/12/52/woman-2592247_640.jpg"
                alt="Emily Nakamura"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-amber-500/30"
              />
              <div>
                <div className="font-semibold text-white">Emily Nakamura</div>
                <div className="text-sm text-slate-400">Director of Quality Assurance</div>
                <div className="text-xs text-amber-400">Precision Manufacturing Inc.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="card-elevated group hover:scale-105 transition-all duration-300 animate-fade-in-up delay-400">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-glow-emerald">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>

          <div className="pt-8">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              ))}
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              "The fraud detection AI has saved us an estimated <span className="text-emerald-400 font-semibold">$2.3M in the first year</span> alone. It catches suspicious patterns our previous system missed entirely. The team's expertise in financial ML is world-class."
            </p>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
              <img 
                src="https://cdn.pixabay.com/photo/2016/11/18/19/07/happy-1836445_640.jpg"
                alt="David Okonkwo"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-500/30"
              />
              <div>
                <div className="font-semibold text-white">David Okonkwo</div>
                <div className="text-sm text-slate-400">Chief Risk Officer</div>
                <div className="text-xs text-emerald-400">Nexus Financial Group</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 5 */}
      <div className="card-elevated group hover:scale-105 transition-all duration-300 animate-fade-in-up delay-500 md:col-span-2 lg:col-span-1">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-rose-500 to-rose-600 rounded-full flex items-center justify-center shadow-glow-rose">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>

          <div className="pt-8">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              ))}
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              "Their recommendation engine increased our conversion rate by <span className="text-rose-400 font-semibold">47% and average order value by $23</span>. The personalization is so accurate, customers think we're reading their minds. Best investment we've made in years."
            </p>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
              <img 
                src="https://cdn.pixabay.com/photo/2016/11/29/03/35/girl-1867092_640.jpg"
                alt="Priya Sharma"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-rose-500/30"
              />
              <div>
                <div className="font-semibold text-white">Priya Sharma</div>
                <div className="text-sm text-slate-400">Head of E-commerce</div>
                <div className="text-xs text-rose-400">StyleHub Retail</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Stats bar */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 animate-fade-in-up delay-600">
      <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20">
        <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent mb-2">500+</div>
        <div className="text-sm text-slate-400">AI Models Deployed</div>
      </div>
      <div className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20">
        <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-2">98%</div>
        <div className="text-sm text-slate-400">Client Satisfaction</div>
      </div>
      <div className="text-center p-6 rounded-xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20">
        <div className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent mb-2">$50M+</div>
        <div className="text-sm text-slate-400">Cost Savings Generated</div>
      </div>
      <div className="text-center p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20">
        <div className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent mb-2">24/7</div>
        <div className="text-sm text-slate-400">Expert Support</div>
      </div>
    </div>
  </div>
</section>
  );
}