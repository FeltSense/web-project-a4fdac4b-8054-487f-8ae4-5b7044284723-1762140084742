export default function Services() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
  </div>

  {/* Neural network grid pattern */}
  <div className="absolute inset-0 opacity-10" style={{
    backgroundImage: `radial-gradient(circle at 2px 2px, rgb(139, 92, 246) 1px, transparent 0)`,
    backgroundSize: '48px 48px'
  }}></div>

  <div className="container-custom relative z-10">
    {/* Section Header */}
    <div className="text-center mb-20 animate-fade-in-up">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
        <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
        <span className="text-sm font-medium text-purple-300">Our Capabilities</span>
      </div>
      <h2 className="heading-1 mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
        AI Solutions Crafted for Excellence
      </h2>
      <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
        From concept to deployment, we forge intelligent systems that transform your business operations and unlock unprecedented possibilities
      </p>
    </div>

    {/* Services Tabs Navigation */}
    <div className="flex flex-wrap justify-center gap-3 mb-16">
      <button className="group px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold shadow-glow-purple transition-all duration-300 hover:shadow-glow-purple-lg hover:scale-105">
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Custom Models
        </span>
      </button>
      <button className="px-8 py-4 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 font-semibold transition-all duration-300 hover:bg-slate-800 hover:border-purple-500/50 hover:text-white hover:scale-105">
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          AI Integration
        </span>
      </button>
      <button className="px-8 py-4 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 font-semibold transition-all duration-300 hover:bg-slate-800 hover:border-purple-500/50 hover:text-white hover:scale-105">
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          NLP Solutions
        </span>
      </button>
      <button className="px-8 py-4 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 font-semibold transition-all duration-300 hover:bg-slate-800 hover:border-purple-500/50 hover:text-white hover:scale-105">
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Computer Vision
        </span>
      </button>
    </div>

    {/* Active Service Content */}
    <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
      {/* Service Image */}
      <div className="relative group animate-fade-in-left">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
        <div className="relative overflow-hidden rounded-2xl border border-purple-500/20">
          <img 
            src="https://picsum.photos/seed/neuralforge-ai-service-1/800/600" 
            alt="AI engineer working on custom machine learning model development with neural network visualizations"
            className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
          
          {/* Floating stats badge */}
          <div className="absolute bottom-6 left-6 right-6 flex gap-4">
            <div className="flex-1 bg-slate-900/90 backdrop-blur-sm border border-purple-500/30 rounded-xl p-4">
              <div className="text-3xl font-bold text-purple-400 mb-1">98%</div>
              <div className="text-sm text-slate-300">Accuracy Rate</div>
            </div>
            <div className="flex-1 bg-slate-900/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-4">
              <div className="text-3xl font-bold text-cyan-400 mb-1">50+</div>
              <div className="text-sm text-slate-300">Models Deployed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Details */}
      <div className="animate-fade-in-right">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
          <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-sm font-medium text-purple-300">Featured Service</span>
        </div>

        <h3 className="text-4xl font-bold mb-6 text-white">
          Custom AI/ML Model Development
        </h3>
        
        <p className="text-lg text-slate-300 mb-8 leading-relaxed">
          We architect and train bespoke machine learning models tailored to your unique business challenges. From predictive analytics to deep learning systems, our models are built for performance, scalability, and real-world impact.
        </p>

        {/* Key Features */}
        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-1">End-to-End Development</h4>
              <p className="text-slate-400">From data preprocessing to model deployment and monitoring</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-1">Optimized Performance</h4>
              <p className="text-slate-400">Fine-tuned for speed, accuracy, and resource efficiency</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-1">Scalable Architecture</h4>
              <p className="text-slate-400">Built to grow with your data and business needs</p>
            </div>
          </div>
        </div>

        <button className="btn-primary group">
          <span>Explore Custom Models</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>

    {/* Other Services Grid */}
    <div className="grid md:grid-cols-3 gap-8">
      {/* AI Integration Service */}
      <div className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:shadow-glow-purple animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="absolute -inset-px bg-gradient-to-br from-purple-600/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>

          <div className="mb-4 overflow-hidden rounded-xl border border-slate-700/50">
            <img 
              src="https://picsum.photos/seed/neuralforge-ai-service-2/600/400" 
              alt="Business team implementing AI automation and integration solutions in modern office"
              className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
            AI Integration & Automation
          </h3>
          
          <p className="text-slate-400 mb-6 leading-relaxed">
            Seamlessly integrate AI capabilities into your existing systems. We automate workflows, enhance decision-making, and unlock efficiency across your entire tech stack.
          </p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              API & System Integration
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              Workflow Automation
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              Legacy System Modernization
            </li>
          </ul>

          <button className="text-purple-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
            Learn More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* NLP Solutions Service */}
      <div className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-glow-cyan animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="absolute -inset-px bg-gradient-to-br from-cyan-600/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>

          <div className="mb-4 overflow-hidden rounded-xl border border-slate-700/50">
            <img 
              src="https://picsum.photos/seed/neuralforge-ai-service-3/600/400" 
              alt="Natural language processing and text analytics visualization on computer screens"
              className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
            Natural Language Processing
          </h3>
          
          <p className="text-slate-400 mb-6 leading-relaxed">
            Transform text and speech into actionable insights. Our NLP solutions power chatbots, sentiment analysis, document processing, and intelligent search systems.
          </p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              Conversational AI & Chatbots
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              Sentiment & Text Analysis
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              Document Intelligence
            </li>
          </ul>

          <button className="text-cyan-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
            Learn More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Computer Vision Service */}
      <div className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:shadow-glow-purple animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <div className="absolute -inset-px bg-gradient-to-br from-purple-600/20 via-cyan-600/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 via-cyan-500/20 to-purple-600/20 border border-purple-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>

          <div className="mb-4 overflow-hidden rounded-xl border border-slate-700/50">
            <img 
              src="https://picsum.photos/seed/neuralforge-ai-service-4/600/400" 
              alt="Computer vision and image recognition technology analyzing visual data"
              className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
            Computer Vision Applications
          </h3>
          
          <p className="text-slate-400 mb-6 leading-relaxed">
            Give your systems the power to see and understand. From object detection to facial recognition, we build vision AI that processes visual data with human-like perception.
          </p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              Object Detection & Tracking
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              Image Classification & OCR
            </li>
            <li className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              Video Analytics & Monitoring
            </li>
          </ul>

          <button className="text-purple-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
            Learn More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="mt-20 text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
      <div className="inline-block relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 rounded-2xl blur-2xl"></div>
        <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Business with AI?
          </h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our AI solutions can solve your unique challenges and drive measurable results
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="btn-primary">
              <span>Schedule Consultation</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            <button className="btn-secondary">
              <span>View Case Studies</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}