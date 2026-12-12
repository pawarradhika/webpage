import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ArrowUpDown,
  FileSpreadsheet,
  Eye,
  Edit3,
  X,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { toast } from 'react-toastify';
import AdminLayout from './AdminLayout';
import {
  fetchAdminStudents,
  updateAdminStudent,
  downloadExcelExport,
} from '../../services/adminService';
import { useDebounce } from '../../hooks/useDebounce';
import { extractErrorMessage } from '../../services/api';
import { formatDate } from '../../utils/formatters';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [exportingKey, setExportingKey] = useState('');

  // Filters & sorting
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 300);

  // Selection & Edit modal
  const [selectedIds, setSelectedIds] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editSaving, setEditSaving] = useState(false);

  const activeFilters = {
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(course !== 'ALL' ? { course } : {}),
    ...(status !== 'ALL' ? { status } : {}),
    ...(fromDate ? { fromDate } : {}),
    ...(toDate ? { toDate } : {}),
    sortBy,
    sortOrder,
  };

  const loadStudents = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminStudents({ ...activeFilters, page, limit: 10 });
      setStudents(res.students || []);
      setPagination(res.pagination || { page: 1, limit: 10, total: 0, totalPages: 1 });
    } catch (err) {
      toast.error(extractErrorMessage(err, 'Failed to fetch students.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [debouncedSearch, course, status, fromDate, toDate, sortBy, sortOrder, page]);

  const toggleSort = (col) => {
    if (sortBy === col) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(col);
      setSortOrder('asc');
    }
    setPage(1);
  };

  const toggleSelectAll = () => {
    const visibleIds = students.map((s) => s.id);
    const allSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => [...new Set([...prev, ...visibleIds])]);
    }
  };

  const toggleRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleQuickStatusChange = async (studentId, nextStatus) => {
    try {
      await updateAdminStudent(studentId, { accountStatus: nextStatus });
      setStudents((prev) =>
        prev.map((s) => (s.id === studentId ? { ...s, accountStatus: nextStatus } : s))
      );
      toast.success('Student account status updated.');
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingStudent) return;
    setEditSaving(true);
    try {
      await updateAdminStudent(editingStudent.id, {
        name: editingStudent.name,
        email: editingStudent.email,
        phone: editingStudent.phone,
        accountStatus: editingStudent.accountStatus,
        course: editingStudent.course,
        city: editingStudent.city,
        state: editingStudent.state,
        entranceExam: editingStudent.entranceExam,
        percentile: editingStudent.percentile,
        category: editingStudent.category,
      });
      toast.success('Student record updated!');
      setEditingStudent(null);
      loadStudents();
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setEditSaving(false);
    }
  };

  const handleExport = async (mode) => {
    if (mode === 'selected' && selectedIds.length === 0) {
      toast.info('Select at least one student checkbox to export selected rows.');
      return;
    }

    setExportingKey(mode);
    try {
      if (mode === 'all') {
        await downloadExcelExport('students', {}, 'nextorbit-all-students.xlsx');
      } else if (mode === 'selected') {
        await downloadExcelExport(
          'students',
          { ids: selectedIds.join(',') },
          'nextorbit-selected-students.xlsx'
        );
      } else if (mode === 'filtered') {
        await downloadExcelExport('students', activeFilters, 'nextorbit-filtered-students.xlsx');
      } else if (mode === 'complete') {
        await downloadExcelExport('all', {}, 'nextorbit-complete-student-report.xlsx');
      }
      toast.success('Excel file downloaded!');
    } catch (err) {
      toast.error(extractErrorMessage(err, 'Excel export failed.'));
    } finally {
      setExportingKey('');
    }
  };

  const allVisibleSelected =
    students.length > 0 && students.every((s) => selectedIds.includes(s.id));

  return (
    <AdminLayout
      title="Student Management"
      subtitle={`Showing ${students.length} of ${pagination.total} registered students`}
      actions={
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleExport('all')}
            disabled={Boolean(exportingKey)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#071734] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0d2859] disabled:opacity-60"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-sky-400" />
            Export All Students
          </button>
          <button
            type="button"
            onClick={() => handleExport('selected')}
            disabled={Boolean(exportingKey)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-60"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Export Selected ({selectedIds.length})
          </button>
          <button
            type="button"
            onClick={() => handleExport('filtered')}
            disabled={Boolean(exportingKey)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-600" />
            Export Filtered Students
          </button>
        </div>
      }
    >
      {/* Filters Bar */}
      <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search ID, name, email, or phone..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={course}
          onChange={(e) => {
            setCourse(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
        >
          <option value="ALL">All Courses</option>
          <option value="Computer">Computer Engineering</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Artificial Intelligence">AI &amp; Data Science</option>
          <option value="Electronics">Electronics &amp; Telecom</option>
          <option value="Mechanical">Mechanical Engineering</option>
        </select>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
        >
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="PENDING_VERIFICATION">PENDING_VERIFICATION</option>
          <option value="SUSPENDED">SUSPENDED</option>
        </select>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => {
            setFromDate(e.target.value);
            setPage(1);
          }}
          title="Registered From Date"
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => {
            setToDate(e.target.value);
            setPage(1);
          }}
          title="Registered To Date"
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
        />
      </div>

      {/* Students Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-soft-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-[#f8fbff] font-bold text-[#071734]">
              <tr>
                <th className="px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleSelectAll}
                    aria-label="Select all visible students"
                  />
                </th>
                <th className="px-3 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('id')}
                    className="inline-flex items-center gap-1 hover:text-blue-600"
                  >
                    Student ID <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('name')}
                    className="inline-flex items-center gap-1 hover:text-blue-600"
                  >
                    Full Name <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3.5">Email</th>
                <th className="px-3 py-3.5">Phone Number</th>
                <th className="px-3 py-3.5">Course</th>
                <th className="px-3 py-3.5">City</th>
                <th className="px-3 py-3.5">State</th>
                <th className="px-3 py-3.5">Exam</th>
                <th className="px-3 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('percentile')}
                    className="inline-flex items-center gap-1 hover:text-blue-600"
                  >
                    Percentile <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort('createdAt')}
                    className="inline-flex items-center gap-1 hover:text-blue-600"
                  >
                    Registered <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-3.5">Account Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={14} className="py-10 text-center text-slate-500">
                    Loading student records...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={14} className="py-10 text-center text-slate-500">
                    No student records match the current filters.
                  </td>
                </tr>
              ) : (
                students.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(st.id)}
                        onChange={() => toggleRow(st.id)}
                        aria-label={`Select ${st.name}`}
                      />
                    </td>
                    <td className="px-3 py-3 font-mono text-[11px] font-semibold text-blue-700 whitespace-nowrap">
                      {st.studentCode}
                    </td>
                    <td className="px-3 py-3 font-bold text-[#071734] whitespace-nowrap">
                      {st.name}
                    </td>
                    <td className="px-3 py-3 text-slate-600">{st.email}</td>
                    <td className="px-3 py-3 text-slate-600 whitespace-nowrap">
                      {st.phone || '—'}
                    </td>
                    <td className="px-3 py-3 text-slate-700">{st.course || '—'}</td>
                    <td className="px-3 py-3 text-slate-600">{st.city || '—'}</td>
                    <td className="px-3 py-3 text-slate-600">{st.state || '—'}</td>
                    <td className="px-3 py-3 text-slate-600 whitespace-nowrap">
                      {st.entranceExam || '—'}
                    </td>
                    <td className="px-3 py-3 font-semibold text-[#071734]">
                      {st.percentile !== null && st.percentile !== undefined
                        ? `${st.percentile}%`
                        : '—'}
                    </td>
                    <td className="px-3 py-3 text-slate-600">{st.category || '—'}</td>
                    <td className="px-3 py-3 text-slate-500 whitespace-nowrap">
                      {formatDate(st.createdAt)}
                    </td>
                    <td className="px-3 py-3">
                      <select
                        value={st.accountStatus || 'ACTIVE'}
                        onChange={(e) => handleQuickStatusChange(st.id, e.target.value)}
                        className={`rounded-lg border px-2 py-1 text-[11px] font-bold outline-none ${
                          st.accountStatus === 'ACTIVE'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : st.accountStatus === 'SUSPENDED'
                            ? 'border-red-200 bg-red-50 text-red-700'
                            : 'border-amber-200 bg-amber-50 text-amber-700'
                        }`}
                      >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="PENDING_VERIFICATION">PENDING_VERIFICATION</option>
                        <option value="SUSPENDED">SUSPENDED</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/admin/students/${st.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => setEditingStudent({ ...st })}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#f8fbff] px-4 py-3 text-xs text-slate-600">
          <span>
            Page <strong>{pagination.page}</strong> of <strong>{pagination.totalPages}</strong> (
            {pagination.total} total records)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setEditingStudent(null)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-extrabold text-[#071734]">
              Edit Student ({editingStudent.studentCode})
            </h3>
            <form onSubmit={handleSaveEdit} className="mt-4 space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={editingStudent.name || ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, name: e.target.value }))
                    }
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
                    value={editingStudent.phone || ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({
                        ...p,
                        phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    required
                    value={editingStudent.email || ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, email: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Account Status</label>
                  <select
                    value={editingStudent.accountStatus || 'ACTIVE'}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, accountStatus: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="PENDING_VERIFICATION">PENDING_VERIFICATION</option>
                    <option value="SUSPENDED">SUSPENDED</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Course</label>
                  <input
                    type="text"
                    value={editingStudent.course || ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, course: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Entrance Exam</label>
                  <input
                    type="text"
                    value={editingStudent.entranceExam || ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, entranceExam: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">City</label>
                  <input
                    type="text"
                    value={editingStudent.city || ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, city: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">State</label>
                  <input
                    type="text"
                    value={editingStudent.state || ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, state: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Percentile</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    value={editingStudent.percentile ?? ''}
                    onChange={(e) =>
                      setEditingStudent((p) => ({ ...p, percentile: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700">Category</label>
                <select
                  value={editingStudent.category || 'OPEN'}
                  onChange={(e) =>
                    setEditingStudent((p) => ({ ...p, category: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                >
                  <option value="OPEN">OPEN</option>
                  <option value="OBC">OBC</option>
                  <option value="EWS">EWS</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={editSaving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {editSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

