import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Sparkles,
  MessageSquare,
  CreditCard,
  FileCheck2,
  Calendar,
  Building2,
  BookOpen,
  ShieldAlert,
  FileSpreadsheet,
  Menu,
  X,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { downloadExcelExport } from '../../services/adminService';
import { extractErrorMessage } from '../../services/api';

const sidebarItems = [
  { to: '/admin', label: 'Dashboard Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/students', label: 'All Students', icon: Users },
  { to: '/admin/predictors', label: 'Predictor Records', icon: Sparkles },
  { to: '/admin/enquiries', label: 'Contact Enquiries', icon: MessageSquare },
  { to: '/admin/payments', label: 'Payment Records', icon: CreditCard },
  { to: '/admin/documents', label: 'Document Records', icon: FileCheck2 },
  { to: '/admin/bookings', label: 'Counselling Bookings', icon: Calendar },
  { to: '/admin/colleges', label: 'Colleges & Cutoffs', icon: Building2 },
  { to: '/admin/content', label: 'Alumni, FAQs & Plans', icon: BookOpen },
  { to: '/admin/audit-logs', label: 'Security Audit Log', icon: ShieldAlert },
];

export default function AdminLayout({ title, subtitle, actions, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [exportingAll, setExportingAll] = useState(false);

  const handleExportComplete = async () => {
    setExportingAll(true);
    try {
      await downloadExcelExport('all', {}, 'nextorbit-complete-student-report.xlsx');
      toast.success('Complete multi-sheet Excel report downloaded!');
    } catch (err) {
      toast.error(extractErrorMessage(err, 'Failed to export report.'));
    } finally {
      setExportingAll(false);
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="mb-4 flex items-center gap-3 px-2">
          <img
            src="/images/nextorbit-logo.png"
            alt="NextOrbit Logo"
            className="h-10 w-10 flex-shrink-0 rounded-full object-contain ring-2 ring-sky-400/80 shadow-md shadow-sky-500/20"
          />
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-widest text-sky-400">
              Admin Console
            </span>
            <h2 className="text-base font-extrabold text-white">NextOrbit CRM</h2>
          </div>
        </div>
        <nav className="space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#1d75ff] text-white shadow-md shadow-blue-600/25'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={handleExportComplete}
          disabled={exportingAll}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
        >
          {exportingAll ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <FileSpreadsheet className="h-4 w-4" />
          )}
          Export Complete Report
        </button>
        <Link
          to="/"
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Site
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f8ff]">
      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 bg-[#06142e] text-white lg:block lg:min-h-[calc(100vh-65px)]">
          {navContent}
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-950/60"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="relative z-10 w-64 bg-[#06142e] text-white shadow-2xl">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
              {navContent}
            </aside>
          </div>
        )}

        {/* Main Workspace */}
        <div className="min-w-0 flex-1">
          <div className="border-b border-slate-200 bg-white px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open Admin Menu"
                  className="rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <div>
                  <h1 className="text-xl font-extrabold text-[#071734] sm:text-2xl">{title}</h1>
                  {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
                </div>
              </div>
              {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

