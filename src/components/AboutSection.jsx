import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
              style={{ background: 'rgba(28,42,120,0.08)', color: '#1c2a78' }}
            >
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight" style={{ color: '#0f1a4e' }}>
              We Built This Because<br />We Faced It Ourselves
            </h2>
            <p className="text-gray-500 mb-5 leading-relaxed">
              Our founders were rejected for a home loan despite a clean repayment history. The culprit? A closed loan still marked "active" across two bureaus. It took 4 months, 11 calls, and a formal RBI complaint to fix it.
            </p>
            <p className="text-gray-500 mb-5 leading-relaxed">
              We built Primescore so no one has to go through that maze alone. Today, we combine AI-powered detection with human credit expertise to make India's credit system fairer, faster, and transparent.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { val: '10,000+', label: 'Reports Analyzed' },
                { val: '4 Bureaus', label: 'Covered' },
                { val: '98%', label: 'Dispute Success' },
              ].map((s, i) => (
                <div key={i} className="text-center p-4 rounded-2xl" style={{ background: '#f0f2ff' }}>
                  <div className="text-2xl font-extrabold" style={{ color: '#1c2a78' }}>{s.val}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div
            className="rounded-3xl p-10 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1c2a78 0%, #0f1a4e 100%)' }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: '#4ADE80', filter: 'blur(60px)' }} />
            <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-3">Why us?</p>
            <h3 className="text-white text-2xl font-bold mb-8 leading-snug">Built for India's credit ecosystem — not copy-pasted from the West.</h3>
            <ul className="space-y-4">
              {[
                'Licensed under RBI consumer protection norms',
                'Works across all 4 Indian bureaus simultaneously',
                'Disputes in Hindi, English, and 8 regional languages',
                'Experts trained on Indian lender data & bureau quirks',
                'No credit repair scams — 100% legal process',
              ].map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-blue-100">
                  <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="#4ADE80" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
