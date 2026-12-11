import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  BookmarkCheck,
  FileText,
  CreditCard,
  ArrowRight,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import {
  fetchLatestPredictorResults,
  fetchShortlists,
  removeFromShortlist,
} from '../services/collegeService';
import {
  fetchMyDocuments,
  fetchMyPayments,
  fetchMyBookings,
  openProtectedDocument,
} from '../services/contentService';
import CounsellingBookingModal from '../components/CounsellingBookingModal';
import { formatCurrencyINR, formatDate } from '../utils/formatters';
import { extractErrorMessage } from '../services/api';

export default function StudentDashboard() {
  const { user, isAdmin } = useAuth();
  const [predictor, setPredictor] = useState(null);
  const [shortlists, setShortlists] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadDashboard = () => {
    Promise.all([
      fetchLatestPredictorResults(),
      fetchShortlists(),
      fetchMyDocuments(),
      fetchMyPayments(),
      fetchMyBookings(),
    ])
      .then(([pred, sl, docs, pays, bks]) => {
        setPredictor(pred);
        setShortlists(sl || []);
        setDocuments(docs || []);
        setPayments(pays || []);
        setBookings(bks || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleRemoveShortlist = async (collegeId) => {
    try {
      await removeFromShortlist(collegeId);
      setShortlists((prev) => prev.filter((s) => s.collegeId !== collegeId));
      toast.info('Removed from shortlist.');
    } catch {
      toast.error('Failed to remove college.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8ff] pb-16">
      <div className="bg-[#06142e] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Student Dashboard
            </span>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Welcome back, {user?.name}
            </h1>
            <p className="mt-1 text-xs text-slate-300">{user?.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {isAdmin && (
              <Link
                to="/admin"
                className="rounded-full bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
              >
                Open Admin Console
              </Link>
            )}
            <Link
              to="/college-predictor"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1d75ff] px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-600"
            >
              Run College Predictor
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        ) : (
          <>
            {/* Quick Stat Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
                <Sparkles className="h-6 w-6 text-blue-600" />
                <div className="mt-3 text-2xl font-extrabold text-[#071734]">
                  {predictor?.totalMatches ?? 0}
                </div>
                <div className="text-xs text-slate-500">Matched College Options</div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
                <BookmarkCheck className="h-6 w-6 text-emerald-600" />
                <div className="mt-3 text-2xl font-extrabold text-[#071734]">
                  {shortlists.length}
                </div>
                <div className="text-xs text-slate-500">Shortlisted Colleges</div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
                <FileText className="h-6 w-6 text-indigo-600" />
                <div className="mt-3 text-2xl font-extrabold text-[#071734]">
                  {documents.length}
                </div>
                <div className="text-xs text-slate-500">Uploaded Documents</div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
                <CreditCard className="h-6 w-6 text-amber-600" />
                <div className="mt-3 text-2xl font-extrabold text-[#071734]">
                  {payments.filter((p) => p.paymentStatus === 'COMPLETED').length}
                </div>
                <div className="text-xs text-slate-500">Verified Plans Purchased</div>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              {/* Saved Predictor Profile + Shortlisted Colleges */}
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#071734]">
                      Latest Predictor Profile
                    </h2>
                    <Link
                      to="/college-predictor"
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Update Profile →
                    </Link>
                  </div>
                  {predictor?.profile ? (
                    <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#f8fbff] p-4 text-xs sm:grid-cols-3">
                      <div>
                        <span className="text-slate-500">Exam</span>
                        <p className="font-bold text-[#071734]">{predictor.profile.entranceExam}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Percentile</span>
                        <p className="font-bold text-[#071734]">
                          {predictor.evaluatedPercentile}%ile
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500">Category</span>
                        <p className="font-bold text-[#071734]">{predictor.profile.category}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Preferred City</span>
                        <p className="font-bold text-[#071734]">
                          {predictor.profile.preferredCity}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500">Course</span>
                        <p className="font-bold text-[#071734]">
                          {predictor.profile.preferredCourse}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500">Max Budget</span>
                        <p className="font-bold text-[#071734]">
                          {formatCurrencyINR(predictor.profile.budget)}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-slate-500">
                      No predictor profile submitted yet. Run the College Predictor to get personalized college options.
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
                  <h2 className="text-lg font-bold text-[#071734]">Shortlisted Colleges</h2>
                  {shortlists.length === 0 ? (
                    <p className="mt-3 text-sm text-slate-500">
                      You haven&apos;t saved any colleges yet. Explore the College Predictor to shortlist colleges.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {shortlists.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
                        >
                          <div>
                            <h3 className="text-sm font-bold text-[#071734]">
                              {item.college?.name}
                            </h3>
                            <p className="text-xs text-slate-500">
                              {item.college?.location}, {item.college?.state}
                              {item.courseName ? ` · ${item.courseName}` : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveShortlist(item.collegeId)}
                            className="text-slate-400 hover:text-red-600"
                            title="Remove from shortlist"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Documents & Payments */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#071734]">Uploaded Documents</h2>
                    <Link
                      to="/documents"
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Manage Uploads →
                    </Link>
                  </div>
                  {documents.length === 0 ? (
                    <p className="mt-3 text-sm text-slate-500">No documents uploaded yet.</p>
                  ) : (
                    <div className="mt-4 space-y-2.5">
                      {documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                        >
                          <div className="min-w-0 pr-2">
                            <p className="truncate font-semibold text-[#071734]">
                              {doc.documentName}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {formatDate(doc.uploadedAt)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                doc.verificationStatus === 'VERIFIED'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : doc.verificationStatus === 'REJECTED'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {doc.verificationStatus}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                openProtectedDocument(doc.id, doc.documentName).catch((err) =>
                                  toast.error(extractErrorMessage(err, 'Unable to download document.'))
                                )
                              }
                              className="text-blue-600 hover:text-blue-800"
                              title="Open securely"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#071734]">Counselling Bookings</h2>
                    <button
                      type="button"
                      onClick={() => setBookingModalOpen(true)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      + Book Session
                    </button>
                  </div>
                  {bookings.length === 0 ? (
                    <p className="mt-3 text-sm text-slate-500">No counselling sessions booked yet.</p>
                  ) : (
                    <div className="mt-4 space-y-2.5">
                      {bookings.map((b) => (
                        <div
                          key={b.id}
                          className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                        >
                          <div>
                            <p className="font-bold text-[#071734]">{b.counsellingType}</p>
                            <p className="text-[11px] text-slate-500">
                              {formatDate(b.preferredDate)} · {b.preferredSlot}
                            </p>
                          </div>
                          <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                            {b.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#071734]">Payment Records</h2>
                    <Link
                      to="/pricing"
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      View Plans →
                    </Link>
                  </div>
                  {payments.length === 0 ? (
                    <p className="mt-3 text-sm text-slate-500">No payments made yet.</p>
                  ) : (
                    <div className="mt-4 space-y-2.5">
                      {payments.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                        >
                          <div>
                            <p className="font-bold text-[#071734]">{p.plan?.name}</p>
                            <p className="text-[11px] text-slate-500">
                              {formatCurrencyINR(p.amount)} · {formatDate(p.createdAt)}
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              p.paymentStatus === 'COMPLETED'
                                ? 'bg-emerald-100 text-emerald-700'
                                : p.paymentStatus === 'FAILED'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {p.paymentStatus}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <CounsellingBookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onBooked={() => loadDashboard()}
      />
    </div>
  );
}

