import React from 'react';

const faqs = [
  {
    q: 'How is Primescore different from checking my score on BankBazaar or CIBIL?',
    a: 'Those platforms only show you the score. We show you errors, explain why they exist, file disputes with bureaus on your behalf, and track resolution — all within the RBI-mandated 30-day window.',
  },
  {
    q: 'Is this legal? Can you really get CIBIL to change my report?',
    a: 'Yes — 100% legal. Under RBI guidelines, every individual has the right to dispute inaccurate information in their credit report. Bureaus are legally required to investigate and resolve within 30 days.',
  },
  {
    q: 'How long does it take to see results?',
    a: 'Disputes are filed within 48 hours of your purchase. Bureaus have 30 days to respond. Most errors are resolved within 15–30 days, and score improvements reflect in your next monthly update.',
  },
  {
    q: 'What if the bureau rejects my dispute?',
    a: 'We escalate to the Banking Ombudsman or approach the lender directly for re-verification. Our team handles the full follow-up process at no extra charge.',
  },
  {
    q: 'Do I need to share my login credentials or Aadhaar OTP?',
    a: 'Never. We use a consent-based secure pull mechanism. You authorize the report pull via OTP on your registered mobile — we never ask for passwords or full Aadhaar numbers.',
  },
  {
    q: 'What bureaus do you cover?',
    a: 'We cover all four RBI-recognized credit bureaus: TransUnion CIBIL, Experian India, Equifax India, and CRIF High Mark.',
  },
];

const FAQ = () => {
  const [open, setOpen] = React.useState(null);

  return (
    <section id="faq" className="py-20" style={{ background: '#f0f2ff' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: 'rgba(28,42,120,0.1)', color: '#1c2a78' }}
          >
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#0f1a4e' }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden transition-all"
              style={{ background: 'white', border: '1px solid #e8eaf6' }}
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between font-semibold text-sm"
                style={{ color: '#0f1a4e' }}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="pr-4">{faq.q}</span>
                <span
                  className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all"
                  style={{ background: open === i ? '#1c2a78' : '#f0f2ff', color: open === i ? 'white' : '#1c2a78' }}
                >
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t" style={{ borderColor: '#f0f2ff' }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
