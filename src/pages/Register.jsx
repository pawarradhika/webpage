import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { PREDICTOR_EXTERNAL_URL } from '../data/predictorConfig';

function sanitizePhoneInput(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 10);
}

const ENTRANCE_EXAM_OPTIONS = [
  'MHT CET-PCM',
  'MHT CET-PCB',
  'MAH MCA CET',
  'MAH MBA CET',
  'MH B.Sc. Nursing CET',
];

const CATEGORY_OPTIONS = [
  { value: 'OPEN', label: 'OPEN (General)' },
  { value: 'OBC', label: 'OBC' },
  { value: 'SC', label: 'SC (Scheduled Caste)' },
  { value: 'ST', label: 'ST (Scheduled Tribe)' },
  { value: 'EWS', label: 'EWS (Economically Weaker Section)' },
  { value: 'SEBC', label: 'SEBC (Socially & Educationally Backward)' },
  { value: 'TFWS', label: 'TFWS (Tuition Fee Waiver Scheme)' },
  { value: 'VJ', label: 'VJ (Vimukta Jati)' },
  { value: 'NT-1', label: 'NT-1 (Nomadic Tribe 1)' },
  { value: 'NT-2', label: 'NT-2 (Nomadic Tribe 2)' },
  { value: 'NT-3', label: 'NT-3 (Nomadic Tribe 3)' },
];

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    entranceExam: 'MHT CET-PCM',
    percentile: '',
    category: 'OPEN',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Please enter your full name.');
      return;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      toast.error('Please enter a valid 10-digit mobile number.');
      return;
    }
    const numericPercentile = Number(form.percentile);
    if (
      form.percentile === '' ||
      Number.isNaN(numericPercentile) ||
      numericPercentile < 0 ||
      numericPercentile > 100
    ) {
      toast.error('Please enter a valid percentile between 0 and 100.');
      return;
    }
    setLoading(true);
    window.location.assign(PREDICTOR_EXTERNAL_URL);
  };

  return (
    <div className="min-h-[82vh] bg-gradient-to-b from-[#06142e] via-[#0b224b] to-[#f4f8ff] px-4 py-14">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#091228] ring-2 ring-sky-400/80 shadow-lg shadow-sky-500/20 overflow-hidden">
            <img src="/images/nextorbit-logo.png" alt="NextOrbit" className="h-full w-full object-cover" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#071734]">Enter Student Details</h1>
          <p className="mt-1 text-xs text-slate-500">
            Complete the required details to open the College Predictor. This form does not create or save an account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Mobile Number *
            </label>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              pattern="\d{10}"
              title="Enter a valid 10-digit mobile number"
              required
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: sanitizePhoneInput(e.target.value) }))}
              placeholder="10-digit mobile number"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Entrance Exam
            </label>
            <select
              value={form.entranceExam}
              onChange={(e) => setForm((p) => ({ ...p, entranceExam: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              {ENTRANCE_EXAM_OPTIONS.map((exam) => (
                <option key={exam} value={exam}>
                  {exam}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Percentile *
              </label>
              <input
                type="number"
                required
                step="0.01"
                min="0"
                max="100"
                value={form.percentile}
                onChange={(e) => setForm((p) => ({ ...p, percentile: e.target.value }))}
                placeholder="e.g., 98.5"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Continue to Predictor
          </button>
        </form>
      </div>
    </div>
  );
}

