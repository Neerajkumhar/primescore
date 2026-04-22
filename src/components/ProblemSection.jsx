import React from 'react';

const problems = [
  {
    title: 'Wrong Personal Information',
    desc: 'Incorrect name, DOB, PAN, or address causing report mismatches and rejections.',
    icon: '👤',
  },
  {
    title: 'Accounts You Never Opened',
    desc: 'Fraudulent or duplicate accounts appearing on your report dragging your score down.',
    icon: '🔓',
  },
  {
    title: 'Loan Shown as Active After Closure',
    desc: 'Banks failing to update closed loans/credit cards — silently damaging your profile.',
    icon: '🏦',
  },
  {
    title: 'Incorrect Late Payment Records',
    desc: 'Wrong DPD (Days Past Due) entries appearing even if you paid on time.',
    icon: '📅',
  },
  {
    title: 'Written-Off Accounts Not Removed',
    desc: 'Settled or written-off accounts staying on your report longer than legally allowed.',
    icon: '✏️',
  },
  {
    title: 'Hard Inquiry Without Consent',
    desc: 'Unauthorized credit pulls from lenders reducing your score without your knowledge.',
    icon: '🔍',
  },
];

const ProblemSection = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: 'rgba(28,42,120,0.08)', color: '#1c2a78' }}
          >
            The Problem
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4" style={{ color: '#0f1a4e' }}>
            6 Credit Report Errors That<br />Could Be Killing Your Score
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Most people don't even know these errors exist. We find them, dispute them, and get them fixed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <div
              key={i}
              className="p-7 rounded-3xl border transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ background: '#f8f9ff', borderColor: '#e8eaf6' }}
            >
              <div
                className="w-12 h-12 flex items-center justify-center rounded-2xl text-2xl mb-5"
                style={{ background: 'rgba(28,42,120,0.08)' }}
              >
                {p.icon}
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#0f1a4e' }}>{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
