import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PREDICTOR_EXTERNAL_URL } from '../data/predictorConfig';

export default function Login() {
  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.assign(PREDICTOR_EXTERNAL_URL);
  };

  return (
    <div className="min-h-[82vh] bg-gradient-to-b from-[#06142e] via-[#0b224b] to-[#f4f8ff] px-4 py-14">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#091228] ring-2 ring-sky-400/80 shadow-lg shadow-sky-500/20">
          <img src="/images/nextorbit-logo.png" alt="NextOrbit" className="h-full w-full object-cover" />
        </div>
        <div className="text-center">
          <h1 className="mt-4 text-2xl font-extrabold text-[#071734]">Sign In to NextOrbit</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Enter your details to continue to the College Predictor. They won&apos;t be sent to the
            NextOrbit database; sign-in happens on the predictor.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1 block text-xs font-semibold text-slate-700">
              Email or Mobile Number
            </label>
            <input
              id="login-email"
              type="text"
              required
              autoComplete="username"
              placeholder="student@nextorbit.in"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="mb-1 block text-xs font-semibold text-slate-700">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              minLength={6}
              maxLength={10}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
          >
            Sign In
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-600">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-blue-600 hover:underline">
            Create Student Account
          </Link>
        </p>

        <p className="mt-6 text-center text-xs text-slate-600">
          <Link to="/" className="font-semibold text-blue-600 hover:underline">
            Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
}
