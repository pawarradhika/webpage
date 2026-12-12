import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PREDICTOR_EXTERNAL_URL } from '../data/predictorConfig';

export default function Login() {
  return (
    <div className="min-h-[82vh] bg-gradient-to-b from-[#06142e] via-[#0b224b] to-[#f4f8ff] px-4 py-14">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#091228] ring-2 ring-sky-400/80 shadow-lg shadow-sky-500/20">
          <img src="/images/nextorbit-logo.png" alt="NextOrbit" className="h-full w-full object-cover" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-[#071734]">Sign In to NextOrbit</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Continue to the College Predictor to sign in. This page won&apos;t send your sign-in details
          to the NextOrbit database.
        </p>

        <a
          href={PREDICTOR_EXTERNAL_URL}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
        >
          Continue to College Predictor
          <ArrowRight className="h-4 w-4" />
        </a>

        <p className="mt-6 text-center text-xs text-slate-600">
          <Link to="/" className="font-semibold text-blue-600 hover:underline">
            Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
}
