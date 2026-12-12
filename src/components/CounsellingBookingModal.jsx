import { useEffect, useState } from 'react';
import { X, Calendar, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { createCounsellingBooking } from '../services/contentService';
import { extractErrorMessage } from '../services/api';

const ENTRANCE_EXAM_OPTIONS = [
  'MHT CET-PCM',
  'MHT CET-PCB',
  'MAH MCA CET',
  'MAH MBA CET',
  'MH B.Sc. Nursing CET',
  'Other',
];

export default function CounsellingBookingModal({ isOpen, onClose, onBooked }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    studentName: '',
    email: '',
    phone: '',
    counsellingType: '1-on-1 Admission Counselling',
    entranceExam: 'MHT CET-PCM',
    preferredDate: '',
    preferredSlot: '11:00 AM – 11:45 AM',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((p) => ({
        ...p,
        studentName: p.studentName || user.name || '',
        email: p.email || user.email || '',
        phone: p.phone || user.phone || '',
      }));
    }
  }, [user]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await createCounsellingBooking(form);
      toast.success(res.message || 'Counselling session booked!');
      setConfirmed(true);
      if (onBooked) onBooked(res.data);
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={() => {
            setConfirmed(false);
            onClose();
          }}
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-[#071734]">Book Counselling Session</h3>
            <p className="text-xs text-slate-500">Schedule a 1-on-1 call with a NextOrbit mentor</p>
          </div>
        </div>

        {confirmed ? (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Booking Request Saved
            </div>
            <p className="mt-2 text-xs text-emerald-800">
              Your counselling slot request for <strong>{form.preferredDate}</strong> (
              {form.preferredSlot}) has been stored. Our team will confirm mentor assignment shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmed(false);
                onClose();
              }}
              className="mt-4 w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Student Name *</label>
                <input
                  type="text"
                  required
                  value={form.studentName}
                  onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Mobile Number *</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="\d{10}"
                  title="Enter a valid 10-digit mobile number"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Email *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Session Type *</label>
                <select
                  value={form.counsellingType}
                  onChange={(e) => setForm((p) => ({ ...p, counsellingType: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="1-on-1 Admission Counselling">1-on-1 Admission Counselling</option>
                  <option value="CAP Option Form Strategy">CAP Option Form Strategy</option>
                  <option value="Scholarship & TFWS Guidance">Scholarship &amp; TFWS Guidance</option>
                  <option value="Free Basic Query Call">Free Basic Query Call</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Entrance Exam</label>
                <select
                  value={form.entranceExam}
                  onChange={(e) => setForm((p) => ({ ...p, entranceExam: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  {ENTRANCE_EXAM_OPTIONS.map((exam) => (
                    <option key={exam} value={exam}>
                      {exam}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Preferred Date *</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={form.preferredDate}
                  onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Preferred Time Slot *</label>
                <select
                  value={form.preferredSlot}
                  onChange={(e) => setForm((p) => ({ ...p, preferredSlot: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="10:00 AM – 10:45 AM">10:00 AM – 10:45 AM</option>
                  <option value="11:00 AM – 11:45 AM">11:00 AM – 11:45 AM</option>
                  <option value="02:00 PM – 02:45 PM">02:00 PM – 02:45 PM</option>
                  <option value="04:00 PM – 04:45 PM">04:00 PM – 04:45 PM</option>
                  <option value="06:30 PM – 07:15 PM">06:30 PM – 07:15 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Questions / Notes</label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                placeholder="Mention percentile, target branch, or specific query..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Confirm Booking Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}