import { useState } from 'react';
import { X, Copy, Check, ExternalLink } from 'lucide-react';
import { toast } from 'react-toastify';
import WhatsAppIcon from './WhatsAppIcon';

export const WHATSAPP_GROUP_LINK =
  'https://chat.whatsapp.com/H5DUdjwzTsy5EjqeHydNfE?s=sh&p=a&iam=2';

export default function WhatsAppModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(WHATSAPP_GROUP_LINK);
    setCopied(true);
    toast.success('WhatsApp group link copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-2xl ring-1 ring-slate-100">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm">
            <WhatsAppIcon className="h-7 w-7 text-[#25D366]" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-[#071734]">NextOrbit WhatsApp Community</h3>
            <p className="text-xs text-slate-500">Official MHT-CET &amp; JoSAA Guidance Group</p>
          </div>
        </div>

        {/* Informational Message */}
        <p className="mt-4 text-xs leading-relaxed text-slate-600">
          Join our official WhatsApp group for live CAP round updates, cutoff alerts, option-form
          strategies, and direct guidance from senior student mentors.
        </p>

        {/* Direct Link Display Card */}
        <div className="mt-5 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              Official Group Link
            </span>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy Link
                </>
              )}
            </button>
          </div>

          <div className="mt-2.5 overflow-hidden rounded-xl border border-emerald-300/60 bg-white px-3 py-2.5">
            <a
              href={WHATSAPP_GROUP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-xs font-mono font-medium text-emerald-700 hover:underline"
              title={WHATSAPP_GROUP_LINK}
            >
              {WHATSAPP_GROUP_LINK}
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 space-y-2.5">
          <a
            href={WHATSAPP_GROUP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
          >
            <WhatsAppIcon className="h-5 w-5 text-white" />
            Join WhatsApp Group Now
            <ExternalLink className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Link Copied to Clipboard' : 'Copy Group Link'}
          </button>
        </div>

        {/* Privacy Note */}
        <p className="mt-4 text-center text-[11px] text-slate-400">
          No sign-in or form submission required. Click above to join directly on WhatsApp.
        </p>
      </div>
    </div>
  );
}
