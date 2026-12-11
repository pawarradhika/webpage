import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Hero({
  title,
  highlightText,
  subtitle,
  breadcrumb,
  backgroundImage = '/images/hero-campus.jpg',
  children,
  rightContent,
}) {
  return (
    <section className="relative overflow-hidden bg-[#06142e] text-white">
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat opacity-80"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#051026] via-[#06142e]/90 to-[#06142e]/35" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className={rightContent ? 'lg:col-span-7' : 'lg:col-span-8'}>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-tight">
              {title}{' '}
              {highlightText && <span className="text-sky-400">{highlightText}</span>}
            </h1>
            {subtitle && (
              <p className="mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
                {subtitle}
              </p>
            )}
            {breadcrumb && (
              <nav aria-label="Breadcrumb" className="mt-5 flex items-center gap-1.5 text-xs font-medium text-sky-300">
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="text-slate-200">{breadcrumb}</span>
              </nav>
            )}
            {children}
          </div>

          {rightContent && <div className="lg:col-span-5">{rightContent}</div>}
        </div>
      </div>
    </section>
  );
}

