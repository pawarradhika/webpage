import { Mail, MapPin, Instagram } from 'lucide-react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import BackendNoticeBanner from '../components/BackendNoticeBanner';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function Contact({ onOpenWhatsApp }) {
  return (
    <div className="bg-white">
      <Hero
        title="Get in Touch"
        subtitle="Have questions? We're here to help!"
        breadcrumb="Contact"
        backgroundImage="/images/hero-campus.jpg"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <BackendNoticeBanner feature="Saving contact enquiries and WhatsApp invite requests to PostgreSQL" />
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 card-soft-shadow sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-extrabold text-[#071734]">Send Us a Message</h2>
            <p className="mt-1 mb-6 text-xs text-slate-500">
              Fill out the form below and our admission guidance team will get back to you.
            </p>
            <ContactForm />
          </div>

          {/* Right Column: Other Ways to Reach Us */}
          <div className="space-y-7 lg:col-span-5 lg:pt-4">
            <h2 className="text-xl font-extrabold text-[#071734]">Other Ways to Reach Us</h2>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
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

              <div className="flex items-start gap-4">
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

              <div className="flex items-start gap-4">
                {/* <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1d75ff] text-white shadow-md shadow-blue-500/20">
                  <MapPin className="h-5 w-5" />
                </div> */}
                
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-sm font-bold text-[#071734]">Follow Us</h3>
              <div className="mt-3 flex items-center gap-3">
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
        </div>
      </section>
    </div>
  );
}

