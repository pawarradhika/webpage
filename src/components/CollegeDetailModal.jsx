import { X, MapPin, Globe, Award, GraduationCap } from 'lucide-react';
import { formatCurrencyINR } from '../utils/formatters';

export default function CollegeDetailModal({ college, loading, onClose }) {
  if (!college && !loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close College Details"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-600 shadow hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        {loading ? (
          <div className="p-12 text-center text-sm text-slate-500">Loading college details...</div>
        ) : (
          <div>
            <div className="relative h-44 bg-[#071734]">
              <img
                src={college.image || '/images/hero-campus.jpg'}
                alt={college.name}
                className="h-full w-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06142e] via-[#06142e]/50 to-transparent" />
              <div className="absolute bottom-4 left-6 right-12 text-white">
                <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {college.location}, {college.state}
                  </span>
                  {college.accreditation && (
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-white">
                      {college.accreditation}
                    </span>
                  )}
                </div>
                <h2 className="mt-1 text-xl font-bold sm:text-2xl">{college.name}</h2>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm leading-relaxed text-slate-600">{college.description}</p>

              <div className="flex flex-wrap gap-3 text-xs">
                {college.established && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-medium text-slate-700">
                    <Award className="h-4 w-4 text-blue-600" />
                    Established {college.established}
                  </span>
                )}
                {college.nirfRank && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 font-semibold text-blue-700">
                    NIRF Rank Band: #{college.nirfRank}
                  </span>
                )}
                {college.website && (
                  <a
                    href={college.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-medium text-blue-600 hover:bg-blue-50"
                  >
                    <Globe className="h-4 w-4" />
                    Official Website
                  </a>
                )}
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-base font-bold text-[#071734]">
                  <GraduationCap className="h-5 w-5 text-blue-600" />
                  Courses, Fees & Historical Cutoffs
                </h3>
                <div className="mt-3 space-y-3">
                  {college.courses?.map((course) => (
                    <div key={course.id} className="rounded-xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-[#071734]">{course.name}</h4>
                          <p className="text-xs text-slate-500">
                            Duration: {course.duration} · Eligibility: {course.eligibility}
                          </p>
                        </div>
                        <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                          {formatCurrencyINR(course.fees)} / year
                        </span>
                      </div>

                      {course.cutoffs?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {course.cutoffs.map((c) => (
                            <span
                              key={c.id}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                            >
                              {c.entranceExam} ({c.category}, {c.admissionYear}):{' '}
                              <strong className="text-[#071734]">{c.cutoffScore}%ile</strong>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

