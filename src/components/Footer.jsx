import React from 'react';

const Footer = () => {
  const SocialIcon = ({ d }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d={d} /></svg>
  );

  return (
    <footer style={{ background: '#080f30', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#4ADE80' }}>
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2L15 6V12L9 16L3 12V6L9 2Z" fill="#1c2a78" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Primescore</span>
            </div>
            <p className="text-sm text-blue-300 leading-relaxed mb-6 max-w-xs">
              India's first AI-powered multi-bureau credit rectification platform. Helping Indians take control of their financial identity.
            </p>
            <div className="flex space-x-3">
              {[
                'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
                'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z',
                'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
              ].map((d, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-xl text-blue-300 hover:text-white transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)' }}
                >
                  <SocialIcon d={d} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Services</p>
            <ul className="space-y-3 text-sm text-blue-200">
              {['Credit Report Analysis', 'Dispute Filing', 'Score Improvement', 'Identity Protection', 'Loan Readiness'].map((l, i) => (
                <li key={i}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Company</p>
            <ul className="space-y-3 text-sm text-blue-200">
              {['Our Story', 'How It Works', 'Pricing', 'Blog', 'Careers'].map((l, i) => (
                <li key={i}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Legal</p>
            <ul className="space-y-3 text-sm text-blue-200">
              {['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Grievance Policy'].map((l, i) => (
                <li key={i}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-blue-400">
              © 2025 Primescore Financial Services Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-xs text-blue-500 text-center max-w-xl">
              Disclaimer: Primescore is a credit rectification consultancy, not a credit bureau or lending institution. We facilitate disputes as permitted under RBI guidelines.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
