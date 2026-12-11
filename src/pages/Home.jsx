import { Link } from 'react-router-dom';
import {
  Users,
  Calculator,
  FileCheck2,
  CreditCard,
  HelpCircle,
  Award,
  UserCheck,
  ShieldCheck,
  Clock,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Compass,
  Building2,
  Sparkles,
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';

const quickServices = [
  {
    icon: Compass,
    title: 'Admission Guidance',
    subtitle: 'Expert CAP Strategy',
    to: '/services',
    color: 'blue',
  },
  {
    icon: Calculator,
    title: 'College Predictor',
    subtitle: 'Sign In Required',
    to: '/college-predictor',
    color: 'blue',
  },
  {
    icon: FileCheck2,
    title: 'Document List',
    subtitle: 'All Required Docs',
    to: '/documents',
    color: 'blue',
  },
  {
    icon: CreditCard,
    title: 'Our Pricing',
    subtitle: '2 Plans',
    to: '/pricing',
    color: 'blue',
  },
  {
    icon: WhatsAppIcon,
    title: 'WhatsApp Group',
    subtitle: 'Join Now',
    action: 'whatsapp',
    color: 'green',
  },
  {
    icon: HelpCircle,
    title: 'Free Doubt Solving',
    subtitle: 'Submit Query',
    to: '/contact',
    color: 'blue',
  },
];

const whyFeatures = [
  { icon: Award, label: 'Expert Guidance' },
  { icon: UserCheck, label: 'Personalised Attention' },
  { icon: ShieldCheck, label: 'Transparent Process' },
  { icon: Clock, label: '24/7 Support' },
];

const guidanceSteps = [
  {
    step: '01',
    title: 'Profile & Score Analysis',
    desc: 'Map your MHT-CET / JEE percentile, category, and preferred city against historical cutoffs.',
  },
  {
    step: '02',
    title: 'Document Verification Readiness',
    desc: 'Prepare every FC / E-Scrutiny certificate early so you never lose a seat over paperwork.',
  },
  {
    step: '03',
    title: 'Smart Option Form Strategy',
    desc: 'Build an optimized preference list balancing Dream, Target, and Safe colleges across CAP rounds.',
  },
  {
    step: '04',
    title: 'Allotment, Freeze/Float & Reporting',
    desc: 'Get round-by-round mentorship for betterment, ACAP/spot rounds, and final college admission.',
  },
];

const stats = [
  { icon: Users, value: '200+', label: 'Students Guided' },
  { icon: Building2, value: '50+', label: 'Top Colleges Covered' },
  { icon: Compass, value: '99.4%', label: 'Allotment Satisfaction' },
  { icon: Sparkles, value: '24/7', label: 'Mentor Support' },
];

export default function Home({ onOpenWhatsApp }) {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#06142e] text-white">
        <div
          className="absolute inset-0 bg-cover bg-right bg-no-repeat"
          style={{ backgroundImage: 'url(/images/hero-home.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#051026] via-[#06142e]/88 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-xs font-bold tracking-wider text-sky-300 uppercase">
                MHT-CET 2027 &amp; Admissions
              </span>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
                Your <span className="text-sky-400">Dream College</span>
                <br />
                Is Closer Than You Think
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                We&apos;ve sat exactly where you are sitting right now. We cracked the code to the
                admission process, so you don&apos;t have to. Let&apos;s get you into the college
                you actually deserve.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1d75ff] to-[#0ea5e9] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:brightness-110"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  Watch Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Handwritten Chalk Callout Matching Screenshot */}
            <div className="hidden lg:col-span-5 lg:flex lg:justify-end lg:self-start lg:pt-24">
              <div className="rounded-2xl border border-white/10 bg-[#051026]/40 px-5 py-3 text-right backdrop-blur-xs">
                <p
                  className="text-2xl font-bold text-sky-200 -rotate-3"
                  style={{ fontFamily: 'var(--font-hand)' }}
                >
                  Next Step:
                  <br />
                  Your Dream College ↘
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services Quick Strip (6 cards) */}
      <section className="border-b border-slate-100 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {quickServices.map((item) => {
              const Icon = item.icon;
              const isGreen = item.color === 'green';
              const inner = (
                <div className="group flex h-full flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-5 text-center card-soft-shadow transition hover:-translate-y-1 hover:border-blue-300">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition ${
                      isGreen
                        ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white'
                        : 'bg-blue-50 text-blue-600 group-hover:bg-[#1d75ff] group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold text-[#071734]">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{item.subtitle}</p>
                </div>
              );

              if (item.action === 'whatsapp') {
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={onOpenWhatsApp}
                    className="h-full w-full text-left"
                  >
                    {inner}
                  </button>
                );
              }

              return (
                <Link key={item.title} to={item.to} className="block h-full">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose NextOrbit Section */}
      <section className="bg-gradient-to-b from-[#f4f8ff] to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-extrabold tracking-widest text-[#1d75ff] uppercase">
                WHY CHOOSE NEXTORBIT?
              </span>
              <h2 className="mt-2.5 text-3xl font-extrabold text-[#071734] sm:text-4xl">
                Your Success, Our Priority
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We provide personalized guidance, end-to-end support, and honest advice to help
                you make the right college and branch decisions for your future.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1d75ff] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/college-predictor"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#071734] transition hover:border-blue-500 hover:text-blue-600"
                >
                  Try College Predictor
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:justify-end">
                <div className="z-10 w-full space-y-3 sm:w-72">
                  {whyFeatures.map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <div
                        key={feat.label}
                        className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-md shadow-slate-900/5"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-bold text-[#071734]">{feat.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-full border-8 border-white shadow-xl sm:-ml-10 sm:h-80 sm:w-80">
                  <img
                    src="/images/campus-quad.jpg"
                    alt="Modern College Campus"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* College Admission Guidance & Highlighted Stats */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Stats Strip */}
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-blue-100 bg-[#f0f6ff] p-6 sm:grid-cols-4">
            {stats.map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.label} className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-[#071734] sm:text-2xl">
                      {st.value}
                    </div>
                    <div className="text-xs font-medium text-slate-600">{st.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Admission Guidance Roadmap */}
          <div className="mt-14 text-center">
            <span className="text-xs font-extrabold tracking-widest text-blue-600 uppercase">
              College Admission Guidance
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#071734] sm:text-3xl">
              Structured Support From Score to Seat Allotment
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guidanceSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-blue-600">
                    STEP {step.step}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#071734]">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Dark Navy CTA Banner */}
      <section className="bg-white pb-16 pt-4">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#06142e] via-[#0a224d] to-[#06142e] px-6 py-10 text-center text-white shadow-xl sm:px-12">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to Take the Next Step?</h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-300">
              Join our WhatsApp group for the latest CAP round updates, cutoff info, and direct
              counsellor Q&amp;A.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-600"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Join WhatsApp Group
                <ExternalLink className="h-4 w-4" />
              </button>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View Counselling Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

