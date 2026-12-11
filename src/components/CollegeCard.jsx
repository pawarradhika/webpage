import { Bookmark, BookmarkCheck, MapPin, GraduationCap, IndianRupee, Eye } from 'lucide-react';
import { formatCurrencyINR } from '../utils/formatters';

export default function CollegeCard({
  item,
  isShortlisted,
  onToggleShortlist,
  onViewDetails,
}) {
  const chanceColors = {
    'High Chance': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Moderate Chance': 'bg-amber-50 text-amber-700 border-amber-200',
    Ambitious: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  };

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow transition hover:border-blue-300">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
              {item.shortName || 'Engineering Institute'}
            </span>
            <h3 className="mt-1.5 text-base font-bold text-[#071734] leading-snug">
              {item.collegeName || item.name}
            </h3>
          </div>

          {item.chance && (
            <span
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                chanceColors[item.chance] || 'bg-slate-100 text-slate-700'
              }`}
            >
              {item.chance}
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-blue-600" />
            {item.location}, {item.state}
          </span>
          {item.nirfRank && (
            <span className="font-medium text-slate-700">NIRF Band #{item.nirfRank}</span>
          )}
        </div>

        {item.courseName && (
          <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[#071734]">
              <GraduationCap className="h-4 w-4 text-blue-600" />
              {item.courseName}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-slate-600">
              <div className="flex items-center gap-1">
                <IndianRupee className="h-3.5 w-3.5 text-slate-500" />
                <span>Est. Fees: {formatCurrencyINR(item.fees)}/yr</span>
              </div>
              <div>
                <span>
                  Ref. Cutoff ({item.cutoffCategory}): <strong>{item.cutoffScore}%ile</strong>
                </span>
              </div>
            </div>
            {item.eligibility && (
              <p className="mt-2 text-[11px] text-slate-500">Eligibility: {item.eligibility}</p>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2.5 pt-3 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onViewDetails(item.collegeId || item.id)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
        >
          <Eye className="h-3.5 w-3.5" />
          View Details
        </button>

        {onToggleShortlist && (
          <button
            type="button"
            onClick={() => onToggleShortlist(item)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              isShortlisted
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-[#1d75ff] text-white hover:bg-blue-700'
            }`}
          >
            {isShortlisted ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" />
                Shortlisted
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" />
                Save
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

