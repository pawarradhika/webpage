import { Mail, Phone, Instagram } from 'lucide-react';
import Hero from '../components/Hero';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { CONTACT_PHONE_NUMBERS } from '../data/contactInfo';

export default function Contact({ onOpenWhatsApp }) {
  return (
    <div className="bg-white">
      <Hero
        title="Get in Touch"
        subtitle="Have questions? We're here to help!"
        breadcrumb="Contact"
        backgroundImage="/images/hero-campus.jpg"
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-7">
          <div className="rounded-3xl bg-[#f0f6ff] p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#071734]">
              Let&apos;s make your admission journey easier
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Whether you&apos;re comparing colleges or preparing for the next step in the admission
              process, our team is here to help you find the right guidance.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4">
                <h3 className="text-sm font-bold text-[#071734]">College shortlisting</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Explore colleges and courses that fit your preferences.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <h3 className="text-sm font-bold text-[#071734]">CAP counselling</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Get help understanding CAP rounds and option-form choices.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <h3 className="text-sm font-bold text-[#071734]">Documents &amp; scholarships</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Find guidance on admission documents and scholarship options.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-center text-xl font-extrabold text-[#071734]">
            Other Ways to Reach Us
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-emerald-500/25">
                <WhatsAppIcon className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#071734]">WhatsApp Group</h3>
                <p className="mt-0.5 text-xs text-slate-600">Join our official group</p>
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="mt-1 text-xs font-semibold text-blue-600 hover:underline"
                >
                  (Click to Join)
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nextorbit.connect@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email NextOrbit"
                title="nextorbit.connect@gmail.com"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1d75ff] text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700"
              >
                <Mail className="h-5 w-5" />
              </a>
              <div>
                <h3 className="text-sm font-bold text-[#071734]">Email</h3>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=nextorbit.connect@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block text-xs font-medium text-blue-600 hover:underline"
                >
                  nextorbit.connect@gmail.com
                </a>
              </div>
            </div>

            {CONTACT_PHONE_NUMBERS.map((number) => (
              <div key={number} className="flex flex-col items-center gap-2 text-center">
                <a
                  href={`tel:+91${number}`}
                  aria-label={`Call ${number}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1d75ff] text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700"
                >
                  <Phone className="h-5 w-5" />
                </a>
                <div>
                  <h3 className="text-sm font-bold text-[#071734]">Phone</h3>
                  <a
                    href={`tel:+91${number}`}
                    className="mt-0.5 block text-xs font-medium text-blue-600 hover:underline"
                  >
                    {number}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-6 text-center">
            <h3 className="text-sm font-bold text-[#071734]">Follow Us</h3>
            <div className="mt-3 flex items-center justify-center gap-3">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nextorbit.connect@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email Us"
                title="nextorbit.connect@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d75ff] text-white transition hover:bg-blue-700"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/nxt_orbit?knvt=b2F0dnVmdnBrODVu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d75ff] text-white transition hover:bg-blue-700"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <button
                type="button"
                onClick={onOpenWhatsApp}
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-md transition hover:bg-emerald-600"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

