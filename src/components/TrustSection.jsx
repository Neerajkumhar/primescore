import React from 'react';

const bureaus = ['CIBIL', 'Experian', 'Equifax', 'CRIF High Mark'];

const TrustSection = () => {
  return (
    <section className="py-14" style={{ background: '#0f1a4e' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-blue-400 mb-8">
          Covering all 4 RBI-recognised credit bureaus
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
          {bureaus.map((b, i) => (
            <div
              key={i}
              className="px-8 py-4 rounded-2xl text-sm font-bold text-blue-100 tracking-wide"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              {b}
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { val: '₹16.35L Cr', desc: 'Written off by banks in FY24 — unresolved disputes your score is still paying for' },
            { val: '22 Lakh+', desc: 'CIBIL complaints filed in FY25 — up 3× from two years ago' },
            { val: '30 Days', desc: 'RBI-mandated window for bureaus to resolve a dispute after filing' },
            { val: '5.8 Lakh', desc: 'Errors caused solely by bureau-side data misreporting in FY25' },
          ].map((s, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="text-2xl font-extrabold mb-2" style={{ color: '#4ADE80' }}>{s.val}</div>
              <p className="text-xs text-blue-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
