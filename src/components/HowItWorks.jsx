import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Get Your Multi-Bureau Report',
    desc: 'We pull your credit reports from CIBIL, Experian, Equifax, and CRIF High Mark in one shot - giving you the full picture.',
  },
  {
    number: '02',
    title: 'AI-Powered Error Detection',
    desc: 'Our AI engine scans all four reports simultaneously, flagging discrepancies, errors, and bureau-specific anomalies in minutes.',
  },
  {
    number: '03',
    title: 'Expert Review & Dispute Filing',
    desc: 'Our certified credit experts review AI findings, build dispute cases backed by RBI guidelines, and file with the bureaus on your behalf.',
  },
  {
    number: '04',
    title: 'Track & Resolve (30 Days)',
    desc: 'You get a live dashboard to track every dispute. Bureaus are legally mandated to respond within 30 days under RBI rules.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20" style={{ background: '#f0f2ff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: 'rgba(28,42,120,0.1)', color: '#1c2a78' }}
          >
            The Process
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4" style={{ color: '#0f1a4e' }}>
            How Primescore Works
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            From report to resolution — a clear, expert-guided path to a cleaner credit profile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 z-0" style={{ background: 'linear-gradient(to right, #1c2a78, #4ADE80)', width: 'calc(100% - 2rem)', left: '50%' }} />
              )}
              <div
                className="relative z-10 p-7 rounded-3xl h-full transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ background: 'white', border: '1px solid #e8eaf6' }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-2xl font-extrabold text-lg mb-5"
                  style={{ background: 'linear-gradient(135deg, #1c2a78, #4f5fbe)', color: 'white' }}
                >
                  {step.number}
                </div>
                <h3 className="text-base font-bold mb-3" style={{ color: '#0f1a4e' }}>{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
