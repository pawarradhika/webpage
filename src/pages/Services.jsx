import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  ListChecks,
  FileCheck2,
  BarChart3,
  Award,
  MessageSquareHeart,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import CounsellingBookingModal from '../components/CounsellingBookingModal';
import WhatsAppIcon from '../components/WhatsAppIcon';

const servicesList = [
  {
    icon: Compass,
    title: 'College Admission Guidance',
    description:
      'Complete end-to-end CAP round navigation, option-form ordering strategy, and freeze/float guidance for MHT-CET & JEE.',
    actionLabel: 'View Counselling Plans',
    to: '/pricing',
  },
  {
    icon: ListChecks,
    title: 'Personalized College Shortlisting',
    description:
      'Get data-backed college and branch shortlists tailored to your percentile, category, preferred city, and budget.',
    actionLabel: 'Open College Predictor',
    to: '/college-predictor',
  },
  {
    icon: FileCheck2,
    title: 'Document Checklist',
    description:
      'Access the complete verified admission document checklist, download printable copies, and track your uploads.',
    actionLabel: 'Check Required Documents',
    to: '/documents',
  },
  {
    icon: BarChart3,
    title: 'Cutoff & Seat Analytics',
    description:
      'Analyze genuine year-on-year CAP cutoff trends, seat matrix data, and branch-wise closing percentiles across Maharashtra colleges.',
    actionLabel: 'Check Cutoff Insights',
    to: '/college-predictor',
  },
  {
    icon: Award,
    title: 'Scholarship Guidance',
    description:
      'Step-by-step guidance on TFWS seats, income certificate rules, and category scholarships.',
    actionLabel: 'Ask Scholarship Mentor',
    to: '/contact',
  },
  {
    icon: MessageSquareHeart,
    title: 'Free Basic Counselling',
    description:
      'Submit your admission doubts for free or join our active WhatsApp community for timely alerts and peer Q&A.',
    actionLabel: 'Submit Free Doubt',
    to: '/contact',
  },
];

export default function Services({ onOpenWhatsApp }) {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="bg-white">
      <Hero
        title="Our Services"
        subtitle="Complete Support. From Counselling to Admission."
        breadcrumb="Services"
        backgroundImage="/images/hero-campus.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        {/* WhatsApp Community Quick Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-sm">
              <WhatsAppIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#071734]">
                Official NextOrbit WhatsApp Community
              </h3>
              <p className="text-xs text-slate-600">
                Get free instant alerts for CET Cell notices, CAP schedules, and document deadlines.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Join WhatsApp Group
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom Counselling CTA */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-blue-100 bg-[#f0f6ff]">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src="/images/counselling-students.jpg"
                alt="Students discussing college counselling"
                className="h-64 w-full object-cover sm:h-72 lg:h-full"
              />
            </div>

            <div className="p-7 sm:p-10 lg:col-span-7">
              <h2 className="text-2xl font-extrabold text-[#071734] sm:text-3xl">
                More Than Just Counselling
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                We&apos;re here to guide, support and stand by you at every step — from CAP
                registration and option-form locking to final college admission and scholarship
                filing.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1d75ff] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/college-predictor"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#071734] transition hover:border-blue-500"
                >
                  Try College Predictor
                </Link>
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  <Calendar className="h-4 w-4" />
                  Book Counselling Session
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CounsellingBookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

