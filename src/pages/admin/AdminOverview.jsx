import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  MessageSquare,
  Sparkles,
  CreditCard,
  FileCheck2,
  Calendar,
  Building2,
  FileSpreadsheet,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { toast } from 'react-toastify';
import AdminLayout from './AdminLayout';
import { fetchAdminDashboard, downloadExcelExport } from '../../services/adminService';
import { extractErrorMessage } from '../../services/api';
import { formatCurrencyINR, formatDate } from '../../utils/formatters';

export default function AdminOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminDashboard();
      setData(res);
    } catch (err) {
      toast.error(extractErrorMessage(err, 'Failed to load dashboard metrics.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleExportAll = async () => {
    setExporting(true);
    try {
      await downloadExcelExport('all', {}, 'nextorbit-complete-student-report.xlsx');
      toast.success('Complete multi-sheet report downloaded!');
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setExporting(false);
    }
  };

  const kpis = [
    {
      label: 'Total Registered Students',
      value: data?.totalStudents ?? 0,
      icon: Users,
      color: 'bg-blue-50 text-blue-600',
      to: '/admin/students',
    },
    {
      label: 'Total Contact Enquiries',
      value: data?.totalEnquiries ?? 0,
      sub: `${data?.pendingEnquiries ?? 0} new`,
      icon: MessageSquare,
      color: 'bg-indigo-50 text-indigo-600',
      to: '/admin/enquiries',
    },
    {
      label: 'Total Predictor Submissions',
      value: data?.totalPredictorSubmissions ?? 0,
      icon: Sparkles,
      color: 'bg-sky-50 text-sky-600',
      to: '/admin/predictors',
    },
    {
      label: 'Total Verified Payments',
      value: data?.totalVerifiedPayments ?? 0,
      sub: formatCurrencyINR(data?.totalRevenue ?? 0),
      icon: CreditCard,
      color: 'bg-emerald-50 text-emerald-600',
      to: '/admin/payments',
    },
    {
      label: 'Uploaded Documents',
      value: data?.totalDocuments ?? 0,
      sub: `${data?.pendingDocuments ?? 0} pending review`,
      icon: FileCheck2,
      color: 'bg-amber-50 text-amber-600',
      to: '/admin/documents',
    },
    {
      label: 'Counselling Bookings',
      value: data?.totalBookings ?? 0,
      sub: `${data?.pendingBookings ?? 0} pending`,
      icon: Calendar,
      color: 'bg-purple-50 text-purple-600',
      to: '/admin/bookings',
    },
    {
      label: 'Colleges in Database',
      value: data?.totalColleges ?? 0,
      sub: `${data?.totalCourses ?? 0} courses · ${data?.totalCutoffs ?? 0} cutoffs`,
      icon: Building2,
      color: 'bg-slate-100 text-slate-700',
      to: '/admin/colleges',
    },
  ];

  return (
    <AdminLayout
      title="Admin Dashboard Overview"
      subtitle="Live metrics directly from Supabase PostgreSQL via Prisma ORM"
      actions={
        <>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleExportAll}
            disabled={exporting}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Export Complete Student Report
          </button>
        </>
      }
    >
      {loading && !data ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <Link
                  key={kpi.label}
                  to={kpi.to}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow transition hover:-translate-y-0.5 hover:border-blue-300"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${kpi.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:text-blue-600" />
                  </div>
                  <div className="mt-3 text-2xl font-extrabold text-[#071734]">{kpi.value}</div>
                  <div className="text-xs font-semibold text-slate-600">{kpi.label}</div>
                  {kpi.sub && <div className="mt-0.5 text-[11px] text-slate-400">{kpi.sub}</div>}
                </Link>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Recent Registrations */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-[#071734]">Recent Registrations</h2>
                <Link
                  to="/admin/students"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  View All Students →
                </Link>
              </div>
              {data?.recentRegistrations?.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">No students registered yet.</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-100 text-slate-500">
                      <tr>
                        <th className="py-2 pr-3">ID</th>
                        <th className="py-2 pr-3">Student</th>
                        <th className="py-2 pr-3">Course</th>
                        <th className="py-2 pr-3">Status</th>
                        <th className="py-2">Registered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {data?.recentRegistrations?.map((st) => (
                        <tr key={st.id} className="hover:bg-slate-50">
                          <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-500">
                            {st.studentCode}
                          </td>
                          <td className="py-2.5 pr-3">
                            <Link
                              to={`/admin/students/${st.id}`}
                              className="font-semibold text-[#071734] hover:text-blue-600"
                            >
                              {st.name}
                            </Link>
                            <div className="text-[11px] text-slate-500">{st.email}</div>
                          </td>
                          <td className="py-2.5 pr-3 text-slate-600">{st.course || '—'}</td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                st.accountStatus === 'ACTIVE'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : st.accountStatus === 'SUSPENDED'
                                  ? 'bg-red-50 text-red-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {st.accountStatus}
                            </span>
                          </td>
                          <td className="py-2.5 text-slate-500">{formatDate(st.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Recent Enquiries */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow lg:col-span-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-[#071734]">Recent Enquiries</h2>
                <Link
                  to="/admin/enquiries"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Manage Enquiries →
                </Link>
              </div>
              {data?.recentEnquiries?.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">No enquiries submitted yet.</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {data?.recentEnquiries?.map((enq) => (
                    <div
                      key={enq.id}
                      className="rounded-xl border border-slate-100 bg-[#f8fbff] p-3.5 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-[#071734]">{enq.subject}</span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            enq.status === 'RESOLVED'
                              ? 'bg-emerald-100 text-emerald-700'
                              : enq.status === 'IN_PROGRESS'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {enq.status}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {enq.name} · {enq.phone} · {formatDate(enq.createdAt)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Security Audit Logs */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-[#071734]">Recent Admin Audit Trail</h2>
              <Link
                to="/admin/audit-logs"
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Full Audit Log →
              </Link>
            </div>
            {data?.recentAuditLogs?.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">
                No admin audit events recorded yet. Actions like edits, status updates, and Excel
                exports appear here automatically.
              </p>
            ) : (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {data?.recentAuditLogs?.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0 pr-2">
                      <span className="font-bold text-[#071734]">{log.action}</span>
                      <p className="truncate text-[11px] text-slate-500">
                        {log.details || `${log.targetType} #${log.targetId || ''}`}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] text-slate-400">
                      {formatDate(log.createdAt)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

