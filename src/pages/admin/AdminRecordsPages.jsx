import { useEffect, useState } from 'react';
import { Search, FileSpreadsheet, ExternalLink } from 'lucide-react';
import { toast } from 'react-toastify';
import AdminLayout from './AdminLayout';
import {
  fetchAdminPredictors,
  fetchAdminEnquiries,
  updateAdminEnquiryStatus,
  fetchAdminPayments,
  fetchAdminDocuments,
  updateAdminDocumentStatus,
  fetchAdminBookings,
  updateAdminBooking,
  fetchAdminAuditLogs,
  downloadExcelExport,
} from '../../services/adminService';
import { openProtectedDocument } from '../../services/contentService';
import { useDebounce } from '../../hooks/useDebounce';
import { extractErrorMessage } from '../../services/api';
import { formatCurrencyINR, formatDate, formatFileSize } from '../../utils/formatters';

function ExportButton({ label, exportPath, defaultFile }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await downloadExcelExport(exportPath, {}, defaultFile);
          toast.success('Excel file downloaded!');
        } catch (err) {
          toast.error(extractErrorMessage(err));
        } finally {
          setBusy(false);
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
    >
      <FileSpreadsheet className="h-4 w-4" />
      {busy ? 'Exporting...' : label}
    </button>
  );
}

export function AdminPredictorsPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [exam, setExam] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const debounced = useDebounce(search, 300);

  useEffect(() => {
    setLoading(true);
    fetchAdminPredictors({ search: debounced || undefined, exam: exam !== 'ALL' ? exam : undefined, limit: 50 })
      .then((res) => setItems(res.predictors || []))
      .catch((err) => toast.error(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [debounced, exam]);

  return (
    <AdminLayout
      title="College Predictor Records"
      subtitle="All student predictor submissions stored in PostgreSQL"
      actions={
        <ExportButton
          label="Export College Predictor Records"
          exportPath="predictors"
          defaultFile="nextorbit-predictor-records.xlsx"
        />
      }
    >
      <div className="mb-5 flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student, course, or city..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={exam}
          onChange={(e) => setExam(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
        >
          <option value="ALL">All Exams</option>
          <option value="MHT-CET">MHT-CET</option>
          <option value="JEE Main">JEE Main</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-soft-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-[#f8fbff] font-bold text-[#071734]">
              <tr>
                <th className="px-4 py-3.5">Student</th>
                <th className="px-3 py-3.5">Exam &amp; Percentile</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Preferred Course &amp; City</th>
                <th className="px-3 py-3.5">Budget</th>
                <th className="px-4 py-3.5">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">Loading...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">No records found.</td></tr>
              ) : (
                items.map((pr) => (
                  <tr key={pr.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#071734]">{pr.fullName}</div>
                      <div className="text-[11px] text-slate-500">{pr.email} · {pr.phone}</div>
                    </td>
                    <td className="px-3 py-3">
                      {pr.entranceExam}: <strong>{pr.percentile ? `${pr.percentile}%` : pr.score}</strong>
                    </td>
                    <td className="px-3 py-3">{pr.category}</td>
                    <td className="px-3 py-3">{pr.preferredCourse} · {pr.preferredCity || 'Any'}</td>
                    <td className="px-3 py-3">{formatCurrencyINR(pr.budget)}</td>
                    <td className="px-4 py-3 text-slate-500">{formatDate(pr.createdAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const debounced = useDebounce(search, 300);

  const load = () => {
    setLoading(true);
    fetchAdminEnquiries({ search: debounced || undefined, status: status !== 'ALL' ? status : undefined, limit: 50 })
      .then((res) => setEnquiries(res.enquiries || []))
      .catch((err) => toast.error(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [debounced, status]);

  return (
    <AdminLayout
      title="Contact Enquiries"
      subtitle="Manage student messages and doubt submissions"
      actions={
        <ExportButton
          label="Export Contact Enquiries"
          exportPath="enquiries"
          defaultFile="nextorbit-contact-enquiries.xlsx"
        />
      }
    >
      <div className="mb-5 flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone, or subject..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
        >
          <option value="ALL">All Statuses</option>
          <option value="NEW">NEW</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="RESOLVED">RESOLVED</option>
        </select>
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="rounded-2xl bg-white p-8 text-center text-xs text-slate-500">Loading...</div>
        ) : enquiries.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center text-xs text-slate-500">No enquiries found.</div>
        ) : (
          enquiries.map((enq) => (
            <div key={enq.id} className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#071734]">{enq.subject}</h3>
                  <p className="text-xs text-slate-500">
                    {enq.name} · {enq.email} · {enq.phone} · {formatDate(enq.createdAt)}
                  </p>
                </div>
                <select
                  value={enq.status}
                  onChange={async (e) => {
                    const nextStatus = e.target.value;
                    await updateAdminEnquiryStatus(enq.id, nextStatus);
                    setEnquiries((prev) =>
                      prev.map((item) => (item.id === enq.id ? { ...item, status: nextStatus } : item))
                    );
                    toast.success('Enquiry status updated.');
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="RESOLVED">RESOLVED</option>
                </select>
              </div>
              <p className="mt-3 text-sm text-slate-700">{enq.message}</p>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}

export function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const debounced = useDebounce(search, 300);

  useEffect(() => {
    setLoading(true);
    fetchAdminPayments({ search: debounced || undefined, status: status !== 'ALL' ? status : undefined, limit: 50 })
      .then((res) => setPayments(res.payments || []))
      .catch((err) => toast.error(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [debounced, status]);

  return (
    <AdminLayout
      title="Payment Records"
      subtitle="Verified Razorpay transactions and pending orders"
      actions={
        <ExportButton
          label="Export Payment Records"
          exportPath="payments"
          defaultFile="nextorbit-payment-records.xlsx"
        />
      }
    >
      <div className="mb-5 flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student, email, or transaction ID..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
        >
          <option value="ALL">All Statuses</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="PENDING">PENDING</option>
          <option value="FAILED">FAILED</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-soft-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-[#f8fbff] font-bold text-[#071734]">
              <tr>
                <th className="px-4 py-3.5">Student</th>
                <th className="px-3 py-3.5">Plan</th>
                <th className="px-3 py-3.5">Amount</th>
                <th className="px-3 py-3.5">Transaction / Order ID</th>
                <th className="px-3 py-3.5">Status</th>
                <th className="px-4 py-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">Loading...</td></tr>
              ) : payments.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">No payment records found.</td></tr>
              ) : (
                payments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#071734]">{p.user?.name}</div>
                      <div className="text-[11px] text-slate-500">{p.user?.email}</div>
                    </td>
                    <td className="px-3 py-3">{p.plan?.name}</td>
                    <td className="px-3 py-3 font-semibold">{formatCurrencyINR(p.amount)}</td>
                    <td className="px-3 py-3 font-mono text-[11px]">
                      {p.transactionId || p.razorpayOrderId || '—'}
                    </td>
                    <td className="px-3 py-3">{p.paymentStatus}</td>
                    <td className="px-4 py-3 text-slate-500">{formatDate(p.createdAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminDocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const debounced = useDebounce(search, 300);

  useEffect(() => {
    setLoading(true);
    fetchAdminDocuments({ search: debounced || undefined, status: status !== 'ALL' ? status : undefined, limit: 50 })
      .then((res) => setDocuments(res.documents || []))
      .catch((err) => toast.error(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [debounced, status]);

  return (
    <AdminLayout
      title="Document Records"
      subtitle="Protected document verification (files are served strictly behind JWT authorization)"
      actions={
        <ExportButton
          label="Export Document Records"
          exportPath="documents"
          defaultFile="nextorbit-document-records.xlsx"
        />
      }
    >
      <div className="mb-5 flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student or document title..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">PENDING</option>
          <option value="VERIFIED">VERIFIED</option>
          <option value="REJECTED">REJECTED</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-soft-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-[#f8fbff] font-bold text-[#071734]">
              <tr>
                <th className="px-4 py-3.5">Student</th>
                <th className="px-3 py-3.5">Document</th>
                <th className="px-3 py-3.5">Size</th>
                <th className="px-3 py-3.5">Uploaded</th>
                <th className="px-3 py-3.5">Secure File</th>
                <th className="px-4 py-3.5">Verification Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">Loading...</td></tr>
              ) : documents.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">No documents found.</td></tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc.id}>
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#071734]">{doc.user?.name}</div>
                      <div className="text-[11px] text-slate-500">{doc.user?.email}</div>
                    </td>
                    <td className="px-3 py-3 font-medium">{doc.documentName}</td>
                    <td className="px-3 py-3 text-slate-500">{formatFileSize(doc.fileSize) || '—'}</td>
                    <td className="px-3 py-3 text-slate-500">{formatDate(doc.uploadedAt)}</td>
                    <td className="px-3 py-3">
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
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={doc.verificationStatus}
                        onChange={async (e) => {
                          const next = e.target.value;
                          await updateAdminDocumentStatus(doc.id, { verificationStatus: next });
                          setDocuments((prev) =>
                            prev.map((d) =>
                              d.id === doc.id ? { ...d, verificationStatus: next } : d
                            )
                          );
                          toast.success(`Document marked ${next}.`);
                        }}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="VERIFIED">VERIFIED</option>
                        <option value="REJECTED">REJECTED</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchAdminBookings({ status: status !== 'ALL' ? status : undefined, limit: 50 })
      .then((res) => setBookings(res.bookings || []))
      .catch((err) => toast.error(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <AdminLayout
      title="Counselling Bookings"
      subtitle="Manage 1-on-1 counselling session requests and mentor assignments"
    >
      <div className="mb-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow">
        <span className="text-xs font-semibold text-slate-600">
          Filter by booking status:
        </span>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
        >
          <option value="ALL">All Bookings</option>
          <option value="PENDING">PENDING</option>
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="rounded-2xl bg-white p-8 text-center text-xs text-slate-500">Loading...</div>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center text-xs text-slate-500">No bookings yet.</div>
        ) : (
          bookings.map((b) => (
            <div key={b.id} className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#071734]">
                    {b.studentName} · <span className="text-blue-600">{b.counsellingType}</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    {b.email} · {b.phone} · Date: {formatDate(b.preferredDate)} ({b.preferredSlot})
                  </p>
                  {b.notes && <p className="mt-2 text-xs text-slate-700">{b.notes}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder="Assign mentor..."
                    defaultValue={b.assignedMentor || ''}
                    onBlur={async (e) => {
                      const mentor = e.target.value.trim();
                      if (mentor !== (b.assignedMentor || '')) {
                        await updateAdminBooking(b.id, { assignedMentor: mentor });
                        toast.success('Mentor updated.');
                      }
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                  />
                  <select
                    value={b.status}
                    onChange={async (e) => {
                      const next = e.target.value;
                      await updateAdminBooking(b.id, { status: next });
                      setBookings((prev) =>
                        prev.map((item) => (item.id === b.id ? { ...item, status: next } : item))
                      );
                      toast.success('Booking status updated.');
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}

export function AdminAuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminAuditLogs(60)
      .then((res) => setLogs(res || []))
      .catch((err) => toast.error(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout
      title="Security Audit Log"
      subtitle="Recorded administrative modifications, status changes, and Excel exports"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-soft-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-[#f8fbff] font-bold text-[#071734]">
              <tr>
                <th className="px-4 py-3.5">Timestamp</th>
                <th className="px-3 py-3.5">Admin</th>
                <th className="px-3 py-3.5">Action</th>
                <th className="px-3 py-3.5">Target</th>
                <th className="px-3 py-3.5">Details</th>
                <th className="px-4 py-3.5">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">Loading...</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-500">No audit logs recorded yet.</td></tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="px-3 py-3 font-medium">{log.admin?.email}</td>
                    <td className="px-3 py-3 font-mono font-bold text-blue-700">{log.action}</td>
                    <td className="px-3 py-3">{log.targetType} {log.targetId ? `#${log.targetId}` : ''}</td>
                    <td className="px-3 py-3 text-slate-600">{log.details || '—'}</td>
                    <td className="px-4 py-3 font-mono text-slate-400">{log.ipAddress || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

