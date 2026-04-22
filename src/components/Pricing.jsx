import React from 'react';

const plans = [
  {
    name: 'Basic Report',
    price: '₹200',
    period: 'one-time',
    tagline: 'Know where you stand',
    features: [
      'Multi-bureau credit report (CIBIL + Experian + Equifax + CRIF)',
      'Detailed score breakdown',
      'Error identification report',
      'Actionable improvement tips',
      'PDF download',
    ],
    cta: 'Get My Report',
    highlight: false,
  },
  {
    name: 'Dispute Pro',
    price: '₹500',
    period: 'per dispute',
    tagline: 'Fix what is wrong',
    features: [
      'Everything in Basic Report',
      'Expert dispute filing (per error)',
      'Bureau communication handled',
      'RBI-compliant dispute letters',
      '30-day resolution tracking',
      'WhatsApp status updates',
    ],
    cta: 'Start Dispute',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Full Recovery',
    price: '₹900',
    period: '3 months',
    tagline: 'Complete credit overhaul',
    features: [
      'Everything in Dispute Pro',
      'Unlimited disputes for 3 months',
      'Dedicated credit manager',
      'Score improvement roadmap',
      'Loan readiness assessment',
      'Priority support',
    ],
    cta: 'Start Recovery',
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: 'rgba(28,42,120,0.08)', color: '#1c2a78' }}
          >
            Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4" style={{ color: '#0f1a4e' }}>
            Transparent Pricing. No Surprises.
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Pay only for what you need. Start with a report, escalate if needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className="relative rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-2xl"
              style={plan.highlight
                ? { background: 'linear-gradient(135deg, #1c2a78 0%, #0f1a4e 100%)', border: 'none', color: 'white' }
                : { background: '#f8f9ff', border: '1px solid #e8eaf6' }
              }
            >
              {plan.badge && (
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
                  style={{ background: '#4ADE80', color: '#1c2a78' }}
                >
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-widest mb-1" style={{ color: plan.highlight ? '#a5b4fc' : '#1c2a78' }}>
                  {plan.name}
                </p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-extrabold" style={{ color: plan.highlight ? 'white' : '#0f1a4e' }}>{plan.price}</span>
                  <span className="text-sm mb-1" style={{ color: plan.highlight ? '#a5b4fc' : '#6b7280' }}>/{plan.period}</span>
                </div>
                <p className="text-sm" style={{ color: plan.highlight ? '#c7d2fe' : '#6b7280' }}>{plan.tagline}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke={plan.highlight ? '#4ADE80' : '#1c2a78'} strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span style={{ color: plan.highlight ? '#e0e7ff' : '#374151' }}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-3.5 rounded-2xl font-bold text-sm transition-all"
                style={plan.highlight
                  ? { background: '#4ADE80', color: '#1c2a78' }
                  : { background: 'linear-gradient(135deg, #1c2a78, #4f5fbe)', color: 'white' }
                }
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          All prices inclusive of GST. Secure payment via Razorpay. 100% money-back if we find no disputes worth filing.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
