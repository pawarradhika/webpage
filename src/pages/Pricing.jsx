import { useEffect, useState } from 'react';
import {
  Check,
  X,
  ShieldCheck,
  Headphones,
  Award,
  Receipt,
} from 'lucide-react';
import Hero from '../components/Hero';
import { useAuth } from '../context/AuthContext';
import { fetchMyPayments } from '../services/contentService';
import { formatCurrencyINR, formatDate } from '../utils/formatters';

const comparisonRows = [
  { feature: 'CAP Registration & Option Form Guidance', basic: true, premium: true },
  { feature: 'Personalized College Suggestions', basic: true, premium: true },
  { feature: 'Verified Document Checklist & FC Support', basic: true, premium: true },
  { feature: 'Live Mentorship & 24/7 Chat Support', basic: true, premium: true },
  { feature: 'Priority 1-on-1 Expert Counselling Calls', basic: false, premium: true },
  { feature: 'Detailed College & Placement Comparison', basic: false, premium: true },
  { feature: 'Scholarship & TFWS Guidance', basic: false, premium: true },
  { feature: 'Spot & Institutional Round Assistance', basic: false, premium: true },
];

export default function Pricing() {
  const [paymentHistory, setPaymentHistory] = useState([]);
  const { isAuthenticated } = useAuth();

  const loadPayments = async () => {
    if (!isAuthenticated) return;
    try {
      const history = await fetchMyPayments();
      setPaymentHistory(history || []);
    } catch {
      setPaymentHistory([]);
    }
  };

  useEffect(() => {
    loadPayments();
  }, [isAuthenticated]);

  return (
    <div className="bg-white">
      <Hero
        title="Simple Pricing. Complete Support."
        subtitle="Choose the plan that fits your needs. Both plans offer complete guidance and support for your MHT-CET & admission journey."
        breadcrumb="Pricing"
        backgroundImage="/images/hero-campus.jpg"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Feature Comparison Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-soft-shadow">
          <div className="border-b border-slate-200 bg-[#f8fbff] px-6 py-4">
            <h3 className="text-lg font-extrabold text-[#071734]">Plan Feature Comparison</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                  <th className="px-6 py-3.5">Guidance Feature</th>
                  <th className="px-6 py-3.5 text-center">Basic Plan (₹1,999)</th>
                  <th className="px-6 py-3.5 text-center text-blue-700">Premium Plan (₹2,999)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-medium text-slate-700">{row.feature}</td>
                    <td className="px-6 py-3.5 text-center">
                      {row.basic ? (
                        <Check className="mx-auto h-5 w-5 text-emerald-600" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-slate-300" />
                      )}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      {row.premium ? (
                        <Check className="mx-auto h-5 w-5 text-[#1d75ff]" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-slate-300" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Authenticated User Payment History */}
        {isAuthenticated && (
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 card-soft-shadow">
            <div className="flex items-center gap-2.5">
              <Receipt className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-extrabold text-[#071734]">Your Payment History</h3>
            </div>
            {paymentHistory.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                No payment transactions recorded for your account yet.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-4">Date</th>
                      <th className="py-2.5 pr-4">Plan</th>
                      <th className="py-2.5 pr-4">Amount</th>
                      <th className="py-2.5 pr-4">Transaction / Order ID</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paymentHistory.map((pay) => (
                      <tr key={pay.id}>
                        <td className="py-3 pr-4 text-slate-600">{formatDate(pay.createdAt)}</td>
                        <td className="py-3 pr-4 font-semibold text-[#071734]">
                          {pay.plan?.name}
                        </td>
                        <td className="py-3 pr-4 font-medium">{formatCurrencyINR(pay.amount)}</td>
                        <td className="py-3 pr-4 font-mono text-xs text-slate-500">
                          {pay.transactionId || pay.razorpayOrderId || '—'}
                        </td>
                        <td className="py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              pay.paymentStatus === 'COMPLETED'
                                ? 'bg-emerald-50 text-emerald-700'
                                : pay.paymentStatus === 'FAILED'
                                ? 'bg-red-50 text-red-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {pay.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Trust Badges Footer Row */}
        <div className="mt-12 grid gap-4 rounded-2xl border border-blue-100 bg-[#f0f6ff] p-6 sm:grid-cols-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#071734]">Secure Payments</h4>
              <p className="text-xs text-slate-500">Verified via Razorpay</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#071734]">Need Help?</h4>
              <p className="text-xs text-slate-500">Our team is always here</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#071734]">100% Genuine Guidance</h4>
              <p className="text-xs text-slate-500">No false promises</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
