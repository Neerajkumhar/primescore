import React from 'react';

const ComparisonTable = () => {
  const rows = [
    { feature: 'Multi-Bureau Report (all 4)', prime: true, bureau: false, diy: false },
    { feature: 'AI-Powered Error Detection', prime: true, bureau: false, diy: false },
    { feature: 'Dispute Filing on Your Behalf', prime: true, bureau: false, diy: false },
    { feature: 'RBI-Compliant Dispute Letters', prime: true, bureau: false, diy: false },
    { feature: '30-Day Resolution Tracking', prime: true, bureau: '30 days (no follow-up)', diy: false },
    { feature: 'Expert Review of Every Dispute', prime: true, bureau: false, diy: false },
    { feature: 'Cost', prime: 'From ₹200', bureau: '₹550 per bureau', diy: 'Hours of effort' },
  ];

  const Cell = ({ val, highlight }) => {
    if (val === true) return (
      <span className="inline-flex items-center justify-center">
        <svg className="w-5 h-5" fill="none" stroke="#4ADE80" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
    );
    if (val === false) return (
      <span className="inline-flex items-center justify-center">
        <svg className="w-5 h-5" fill="none" stroke="#ef4444" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </span>
    );
    return <span className="text-xs" style={{ color: highlight ? 'white' : '#374151' }}>{val}</span>;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: 'rgba(28,42,120,0.08)', color: '#1c2a78' }}
          >
            Comparison
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#0f1a4e' }}>
            Why Primescore vs. The Alternatives?
          </h2>
        </div>

        <div className="overflow-x-auto rounded-3xl border" style={{ borderColor: '#e8eaf6' }}>
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr style={{ background: '#f0f2ff' }}>
                <th className="px-6 py-4 font-bold" style={{ color: '#0f1a4e' }}>Feature</th>
                <th className="px-6 py-4 font-bold text-center" style={{ background: 'linear-gradient(135deg, #1c2a78, #0f1a4e)', color: 'white' }}>Primescore</th>
                <th className="px-6 py-4 font-bold text-center text-gray-500">Direct Bureau</th>
                <th className="px-6 py-4 font-bold text-center text-gray-500">DIY</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-t" style={{ borderColor: '#f0f2ff' }}>
                  <td className="px-6 py-4 font-medium" style={{ color: '#374151' }}>{row.feature}</td>
                  <td className="px-6 py-4 text-center" style={{ background: 'rgba(28,42,120,0.03)' }}>
                    <Cell val={row.prime} highlight />
                  </td>
                  <td className="px-6 py-4 text-center"><Cell val={row.bureau} /></td>
                  <td className="px-6 py-4 text-center"><Cell val={row.diy} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
