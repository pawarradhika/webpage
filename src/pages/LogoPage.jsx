import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Copy, Check, ArrowLeft, Sparkles, Layers, Palette, Eye } from 'lucide-react';
import { toast } from 'react-toastify';

export default function LogoPage() {
  const [copiedKey, setCopiedKey] = useState(null);

  const logoPngUrl = '/images/nextorbit-logo.png';

  const copyToClipboard = (text, key, message) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success(message);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const downloadImage = (url, filename) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Downloaded ${filename}`);
  };

  const brandColors = [
    { name: 'Cosmic Royal Navy', hex: '#0B1536', usage: 'Emblem Base & Deep Backgrounds', bg: 'bg-[#0B1536]', text: 'text-white' },
    { name: 'Vibrant Orbit Cyan', hex: '#38BDF8', usage: 'Orbital Swoosh & Highlights', bg: 'bg-sky-400', text: 'text-slate-900' },
    { name: 'Ascending Electric Blue', hex: '#2563EB', usage: 'Monogram "N" Gradient & Actions', bg: 'bg-blue-600', text: 'text-white' },
    { name: 'Stellar White', hex: '#FFFFFF', usage: '"Next" Wordmark & High Contrast', bg: 'bg-white border border-slate-200', text: 'text-slate-900' },
    { name: 'Celestial Light Slate', hex: '#94A3B8', usage: 'Sub-typography & Metadata', bg: 'bg-slate-400', text: 'text-slate-900' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-sky-600"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            <Sparkles className="h-3.5 w-3.5" /> NextOrbit Official Brand Identity
          </div>
        </div>

        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Next<span className="text-sky-600">Orbit</span> Official Logo
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            High-resolution transparent logo emblem with cropped edges, zero white borders, and full multi-scale previews.
          </p>
        </div>

        {/* Primary Showcase Hero Card */}
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Dark Background Variant */}
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-2xl ring-1 ring-white/10 sm:p-12">
            <div className="absolute top-4 right-4 text-xs font-medium uppercase tracking-wider text-slate-400">
              Dark Mode (Primary)
            </div>
            <div className="flex h-64 items-center justify-center">
              <div className="group relative flex h-44 w-44 items-center justify-center rounded-full ring-4 ring-sky-400/80 shadow-2xl shadow-sky-500/40 transition-transform duration-300 hover:scale-105">
                <img
                  src={logoPngUrl}
                  alt="NextOrbit Circular Logo"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
              <span className="text-xs text-slate-400">Cropped circular emblem on transparent PNG (678×678)</span>
              <button
                onClick={() => downloadImage(logoPngUrl, 'nextorbit-logo-transparent.png')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-500"
              >
                <Download className="h-3.5 w-3.5" />
                Download Transparent PNG
              </button>
            </div>
          </div>

          {/* Light Background Variant */}
          <div className="relative overflow-hidden rounded-3xl bg-white p-8 text-slate-900 shadow-xl ring-1 ring-slate-200 sm:p-12">
            <div className="absolute top-4 right-4 text-xs font-medium uppercase tracking-wider text-slate-500">
              Light Background Proof
            </div>
            <div className="flex h-64 items-center justify-center">
              <div className="group relative flex h-44 w-44 items-center justify-center rounded-full ring-4 ring-sky-500/60 shadow-xl shadow-slate-300/60 transition-transform duration-300 hover:scale-105">
                <img
                  src={logoPngUrl}
                  alt="NextOrbit Circular Logo"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
              <span className="text-xs text-slate-500">Notice: No white corners or margins around circular blue emblem</span>
              <button
                onClick={() => copyToClipboard(window.location.origin + logoPngUrl, 'logo-url', 'Logo asset URL copied!')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                {copiedKey === 'logo-url' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                Copy Asset URL
              </button>
            </div>
          </div>
        </div>

        {/* Multi-Scale Size Benchmarks */}
        <div className="mb-12 rounded-3xl bg-white p-8 shadow-md ring-1 ring-slate-200">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-sky-600" />
              <div>
                <h2 className="text-xl font-bold text-slate-900">Multi-Scale Responsive Preview</h2>
                <p className="text-xs text-slate-500">Testing legibility across navbar, avatar, and mobile screens</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {/* 128px Large Avatar */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-950 p-6 text-center text-white">
              <div className="h-32 w-32 rounded-full ring-2 ring-sky-400/80 shadow-lg shadow-sky-500/25 overflow-hidden">
                <img src={logoPngUrl} alt="128px" className="h-full w-full object-cover" />
              </div>
              <span className="mt-3 text-xs font-medium text-slate-300">128px Avatar / Profile</span>
            </div>

            {/* 64px Mobile Drawer */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-950 p-6 text-center text-white">
              <div className="h-16 w-16 rounded-full ring-2 ring-sky-400/80 shadow-md shadow-sky-500/20 overflow-hidden">
                <img src={logoPngUrl} alt="64px" className="h-full w-full object-cover" />
              </div>
              <span className="mt-3 text-xs font-medium text-slate-300">64px Mobile Drawer</span>
            </div>

            {/* 40px Header / Navbar */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-950 p-6 text-center text-white">
              <div className="h-10 w-10 rounded-full ring-1.5 ring-sky-400 shadow-sm overflow-hidden">
                <img src={logoPngUrl} alt="40px" className="h-full w-full object-cover" />
              </div>
              <span className="mt-3 text-xs font-medium text-slate-300">40px Standard Navbar</span>
            </div>

            {/* 24px Favicon */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-950 p-6 text-center text-white">
              <div className="h-6 w-6 rounded-full ring-1 ring-sky-400 overflow-hidden">
                <img src={logoPngUrl} alt="24px" className="h-full w-full object-cover" />
              </div>
              <span className="mt-3 text-xs font-medium text-slate-300">24px Browser Favicon</span>
            </div>
          </div>
        </div>

        {/* Brand Colors Grid */}
        <div className="mb-12 rounded-3xl bg-white p-8 shadow-md ring-1 ring-slate-200">
          <div className="mb-6 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Palette className="h-5 w-5 text-sky-600" />
            <div>
              <h2 className="text-xl font-bold text-slate-900">Logo Color Palette</h2>
              <p className="text-xs text-slate-500">Hexadecimal color values extracted from the new logo emblem</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {brandColors.map((col) => (
              <div
                key={col.hex}
                onClick={() => copyToClipboard(col.hex, col.hex, `Copied ${col.hex}`)}
                className="group cursor-pointer rounded-2xl border border-slate-200 p-4 transition hover:border-sky-400 hover:shadow-md"
              >
                <div className={`h-16 w-full rounded-xl ${col.bg} mb-3 flex items-center justify-center`}>
                  <span className={`text-xs font-mono font-bold ${col.text}`}>
                    {copiedKey === col.hex ? 'COPIED!' : col.hex}
                  </span>
                </div>
                <h3 className="font-bold text-slate-800 text-sm">{col.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{col.usage}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Logo Anatomy & Symbolism */}
        <div className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-slate-200">
          <div className="mb-6 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Layers className="h-5 w-5 text-sky-600" />
            <div>
              <h2 className="text-xl font-bold text-slate-900">Emblem Features & Composition</h2>
              <p className="text-xs text-slate-500">How the new circular emblem combines identity, typography, and motion</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-6">
              <div className="text-2xl font-black text-sky-600 mb-2">01</div>
              <h3 className="font-bold text-slate-900">The 3D Dimensional 'N'</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                The vibrant cyan-to-royal gradient 'N' forms the central monolith, representing structural foundation and academic confidence.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-6">
              <div className="text-2xl font-black text-sky-600 mb-2">02</div>
              <h3 className="font-bold text-slate-900">The Orbital Swoosh</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                The luminous elliptical swoosh encircles the 'N' from behind to front, highlighting continuous counselling support throughout admissions.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-6">
              <div className="text-2xl font-black text-sky-600 mb-2">03</div>
              <h3 className="font-bold text-slate-900">Integrated Wordmark</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                The embedded "NextOrbit" signature blends clean white sans-serif with sky blue, perfectly balanced within the circular cosmic badge.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
