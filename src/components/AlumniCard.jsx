import { Star } from 'lucide-react';

export default function AlumniCard({ alumni }) {
  const stars = Array.from({ length: alumni.rating || 5 });

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 card-soft-shadow transition hover:-translate-y-1 hover:shadow-lg">
      <div>
        <div className="flex items-center gap-4">
          <img
            src={alumni.image || '/images/alumni-rohit.jpg'}
            alt={alumni.name}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-blue-100"
          />
          <div>
            <h3 className="text-base font-bold text-[#071734]">{alumni.name}</h3>
            <p className="text-xs font-semibold text-blue-600">{alumni.college}</p>
            <p className="text-xs text-slate-500">
              {alumni.course} · Class of {alumni.graduationYear}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm italic leading-relaxed text-slate-600">
          “{alumni.story}”
        </p>
      </div>

      <div className="mt-4 flex items-center gap-1 pt-3 border-t border-slate-100">
        {stars.map((_, idx) => (
          <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
    </div>
  );
}

