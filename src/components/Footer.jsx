import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/college-predictor', label: 'Predictor' },
  { to: '/documents', label: 'Documents' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer({ onOpenWhatsApp }) {
  return (
    <footer className="bg-[#051026] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <BrandLogo size="sm" />

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {footerLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-slate-300 transition hover:text-sky-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nextorbit.connect@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email NextOrbit"
              title="nextorbit.connect@gmail.com"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/nxt_orbit?knvt=b2F0dnVmdnBrODVu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenWhatsApp}
              aria-label="WhatsApp Community"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NextOrbit Counselling. All rights reserved.</p>
          <p className="font-medium text-slate-300">
            MHT-CET 2027 <span className="mx-1.5 text-sky-400">·</span> Guidance{' '}
            <span className="mx-1.5 text-sky-400">·</span> Support{' '}
            <span className="mx-1.5 text-sky-400">·</span> Success
          </p>
        </div>
      </div>
    </footer>
  );
}

