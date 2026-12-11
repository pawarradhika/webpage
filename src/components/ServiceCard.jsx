import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  actionLabel,
  to,
  onClick,
  accentColor = 'blue',
}) {
  const iconColors =
    accentColor === 'green'
      ? 'bg-emerald-50 text-emerald-600 ring-emerald-100'
      : 'bg-blue-50 text-blue-600 ring-blue-100';

  const cardInner = (
    <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 card-soft-shadow transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
      <div>
        <div className="flex items-start justify-between">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${iconColors}`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <ArrowRight className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600" />
        </div>
        <h3 className="mt-5 text-lg font-bold text-[#071734]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
      </div>

      {actionLabel && (
        <div className="mt-5 pt-3 border-t border-slate-100">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:text-blue-700">
            {actionLabel}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block h-full">
        {cardInner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className="block h-full w-full text-left">
      {cardInner}
    </button>
  );
}

