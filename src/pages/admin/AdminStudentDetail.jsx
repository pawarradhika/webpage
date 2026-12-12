import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader2, ExternalLink } from 'lucide-react';
import { toast } from 'react-toastify';
import AdminLayout from './AdminLayout';
import { fetchAdminStudentById, updateAdminStudent } from '../../services/adminService';
import { openProtectedDocument } from '../../services/contentService';
import { extractErrorMessage } from '../../services/api';
import { formatCurrencyINR, formatDate } from '../../utils/formatters';

export default function AdminStudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminStudentById(id);
      setStudent(data);
      setForm({
        name: data.name || '',
        email: data.email || '',
        phone: data.phone || '',
        accountStatus: data.accountStatus || 'ACTIVE',
        course: data.course || '',
        city: data.city || '',
        state: data.state || '',
        entranceExam: data.entranceExam || 'MHT-CET',
        percentile: data.percentile ?? '',
        category: data.category || 'OPEN',
      });
    } catch (err) {
      toast.error(extractErrorMessage(err, 'Unable to load student details.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateAdminStudent(id, form);
      toast.success('Student profile updated!');
      load();
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title={student ? `${student.name} (${student.studentCode})` : 'Student Details'}
      subtitle={student ? `Registered on ${formatDate(student.createdAt)}` : 'Loading...'}
      actions={
        <Link
          to="/admin/students"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Students
        </Link>
      }
    >
      {loading || !student ? (
        <div className="rounded-2xl bg-white p-10 text-center text-sm text-slate-500">
          Loading student profile...
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Edit Form */}
          <form
            onSubmit={handleSave}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow lg:col-span-5"
          >
            <h2 className="text-base font-bold text-[#071734]">Edit Student &amp; Account Status</h2>
            <div className="space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Phone</label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="\d{10}"
                    title="Enter a valid 10-digit mobile number"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Account Status</label>
                  <select
                    value={form.accountStatus}
                    onChange={(e) => setForm((p) => ({ ...p, accountStatus: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="PENDING_VERIFICATION">PENDING_VERIFICATION</option>
                    <option value="SUSPENDED">SUSPENDED</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="OBC">OBC</option>
                    <option value="EWS">EWS</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700">Preferred Course</label>
                <input
                  type="text"
                  value={form.course}
                  onChange={(e) => setForm((p) => ({ ...p, course: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">State</label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Percentile</label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.percentile}
                    onChange={(e) => setForm((p) => ({ ...p, percentile: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Student Details
              </button>
            </div>
          </form>

          {/* Activity History */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
              <h3 className="text-base font-bold text-[#071734]">
                Predictor Submissions ({student.profiles?.length || 0})
              </h3>
              {student.profiles?.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">No predictor submissions yet.</p>
              ) : (
                <div className="mt-3 space-y-2 text-xs">
                  {student.profiles.map((p) => (
                    <div key={p.id} className="rounded-xl bg-slate-50 p-3">
                      <div className="flex justify-between font-bold text-[#071734]">
                        <span>
                          {p.entranceExam} · {p.percentile ?? p.score} ({p.category})
                        </span>
                        <span className="text-slate-400">{formatDate(p.createdAt)}</span>
                      </div>
                      <p className="mt-1 text-slate-600">
                        {p.preferredCourse} · {p.preferredCity}, {p.preferredState} · Budget:{' '}
                        {formatCurrencyINR(p.budget)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
              <h3 className="text-base font-bold text-[#071734]">
                Documents ({student.documents?.length || 0})
              </h3>
              {student.documents?.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">No uploaded documents.</p>
              ) : (
                <div className="mt-3 space-y-2 text-xs">
                  {student.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5"
                    >
                      <div>
                        <p className="font-semibold text-[#071734]">{doc.documentName}</p>
                        <p className="text-[11px] text-slate-500">
                          {doc.verificationStatus} · {formatDate(doc.uploadedAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openProtectedDocument(doc.id, doc.documentName).catch((err) =>
                            toast.error(extractErrorMessage(err))
                          )
                        }
                        className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                      >
                        Secure View
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
                <h3 className="text-sm font-bold text-[#071734]">
                  Payments ({student.payments?.length || 0})
                </h3>
                {student.payments?.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500">No payment records.</p>
                ) : (
                  <div className="mt-2 space-y-2 text-xs">
                    {student.payments.map((p) => (
                      <div key={p.id} className="rounded-lg bg-slate-50 p-2.5">
                        <div className="font-bold">{p.plan?.name}</div>
                        <div>
                          {formatCurrencyINR(p.amount)} · {p.paymentStatus}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
                <h3 className="text-sm font-bold text-[#071734]">
                  Bookings ({student.bookings?.length || 0})
                </h3>
                {student.bookings?.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500">No counselling bookings.</p>
                ) : (
                  <div className="mt-2 space-y-2 text-xs">
                    {student.bookings.map((b) => (
                      <div key={b.id} className="rounded-lg bg-slate-50 p-2.5">
                        <div className="font-bold">{b.counsellingType}</div>
                        <div>
                          {formatDate(b.preferredDate)} · {b.status}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

