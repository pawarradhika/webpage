import { Link } from 'react-router-dom';

export default function BrandLogo({ size = 'md', showText = true, className = '' }) {
  const iconClass =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'lg'
      ? 'h-12 w-12'
      : size === 'xl'
      ? 'h-16 w-16'
      : 'h-10 w-10';

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}>
      <div className={`${iconClass} relative flex-shrink-0 flex items-center justify-center rounded-full ring-2 ring-sky-400/70 shadow-md shadow-sky-500/25 overflow-hidden bg-[#091228]`}>
        <img
          src="/images/nextorbit-logo.png"
          alt="NextOrbit Logo"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      {showText && (
        <div className="leading-tight">
          <span className="block text-lg font-extrabold tracking-tight text-white">
            Next<span className="text-sky-400">Orbit</span>
          </span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-slate-300">
            Counselling
          </span>
        </div>
      )}
    </Link>
  );
}
