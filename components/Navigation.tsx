'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-neural-dark via-neural-darker to-neural-dark border-b border-neural-accent/20 backdrop-blur-lg">
  {/* Neural Network Background Pattern */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-0 left-1/4 w-64 h-64 bg-neural-electric rounded-full blur-3xl"></div>
    <div className="absolute top-0 right-1/4 w-64 h-64 bg-neural-accent rounded-full blur-3xl"></div>
  </div>

  <div className="container-custom relative">
    <div className="flex items-center justify-between h-20">
      {/* Logo Section */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative">
          {/* Animated Neural Node */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neural-electric via-neural-accent to-neural-forge rotate-45 flex items-center justify-center shadow-glow-accent transition-all duration-300 group-hover:rotate-[225deg] group-hover:shadow-glow-electric">
            <div className="w-8 h-8 rounded-md bg-neural-darker -rotate-45 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-neural-electric animate-pulse"></div>
            </div>
          </div>
          {/* Pulse Ring */}
          <div className="absolute inset-0 rounded-lg border-2 border-neural-electric/30 animate-ping"></div>
        </div>
        <div>
          <span className="text-2xl font-display font-bold bg-gradient-to-r from-neural-light via-neural-electric to-neural-accent bg-clip-text text-transparent">
            NeuralForge
          </span>
          <span className="text-2xl font-display font-bold text-neural-accent ml-1">AI</span>
          <div className="text-xs text-neural-muted font-mono tracking-wider">Neural Intelligence Platform</div>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-8">
        {/* Main Nav Links */}
        <div className="flex items-center gap-1">
          <Link 
            href="/" 
            className="px-4 py-2 text-neural-light hover:text-neural-electric transition-all duration-300 relative group"
          >
            <span className="relative z-10">Home</span>
            <div className="absolute inset-0 bg-neural-accent/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></div>
          </Link>
          
          <Link 
            href="/about" 
            className="px-4 py-2 text-neural-light hover:text-neural-electric transition-all duration-300 relative group"
          >
            <span className="relative z-10">About</span>
            <div className="absolute inset-0 bg-neural-accent/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></div>
          </Link>

          {/* Services Mega Menu Trigger */}
          <div className="relative group">
            <Link 
              href="/services" 
              className="px-4 py-2 text-neural-light hover:text-neural-electric transition-all duration-300 relative flex items-center gap-2"
            >
              <span className="relative z-10">Services</span>
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              <div className="absolute inset-0 bg-neural-accent/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            </Link>

            {/* Mega Menu Dropdown */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-neural-darker border border-neural-accent/20 rounded-2xl shadow-2xl p-8 w-[800px] backdrop-blur-xl">
                {/* Decorative Top Border */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-neural-electric to-transparent"></div>
                
                <div className="grid grid-cols-3 gap-6">
                  {/* AI Development */}
                  <div className="group/item">
                    <div className="p-4 rounded-xl bg-neural-dark/50 border border-neural-accent/10 hover:border-neural-electric/30 transition-all duration-300 hover:shadow-glow-accent">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neural-electric/20 to-neural-accent/20 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-neural-electric" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <h3 className="text-neural-light font-semibold mb-2">AI Development</h3>
                      <p className="text-sm text-neural-muted mb-3">Custom neural networks and machine learning solutions</p>
                      <Link href="/services#ai-development" className="text-sm text-neural-electric hover:text-neural-accent transition-colors inline-flex items-center gap-1">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* Model Training */}
                  <div className="group/item">
                    <div className="p-4 rounded-xl bg-neural-dark/50 border border-neural-accent/10 hover:border-neural-electric/30 transition-all duration-300 hover:shadow-glow-accent">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neural-accent/20 to-neural-forge/20 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-neural-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <h3 className="text-neural-light font-semibold mb-2">Model Training</h3>
                      <p className="text-sm text-neural-muted mb-3">High-performance training infrastructure and optimization</p>
                      <Link href="/services#model-training" className="text-sm text-neural-electric hover:text-neural-accent transition-colors inline-flex items-center gap-1">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* AI Integration */}
                  <div className="group/item">
                    <div className="p-4 rounded-xl bg-neural-dark/50 border border-neural-accent/10 hover:border-neural-electric/30 transition-all duration-300 hover:shadow-glow-accent">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neural-forge/20 to-neural-electric/20 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-neural-forge" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                        </svg>
                      </div>
                      <h3 className="text-neural-light font-semibold mb-2">AI Integration</h3>
                      <p className="text-sm text-neural-muted mb-3">Seamless integration into existing systems and workflows</p>
                      <Link href="/services#ai-integration" className="text-sm text-neural-electric hover:text-neural-accent transition-colors inline-flex items-center gap-1">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* Data Analytics */}
                  <div className="group/item">
                    <div className="p-4 rounded-xl bg-neural-dark/50 border border-neural-accent/10 hover:border-neural-electric/30 transition-all duration-300 hover:shadow-glow-accent">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neural-electric/20 to-neural-forge/20 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-neural-electric" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <h3 className="text-neural-light font-semibold mb-2">Data Analytics</h3>
                      <p className="text-sm text-neural-muted mb-3">Advanced analytics and insights from your data</p>
                      <Link href="/services#data-analytics" className="text-sm text-neural-electric hover:text-neural-accent transition-colors inline-flex items-center gap-1">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* Consulting */}
                  <div className="group/item">
                    <div className="p-4 rounded-xl bg-neural-dark/50 border border-neural-accent/10 hover:border-neural-electric/30 transition-all duration-300 hover:shadow-glow-accent">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neural-accent/20 to-neural-electric/20 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-neural-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <h3 className="text-neural-light font-semibold mb-2">AI Consulting</h3>
                      <p className="text-sm text-neural-muted mb-3">Strategic guidance for AI transformation</p>
                      <Link href="/services#consulting" className="text-sm text-neural-electric hover:text-neural-accent transition-colors inline-flex items-center gap-1">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* Support */}
                  <div className="group/item">
                    <div className="p-4 rounded-xl bg-neural-dark/50 border border-neural-accent/10 hover:border-neural-electric/30 transition-all duration-300 hover:shadow-glow-accent">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neural-forge/20 to-neural-accent/20 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-neural-forge" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                      <h3 className="text-neural-light font-semibold mb-2">Support & Maintenance</h3>
                      <p className="text-sm text-neural-muted mb-3">24/7 support and continuous optimization</p>
                      <Link href="/services#support" className="text-sm text-neural-electric hover:text-neural-accent transition-colors inline-flex items-center gap-1">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-6 pt-6 border-t border-neural-accent/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neural-light font-semibold mb-1">Need a custom solution?</p>
                      <p className="text-sm text-neural-muted">Let's discuss your unique AI requirements</p>
                    </div>
                    <Link href="/services" className="btn-primary">
                      View All Services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          <Link href="/about" className="btn-secondary">
            Learn More
          </Link>
          <Link href="/services" className="btn-primary group">
            <span>Get Started</span>
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => {}}
        className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
        aria-label="Toggle menu"
      >
        <span className="w-6 h-0.5 bg-neural-light transition-all duration-300 group-hover:bg-neural-electric"></span>
        <span className="w-6 h-0.5 bg-neural-light transition-all duration-300 group-hover:bg-neural-electric"></span>
        <span className="w-6 h-0.5 bg-neural-light transition-all duration-300 group-hover:bg-neural-electric"></span>
      </button>
    </div>
  </div>

  {/* Neural Connection Lines (Decorative) */}
  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neural-electric to-transparent opacity-50"></div>
</nav>
  );
}