import React from 'react';

const ContactForm = () => {
  return (
    <section id="contact" className="py-20" style={{ background: 'linear-gradient(135deg, #1c2a78 0%, #0f1a4e 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
              style={{ background: 'rgba(74,222,128,0.15)', color: '#4ADE80', border: '1px solid rgba(74,222,128,0.3)' }}
            >
              Contact Us
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
              Talk to a Credit Expert.<br />For Free.
            </h2>
            <p className="text-blue-200 mb-8 leading-relaxed">
              Got questions about your credit report? Not sure if an error is worth disputing? Our experts will review your case and guide you — no obligation.
            </p>
            <div className="space-y-5">
              {[
                { icon: '📱', label: 'WhatsApp Us', val: '+91 98765 43210' },
                { icon: '✉️', label: 'Email', val: 'help@primescore.in' },
                { icon: '🕐', label: 'Support Hours', val: 'Mon–Sat, 9am–7pm IST' },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl text-lg" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs text-blue-300 uppercase tracking-wider">{c.label}</p>
                    <p className="text-white font-semibold text-sm">{c.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl p-8" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <h3 className="text-white font-bold text-xl mb-6">Get a Free Consultation</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-blue-300 mb-1.5 font-medium">Full Name</label>
                  <input
                    type="text"
                    placeholder="Rahul Sharma"
                    className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-blue-400 focus:outline-none focus:ring-2 transition-all"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', '--tw-ring-color': '#4ADE80' }}
                  />
                </div>
                <div>
                  <label className="block text-xs text-blue-300 mb-1.5 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-blue-400 focus:outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-blue-300 mb-1.5 font-medium">Email Address</label>
                <input
                  type="email"
                  placeholder="rahul@example.com"
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-blue-400 focus:outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}
                />
              </div>
              <div>
                <label className="block text-xs text-blue-300 mb-1.5 font-medium">Current Credit Score (approximate)</label>
                <select
                  className="w-full rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  <option value="" style={{ background: '#1c2a78' }}>Select range</option>
                  <option style={{ background: '#1c2a78' }}>Below 550 (Poor)</option>
                  <option style={{ background: '#1c2a78' }}>550–649 (Average)</option>
                  <option style={{ background: '#1c2a78' }}>650–749 (Good)</option>
                  <option style={{ background: '#1c2a78' }}>750+ (Excellent)</option>
                  <option style={{ background: '#1c2a78' }}>Don't know</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-blue-300 mb-1.5 font-medium">Primary Concern</label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe the issue with your credit report..."
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-blue-400 focus:outline-none resize-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold text-sm transition-all transform hover:scale-105"
                style={{ background: '#4ADE80', color: '#1c2a78', boxShadow: '0 4px 20px rgba(74,222,128,0.3)' }}
              >
                Request Free Expert Call
              </button>
              <p className="text-center text-xs text-blue-400">
                No spam. No sales calls. Just a genuine conversation about your credit.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
