import { useEffect, useState } from 'react';
import {
  Users,
  Building2,
  Award,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  ArrowRight,
  Sparkles,
  X,
} from 'lucide-react';
import Hero from '../components/Hero';
import AlumniCard from '../components/AlumniCard';
import CollegeDetailModal from '../components/CollegeDetailModal';
import ContactForm from '../components/ContactForm';
import BackendNoticeBanner from '../components/BackendNoticeBanner';
import { fetchAlumni } from '../services/contentService';
import { fetchColleges, fetchCollegeById } from '../services/collegeService';
import { isBackendConfigured } from '../services/api';
import { PREVIEW_ALUMNI, PREVIEW_TOP_COLLEGES } from '../data/previewContent';

export default function Alumni() {
  const [alumni, setAlumni] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageIdx, setPageIdx] = useState(0);
  const [showAllColleges, setShowAllColleges] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [collegeModalLoading, setCollegeModalLoading] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  useEffect(() => {
    if (!isBackendConfigured) {
      setAlumni(PREVIEW_ALUMNI);
      setColleges(PREVIEW_TOP_COLLEGES);
      setLoading(false);
      return;
    }
    Promise.all([fetchAlumni(), fetchColleges()])
      .then(([alumniData, collegesData]) => {
        setAlumni(alumniData || []);
        setColleges(collegesData || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const pageSize = 3;
  const maxPage = Math.max(0, Math.ceil(alumni.length / pageSize) - 1);
  const visibleAlumni = alumni.slice(pageIdx * pageSize, pageIdx * pageSize + pageSize);
  const displayedColleges = showAllColleges ? colleges : colleges.slice(0, 5);

  const handleOpenCollege = async (id) => {
    if (!isBackendConfigured) return;
    setCollegeModalLoading(true);
    try {
      const detail = await fetchCollegeById(id);
      setSelectedCollege(detail);
    } catch {
      setSelectedCollege(null);
    } finally {
      setCollegeModalLoading(false);
    }
  };

  return (
    <div className="bg-white">
      <Hero
        title="Alumni Success Stories"
        subtitle="Real Students. Real Colleges. Real Dreams."
        breadcrumb="Alumni"
        backgroundImage="/images/hero-campus.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BackendNoticeBanner feature="Live alumni directory, college details, and story submission" />
        {/* Student Success Statistics */}
        <div className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow sm:grid-cols-3">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#071734]">100+</div>
              <div className="text-xs font-medium text-slate-500">Students Guided</div>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-slate-100 pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:px-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#071734]">
                {colleges.length > 0 ? `${colleges.length * 5}+` : '50+'}
              </div>
              <div className="text-xs font-medium text-slate-500">Colleges Covered</div>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:pl-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#071734]">100%</div>
              <div className="text-xs font-medium text-slate-500">Guidance Satisfaction</div>
            </div>
          </div>
        </div>

        {/* What Our Students Say */}
        <div className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[#071734]">What Our Students Say</h2>
            {alumni.length > pageSize && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                  disabled={pageIdx === 0}
                  aria-label="Previous Alumni"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPageIdx((p) => Math.min(maxPage, p + 1))}
                  disabled={pageIdx >= maxPage}
                  aria-label="Next Alumni"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-52 animate-pulse rounded-2xl bg-slate-100" />
              ))}
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {visibleAlumni.map((item) => (
                <AlumniCard key={item.id} alumni={item} />
              ))}
            </div>
          )}
        </div>

        {/* Our Top Colleges */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#071734]">Our Top Colleges</h2>
              <p className="mt-1 text-xs text-slate-500">
                Click any institute to view courses, annual fees, and historical cutoffs.
              </p>
            </div>
            {colleges.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllColleges((prev) => !prev)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline"
              >
                {showAllColleges ? 'Show Top 5' : 'View More Colleges'}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {displayedColleges.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => handleOpenCollege(col.id)}
                className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center card-soft-shadow transition hover:-translate-y-1 hover:border-blue-400"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071734] to-[#133166] text-white shadow-md">
                  <GraduationCap className="h-7 w-7 text-sky-400" />
                </div>
                <h3 className="mt-3.5 text-sm font-extrabold text-[#071734] group-hover:text-blue-600">
                  {col.shortName || col.name}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3 w-3 text-blue-500" />
                  {col.location}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Share Your Story CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#071734] to-[#133166] p-8 text-white sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              Inspire Future Aspirants
            </span>
            <h3 className="mt-2 text-2xl font-extrabold">Placed in Your Dream College?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Share your MHT-CET / admission journey to help upcoming students make confident decisions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShareModalOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1d75ff] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-600"
          >
            Share Your Story
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <CollegeDetailModal
        college={selectedCollege}
        loading={collegeModalLoading}
        onClose={() => setSelectedCollege(null)}
      />

      {shareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShareModalOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-extrabold text-[#071734]">Share Your Alumni Story</h3>
            <p className="mt-1 mb-5 text-xs text-slate-500">
              Include your college name, branch, graduation year, and experience with NextOrbit.
            </p>
            <ContactForm
              defaultSubject="Alumni Success Story Submission"
              onSuccess={() => setShareModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

