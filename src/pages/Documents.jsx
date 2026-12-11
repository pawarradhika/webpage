import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  FileText,
  GraduationCap,
  FileSpreadsheet,
  ArrowRightLeft,
  Globe,
  MapPin,
  ShieldCheck,
  IndianRupee,
  Camera,
  IdCard,
  FolderPlus,
  Download,
  CheckSquare,
  Square,
  Upload,
  Trash2,
  ExternalLink,
  Loader2,
  Info,
} from 'lucide-react';
import { toast } from 'react-toastify';
import Hero from '../components/Hero';
import BackendNoticeBanner from '../components/BackendNoticeBanner';
import { useAuth } from '../context/AuthContext';
import {
  REQUIRED_DOCUMENTS_LIST,
  downloadDocumentChecklist,
} from '../utils/checklistExport';
import {
  fetchMyDocuments,
  uploadStudentDocument,
  openProtectedDocument,
  deleteStudentDocument,
} from '../services/contentService';
import { extractErrorMessage } from '../services/api';
import { formatDate, formatFileSize } from '../utils/formatters';

const iconMap = {
  'entrance-scorecard': Award,
  'ssc-marksheet': FileText,
  'hsc-marksheet': GraduationCap,
  'graduation-marksheet': FileSpreadsheet,
  'transfer-certificate': ArrowRightLeft,
  'migration-certificate': Globe,
  'domicile-certificate': MapPin,
  'caste-certificate': ShieldCheck,
  'income-certificate': IndianRupee,
  photos: Camera,
  'identity-proof': IdCard,
  'other-docs': FolderPlus,
};

export default function Documents() {
  const { isAuthenticated } = useAuth();
  const [checkedIds, setCheckedIds] = useState({});
  const [uploads, setUploads] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedDocName, setSelectedDocName] = useState(REQUIRED_DOCUMENTS_LIST[0].title);
  const [file, setFile] = useState(null);

  const loadDocuments = async () => {
    if (!isAuthenticated) return;
    setLoadingDocs(true);
    try {
      const list = await fetchMyDocuments();
      setUploads(list || []);
    } catch {
      setUploads([]);
    } finally {
      setLoadingDocs(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, [isAuthenticated]);

  const toggleCheck = (id) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error('Please select a PDF or image file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('documentName', selectedDocName);
    formData.append('file', file);

    setUploading(true);
    try {
      const res = await uploadStudentDocument(formData);
      toast.success(res.message || 'Document uploaded!');
      setFile(null);
      e.target.reset();
      loadDocuments();
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudentDocument(id);
      setUploads((prev) => prev.filter((d) => d.id !== id));
      toast.info('Document deleted.');
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  };

  const leftDocs = REQUIRED_DOCUMENTS_LIST.filter((d) => d.column === 'left');
  const rightDocs = REQUIRED_DOCUMENTS_LIST.filter((d) => d.column === 'right');
  const completedCount = Object.values(checkedIds).filter(Boolean).length;

  const handleOpenDoc = async (doc) => {
    try {
      await openProtectedDocument(doc.id, doc.documentName);
    } catch (err) {
      toast.error(extractErrorMessage(err, 'Unable to open document.'));
    }
  };

  return (
    <div className="bg-white">
      <Hero
        title="Required Documents"
        subtitle="Keep your documents ready for a smooth admission process."
        breadcrumb="Documents"
        backgroundImage="/images/hero-documents.jpg"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <BackendNoticeBanner feature="Secure document uploads and verification tracking (the interactive checklist and download work offline)" />
        {/* Header Bar with Download Checklist */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-[#071734]">
              Admission Document Checklist
            </h2>
            <p className="text-xs text-slate-500">
              Click any item to mark it ready ({completedCount}/{REQUIRED_DOCUMENTS_LIST.length}{' '}
              checked)
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              downloadDocumentChecklist();
              toast.success('Document checklist downloaded!');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#1d75ff] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
          >
            <Download className="h-4 w-4" />
            Download Checklist
          </button>
        </div>

        {/* Two-Column Document Checklist */}
        <div className="grid gap-6 md:grid-cols-2">
          {[leftDocs, rightDocs].map((col, idx) => (
            <div
              key={idx}
              className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-5 py-2 card-soft-shadow"
            >
              {col.map((doc) => {
                const Icon = iconMap[doc.id] || FileText;
                const isDone = Boolean(checkedIds[doc.id]);
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => toggleCheck(doc.id)}
                    className="flex w-full items-center justify-between gap-3 py-4 text-left transition hover:bg-slate-50/70"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isDone ? 'line-through text-slate-400' : 'text-[#071734]'
                          }`}
                        >
                          {doc.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{doc.notes}</p>
                      </div>
                    </div>
                    {isDone ? (
                      <CheckSquare className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="h-5 w-5 shrink-0 text-slate-300" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Light-Blue Note Banner */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-[#f0f6ff] p-5 text-sm text-slate-700">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
          <div>
            <strong className="text-[#071734]">Note:</strong> Document requirements may vary based
            on the allotted college and CAP / institute-level admission process. Please verify the
            latest official guidelines before FC scrutiny.
          </div>
        </div>

        {/* Secure Document Upload & Status Tracker */}
        <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 card-soft-shadow sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-xl font-extrabold text-[#071734]">
                Secure Student Document Vault
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Upload PDF, JPG, PNG, or WEBP scans (max 5 MB) for counsellor review &amp; verification tracking.
              </p>
            </div>
          </div>

          {!isAuthenticated ? (
            <div className="mt-6 rounded-2xl bg-[#f8fbff] p-6 text-center">
              <p className="text-sm text-slate-600">
                Sign in to your student account to upload admission documents securely and track
                verification status.
              </p>
              <div className="mt-4 flex justify-center gap-3">
                <Link
                  to="/login"
                  state={{ from: '/documents' }}
                  className="rounded-full bg-[#1d75ff] px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Sign In to Upload
                </Link>
                <Link
                  to="/register"
                  className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-xs font-semibold text-[#071734]"
                >
                  Create Account
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-8">
              <form
                onSubmit={handleUpload}
                className="grid items-end gap-4 rounded-2xl bg-[#f8fbff] p-5 md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Document Type
                  </label>
                  <select
                    value={selectedDocName}
                    onChange={(e) => setSelectedDocName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    {REQUIRED_DOCUMENTS_LIST.map((d) => (
                      <option key={d.id} value={d.title}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-4">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Select File (PDF / Image)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-blue-700"
                  />
                </div>

                <div className="md:col-span-3">
                  <button
                    type="submit"
                    disabled={uploading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" />
                        Upload Document
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div>
                <h4 className="text-sm font-bold text-[#071734]">
                  Your Uploaded Documents ({uploads.length})
                </h4>
                {loadingDocs ? (
                  <p className="mt-3 text-xs text-slate-500">Loading your uploaded documents...</p>
                ) : uploads.length === 0 ? (
                  <p className="mt-3 text-xs text-slate-500">
                    No documents uploaded yet. Select a document above to upload securely.
                  </p>
                ) : (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-slate-200 text-slate-500">
                        <tr>
                          <th className="py-2.5 pr-4">Document</th>
                          <th className="py-2.5 pr-4">Uploaded</th>
                          <th className="py-2.5 pr-4">Size</th>
                          <th className="py-2.5 pr-4">Status</th>
                          <th className="py-2.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {uploads.map((doc) => (
                          <tr key={doc.id}>
                            <td className="py-3 pr-4 font-semibold text-[#071734]">
                              {doc.documentName}
                              {doc.remarks && (
                                <span className="block text-[11px] font-normal text-slate-500">
                                  Note: {doc.remarks}
                                </span>
                              )}
                            </td>
                            <td className="py-3 pr-4 text-slate-500">
                              {formatDate(doc.uploadedAt)}
                            </td>
                            <td className="py-3 pr-4 text-slate-500">
                              {formatFileSize(doc.fileSize)}
                            </td>
                            <td className="py-3 pr-4">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                  doc.verificationStatus === 'VERIFIED'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : doc.verificationStatus === 'REJECTED'
                                    ? 'bg-red-50 text-red-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {doc.verificationStatus}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <div className="inline-flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => handleOpenDoc(doc)}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                                >
                                  View
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(doc.id)}
                                  aria-label="Delete document"
                                  className="text-slate-400 hover:text-red-600"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

