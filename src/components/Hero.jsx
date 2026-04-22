import React from 'react';
import CreditScoreGauge from './CreditScoreGauge';

const Hero = () => {
  const bureaus = ['CIBIL', 'Experian', 'Equifax', 'CRIF High Mark'];

  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-white">
      {/* Background radial gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-[#f0f2ff] blur-[140px] opacity-50" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#f8f9ff] blur-[120px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="flex justify-center mb-10">
            <span className="inline-flex items-center space-x-2 bg-[#f4f6ff] border border-[#e2e8f0] px-5 py-2.5 rounded-full shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1c2a78] animate-pulse" />
              <span className="text-[11px] font-bold text-[#1c2a78] tracking-widest uppercase">
                India's First AI-Powered Credit Rectification Platform
              </span>
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-[84px] font-black text-[#0f172a] leading-[1.1] md:leading-[0.95] mb-8 md:mb-10 tracking-tight">
            Your Credit Report Has <br className="hidden sm:block" />
            an Error. <span className="text-[#34d399]">You Just Don't</span> <br className="hidden sm:block" />
            <span className="text-[#34d399]">Know It Yet.</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-base sm:text-lg md:text-[22px] text-gray-500 max-w-4xl mx-auto mb-10 md:mb-12 leading-relaxed font-medium px-4">
            Out of <span className="text-[#1e293b] font-bold">7.8 Cr+ active credit users</span> in India, <span className="text-[#ef4444] font-bold">22 Lakh+ complaints</span> were filed <br className="hidden lg:block" />
            against CIBIL alone in FY25 - <span className="text-[#f59e0b] font-bold">5.8 Lakh</span> due to bureau errors.
          </p>
          <p className="text-[9px] md:text-[10px] text-gray-400 mb-10 md:mb-14 uppercase tracking-[0.25em] font-black">
            Source: RBI Regulatory Disclosure, CRIF High Mark Report
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-16">
            <button className="w-full sm:w-auto bg-[#1c2a78] hover:bg-[#0f1a4e] text-white font-black py-5 px-12 rounded-2xl text-xl transition-all shadow-[0_20px_40px_rgba(28,42,120,0.25)] flex items-center justify-center group">
              Check your multi bureau credit report now
              <svg className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button className="w-full sm:w-auto bg-white hover:bg-gray-50 text-[#1e293b] border-2 border-[#f1f5f9] font-black py-5 px-12 rounded-2xl text-xl transition-all flex items-center justify-center gap-3">
              <svg className="w-6 h-6 text-[#1c2a78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Talk to an Expert
            </button>
          </div>

          {/* Gauge Graph */}
          <div className="flex justify-center mb-20 scale-110">
            <CreditScoreGauge score={750} />
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            {[
              { val: '₹16.35L Cr', label: 'Written Off by Banks' },
              { val: '22L+', label: 'CIBIL Complaints FY25' },
              { val: '10-12 Cr', label: 'Loan Applications/Year' },
              { val: '30 Days', label: 'RBI-Mandated Resolution' },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-8 rounded-[32px] bg-[#f8f9ff] border border-[#eef2ff] text-center transition-all hover:bg-white hover:shadow-2xl hover:-translate-y-2 group"
              >
                <div className="text-3xl font-black text-[#0f172a] mb-2 group-hover:text-[#1c2a78] transition-colors">{stat.val}</div>
                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em]">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Bureau Logos */}
          <div className="pt-10 border-t border-[#f1f5f9] max-w-4xl mx-auto">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">
              Covering all 4 RBI-recognised credit bureaus
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
              {bureaus.map((b, i) => (
                <div key={i} className="text-lg font-black text-[#1e293b] tracking-tighter">
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
