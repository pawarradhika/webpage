import { Info } from 'lucide-react';
import { isBackendConfigured } from '../services/api';

export default function BackendNoticeBanner({ feature }) {
  if (isBackendConfigured) return null;

  return (
    <div className="mb-6 flex items-start gap-3 rounded-2xl border border-blue-200 bg-[#f0f6ff] p-4 text-xs text-[#071734] sm:text-sm">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1d75ff]" />
      <div>
        <strong>Frontend-Only Preview Mode:</strong>{' '}
        {feature
          ? `${feature} requires the Express + PostgreSQL backend API to be deployed and connected via VITE_API_URL.`
          : 'This deployment serves the static frontend UI only. Live database features (authentication, college predictions, saving shortlists, contact form submissions, document uploads, payments, and admin management) require backend deployment.'}
      </div>
    </div>
  );
}

