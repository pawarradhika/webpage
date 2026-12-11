import { Link } from 'react-router-dom';
import {
  Shield,
  Heart,
  Compass,
  Clock,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight,
  Building2,
  MapPin,
} from 'lucide-react';
import Hero from '../components/Hero';

const placedStudents = [
  {
    name: 'Nilesh Bavaskar',
    college: 'VIT Bibewadi',
    city: 'Pune',
    image: '/images/students/nilesh-bavaskar.jpg',
  },
  {
    name: 'Kartik Pawar',
    college: 'PCCOE',
    city: 'Ravet',
    image: '/images/students/karti-pawar.jpg',
  },
  {
    name: 'Mayur Savakare',
    college: 'MIT',
    city: 'Alandi',
    image: '/images/students/mayur-savakare.jpg',
  },
  {
    name: 'Harshit Deshpande',
    college: 'Modern College',
    city: 'Pune',
    image: '/images/students/harshit-deshpande.jpg',
  },
  {
    name: 'Radhesh Kulkarni',
    college: 'JSPM, Nahre',
    city: 'Pune',
    image: '/images/students/radhesh-kulkarni.jpg',
  },
  {
    name: 'Rajnandini Magar',
    college: 'Vidya Pratishthan',
    city: 'Baramati',
    image: '/images/students/rajnandini-magar.jpg',
  },
  {
    name: 'Devesh Nikam',
    college: 'Deogiri College',
    city: 'Sambhajinagar',
    image: '/images/students/devesh-nikam.jpg',
  },
  {
    name: 'Kushal More',
    college: 'MIT',
    city: 'Sambhajinagar',
    image: '/images/students/kushal-more.jpg',
  },
];

const values = [
  { icon: Shield, title: 'Honesty', desc: 'No false promises' },
  { icon: Heart, title: 'Student First', desc: 'Your goals, our priority' },
  { icon: Compass, title: 'Expert Guidance', desc: 'Based on real experience' },
  { icon: Clock, title: 'Long-Term Support', desc: 'Even after admission' },
];

const trustPoints = [
  'Data-backed shortlisting using authentic historical CAP cutoff records',
  'Mentors who personally cleared MHT-CET and studied at COEP & ICEM',
  'Zero hidden college tie-ups or biased donation recommendations',
  'Dedicated support for documents, TFWS & spot rounds',
];

export default function About() {
  return (
    <div className="bg-white">
      <Hero
        title="About"
        highlightText="NextOrbit"
        subtitle="Two Friends. One Mission."
        breadcrumb="About Us"
        backgroundImage="/images/hero-about.jpg"
        rightContent={
          <div className="hidden lg:flex lg:justify-end">
            <div className="rounded-2xl border border-white/10 bg-[#051026]/45 px-5 py-3 text-right backdrop-blur-xs">
              <p
                className="text-2xl font-bold text-sky-200 -rotate-2"
                style={{ fontFamily: 'var(--font-hand)' }}
              >
                Vinit &amp; Sham
                <br />
                COEP &amp; ICEM Pune
              </p>
            </div>
          </div>
        }
      />

      {/* Our Story & Our Founders */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-[#071734]">Our Story</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We started NextOrbit with a simple goal — to help MHT-CET and engineering aspirants
              get the best guidance, just like we wished we had. Having gone through the same
              confusion, stress, and uncertainty during CAP rounds, we understand what you&apos;re
              going through.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              That&apos;s why we built NextOrbit — a platform that gives you clear guidance, honest
              advice, smart college predictions, and complete support throughout your admission
              journey.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-[#f8fbff] p-6 card-soft-shadow">
              <h3 className="text-center text-lg font-extrabold text-[#071734]">Our Founders</h3>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
                <div className="text-center">
                  <img
                    src="/images/founder-vinit.jpeg"
                    alt="vinit"
                    className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-md"
                  />
                  <h4 className="mt-3 text-base font-bold text-[#071734]">Vinit Jojare</h4>
                  <p className="text-xs font-semibold text-blue-600">COEP , Pune</p>
                </div>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                  +
                </span>

                <div className="text-center">
                  <img
                    src="/images/founder-sham.jpeg"
                    alt="sham"
                    className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-md"
                  />
                  <h4 className="mt-3 text-base font-bold text-[#071734]">Sham Pawar</h4>
                  <p className="text-xs font-semibold text-blue-600">ICEM , Pune</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Founders Quote Card */}
        <div className="mt-10 rounded-2xl border border-blue-100 bg-[#f0f6ff] p-7 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="text-5xl font-black leading-none text-blue-600">“</span>
            <div className="flex-1">
              <p className="text-base font-medium leading-relaxed text-[#071734] sm:text-lg">
                We&apos;ve sat exactly where you are sitting right now. We cracked the code to the
                admission process so you don&apos;t have to. Let&apos;s get you into the college
                you actually deserve.
              </p>
              <p className="mt-4 text-right text-sm font-bold text-[#071734]">
                — Vinit &amp; Sham
                <span className="block text-xs font-normal text-slate-500">
                  Founders, NextOrbit
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#071734]">Our Mission</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To replace admission anxiety with clarity by providing every student accurate cutoff
              insights, transparent option-form strategies, and accessible mentorship regardless of
              their background.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#071734]">Our Vision</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To become India&apos;s most trusted student-first admission platform where every
              applicant secures the best possible college and branch aligned with their career goals.
            </p>
          </div>
        </div>

        {/* Dark Navy Our Values Banner */}
        <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#06142e] via-[#0b234e] to-[#06142e] p-8 text-white shadow-xl sm:p-10">
          <h3 className="text-xl font-extrabold">Our Values</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-base font-bold">{val.title}</h4>
                  <p className="mt-1 text-xs text-slate-300">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Students, Our Pride — Selected Students */}
        <div className="mt-14">
          <div className="text-center">
            <span className="text-xs font-extrabold tracking-widest text-blue-600 uppercase">
              Selected Students
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#071734] sm:text-3xl">
              Our Students, Our Pride
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              Students guided by NextOrbit who secured admissions across leading engineering and
              professional colleges in Maharashtra.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {placedStudents.map((student) => (
              <div
                key={`${student.name}-${student.college}`}
                className="rounded-2xl border border-slate-200 bg-[#f8fbff] p-4 text-center card-soft-shadow transition hover:-translate-y-0.5 hover:border-blue-200"
              >
                <img
                  src={student.image}
                  alt={`${student.name} - ${student.college}`}
                  className="mx-auto h-20 w-20 rounded-full object-cover object-top ring-4 ring-white shadow-sm"
                />
                <h4 className="mt-2.5 text-sm font-bold text-[#071734]">{student.name}</h4>
                <div className="mt-1 flex items-center justify-center gap-1 text-xs font-semibold text-blue-600">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{student.college}</span>
                </div>
                <div className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-medium text-slate-500">
                  <MapPin className="h-3 w-3 shrink-0 text-blue-500" />
                  <span>{student.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Students Trust Us */}
        <div className="mt-14 grid items-center gap-8 rounded-2xl border border-slate-200 bg-[#f8fbff] p-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-extrabold tracking-widest text-blue-600 uppercase">
              Why Students Trust Us
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#071734]">
              Student-Led, Data-Backed, Zero Bias
            </h3>
            <ul className="mt-5 space-y-3">
              {trustPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <Link
              to="/college-predictor"
              className="inline-flex items-center gap-2 rounded-full bg-[#1d75ff] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
            >
              Launch College Predictor
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Talk to Our Team →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

