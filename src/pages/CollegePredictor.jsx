import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LogIn,
  UserPlus,
  ClipboardList,
  Sparkles,
  ListChecks,
  BookOpen,
  AlertTriangle,
  BookmarkCheck,
  Loader2,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { toast } from 'react-toastify';
import Hero from '../components/Hero';
import CollegeCard from '../components/CollegeCard';
import CollegeDetailModal from '../components/CollegeDetailModal';
import BackendNoticeBanner from '../components/BackendNoticeBanner';
import { useAuth } from '../context/AuthContext';
import {
  fetchLatestPredictorResults,
  fetchShortlists,
  addCollegeToShortlist,
  removeFromShortlist,
  fetchCollegeById,
} from '../services/collegeService';
import { extractErrorMessage } from '../services/api';

const PREDICTOR_EXTERNAL_URL = 'https://two027-predictor-1.onrender.com/';

function sanitizePhoneInput(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 10);
}

function openExternalPredictor() {
  const opened = window.open(PREDICTOR_EXTERNAL_URL, '_blank', 'noopener,noreferrer');
  if (!opened) {
    window.location.assign(PREDICTOR_EXTERNAL_URL);
  }
}

export default function CollegePredictor() {
  const { user, isAuthenticated, login, register } = useAuth();

  // Inline workspace auth card state
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    percentile: '',
    password: '',
  });
  const [authLoading, setAuthLoading] = useState(false);

  const [predictionData, setPredictionData] = useState(null);
  const [chanceFilter, setChanceFilter] = useState('All');
  const [shortlists, setShortlists] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const loadAuthenticatedState = async () => {
    if (!isAuthenticated) {
      setPredictionData(null);
      setShortlists([]);
      return;
    }
    try {
      const [latest, savedShortlists] = await Promise.all([
        fetchLatestPredictorResults(),
        fetchShortlists(),
      ]);
      if (latest?.profile) {
        setPredictionData(latest);
      }
      setShortlists(savedShortlists || []);
    } catch {
      // silent initial load fallback
    }
  };

  useEffect(() => {
    loadAuthenticatedState();
  }, [isAuthenticated]);

  const handleHeroAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      if (authMode === 'login') {
        await login({
          email: authForm.email,
          password: authForm.password,
        });
        toast.success('Signed in! Opening College Predictor...');
        openExternalPredictor();
      } else {
        if (!authForm.name.trim()) {
          toast.error('Please enter your full name.');
          setAuthLoading(false);
          return;
        }
        if (!/^\d{10}$/.test(authForm.phone)) {
          toast.error('Please enter a valid 10-digit mobile number.');
          setAuthLoading(false);
          return;
        }
        const numericPercentile = Number(authForm.percentile);
        if (
          authForm.percentile === '' ||
          Number.isNaN(numericPercentile) ||
          numericPercentile < 0 ||
          numericPercentile > 100
        ) {
          toast.error('Please enter a valid CET percentile between 0 and 100.');
          setAuthLoading(false);
          return;
        }

        if (authForm.password.length < 6 || authForm.password.length > 10) {
          toast.error('Password must be between 6 and 10 characters.');
          setAuthLoading(false);
          return;
        }

        await register({
          name: authForm.name.trim(),
          email: authForm.email,
          phone: authForm.phone,
          percentile: numericPercentile,
          password: authForm.password,
        });
        toast.success('Account created! Opening College Predictor...');
        openExternalPredictor();
      }
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const shortlistedIds = new Set(shortlists.map((s) => s.collegeId));

  const handleToggleShortlist = async (item) => {
    if (!isAuthenticated) {
      toast.info('Sign in to save colleges to your shortlist.');
      return;
    }
    const collegeId = item.collegeId || item.id;
    try {
      if (shortlistedIds.has(collegeId)) {
        await removeFromShortlist(collegeId);
        setShortlists((prev) => prev.filter((s) => s.collegeId !== collegeId));
        toast.info('Removed from shortlist.');
      } else {
        const saved = await addCollegeToShortlist(collegeId, item.courseName || null);
        setShortlists((prev) => [saved, ...prev]);
        toast.success(`${item.shortName || item.collegeName || item.name} saved to shortlist!`);
      }
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  };

  const handleViewCollege = async (collegeId) => {
    setModalLoading(true);
    try {
      const detail = await fetchCollegeById(collegeId);
      setSelectedCollege(detail);
    } catch {
      toast.error('Unable to load college details.');
    } finally {
      setModalLoading(false);
    }
  };

  const filteredRecommendations = (predictionData?.recommendations || []).filter((rec) =>
    chanceFilter === 'All' ? true : rec.chance === chanceFilter
  );

  return (
    <div className="bg-white">
      <Hero
        title="College Predictor"
        subtitle="Find Your Best College & Branch"
        breadcrumb="Predictor"
        backgroundImage="/images/hero-campus.jpg"
      >
        <p className="mt-3 max-w-xl text-sm text-slate-300">
          Get personalized college and branch recommendations based on your MHT CET-PCM, MHT CET-PCB,
          MAH MCA CET, MAH MBA CET &amp; MH B.Sc. Nursing CET percentile and category.
        </p>
      </Hero>

      {/* How It Works & What You'll Get */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BackendNoticeBanner feature="Student authentication, database-driven College Predictor, college search, and shortlisting" />
        <div>
          <h2 className="text-2xl font-extrabold text-[#071734]">How It Works?</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <LogIn className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#071734]">1. Sign In</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Create your student account or sign in to save profiles &amp; shortlists.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#071734]">2. Enter Details</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Fill in your entrance exam, percentile &amp; category.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#071734]">3. Get Prediction</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Explore High, Moderate, and Ambitious college options &amp; save shortlists.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-[#f4f8ff] p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-[#071734]">What You&apos;ll Get</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-xs">
              <ListChecks className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
              <div>
                <h3 className="text-sm font-bold text-[#071734]">Personalized College List</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Filtered from verified college &amp; cutoff records in our PostgreSQL database.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-xs">
              <UserPlus className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
              <div>
                <h3 className="text-sm font-bold text-[#071734]">Branch Recommendations</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Discover Computer, IT, AI/DS, E&amp;TC, and Mechanical options per your percentile.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-xs">
              <BookOpen className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
              <div>
                <h3 className="text-sm font-bold text-[#071734]">Detailed Insights</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Compare estimated annual fees, eligibility rules, and historical cutoffs.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Predictor Sign In / Launch Workspace */}
        <div
          id="predictor-workspace"
          className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 card-soft-shadow sm:p-8"
        >
          {isAuthenticated ? (
            <div className="mx-auto max-w-xl text-center py-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-[#071734]">
                Signed In as {user?.name}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Your account is verified. Click below to open the NextOrbit College Predictor tool.
              </p>
              <a
                href={PREDICTOR_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d75ff] px-8 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
              >
                <Sparkles className="h-4 w-4" />
                Open College Predictor
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <div className="mx-auto max-w-md">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-[#071734]">
                    {authMode === 'login' ? 'Sign In to Access Predictor' : 'Create Student Account'}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Sign in to open the NextOrbit College Predictor.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                  className="shrink-0 text-xs font-semibold text-blue-600 hover:underline"
                >
                  {authMode === 'login' ? 'New here? Register' : 'Already registered? Sign In'}
                </button>
              </div>

              <form onSubmit={handleHeroAuthSubmit} className="mt-5 space-y-3.5">
                {authMode === 'register' && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Student Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      required
                      value={authForm.name}
                      onChange={(e) => setAuthForm((p) => ({ ...p, name: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {authMode === 'login' ? 'Email or Mobile Number *' : 'Email Address *'}
                  </label>
                  <input
                    type="text"
                    placeholder={
                      authMode === 'login' ? 'Enter your email' : 'Email Address'
                    }
                    required
                    value={authForm.email}
                    onChange={(e) => setAuthForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                {authMode === 'register' && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="\d{10}"
                        title="Enter a valid 10-digit mobile number"
                        placeholder="10-digit Mobile Number"
                        required
                        value={authForm.phone}
                        onChange={(e) =>
                          setAuthForm((p) => ({ ...p, phone: sanitizePhoneInput(e.target.value) }))
                        }
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        CET Percentile (0 – 100) *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        placeholder="e.g., 98.75"
                        required
                        value={authForm.percentile}
                        onChange={(e) => setAuthForm((p) => ({ ...p, percentile: e.target.value }))}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Password *
                  </label>
                  <input
                    type="password"
                    placeholder="Password"
                    required
                    minLength={authMode === 'register' ? 6 : undefined}
                    maxLength={10}
                    value={authForm.password}
                    onChange={(e) =>
                      setAuthForm((p) => ({ ...p, password: e.target.value.slice(0, 10) }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d75ff] py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  <LogIn className="h-4 w-4" />
                  {authMode === 'login' ? 'Sign In & Open Predictor' : 'Register & Open Predictor'}
                </button>
              </form>

              <div className="mt-3 flex items-center justify-end text-xs text-slate-500">
                <Link to="/contact" className="text-blue-600 hover:underline">
                  Forgot Password?
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Predictor Results */}
        {predictionData && (
          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <strong>Estimated Recommendations vs Official Cutoffs:</strong>{' '}
                {predictionData.disclaimer}
                {predictionData.isEstimatedFromScore && (
                  <span className="mt-1 block font-semibold">
                    Preliminary percentile ({predictionData.evaluatedPercentile}%ile) estimated from
                    raw score since percentile field was blank.
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#071734]">
                  Recommended Colleges ({filteredRecommendations.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Evaluated at {predictionData.evaluatedPercentile}%ile · Category:{' '}
                  {predictionData.profile?.category}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'High Chance', 'Moderate Chance', 'Ambitious'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setChanceFilter(tab)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      chanceFilter === tab
                        ? 'bg-[#071734] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {filteredRecommendations.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
                No colleges matched your exact cutoff filter. Try adjusting your percentile or
                category details.
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredRecommendations.map((rec) => (
                  <CollegeCard
                    key={`${rec.collegeId}-${rec.courseId}`}
                    item={rec}
                    isShortlisted={shortlistedIds.has(rec.collegeId)}
                    onToggleShortlist={handleToggleShortlist}
                    onViewDetails={handleViewCollege}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Saved Shortlist Panel */}
        {isAuthenticated && shortlists.length > 0 && (
          <div className="mt-12 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6">
            <div className="flex items-center gap-2 text-[#071734]">
              <BookmarkCheck className="h-5 w-5 text-emerald-600" />
              <h3 className="text-lg font-extrabold">
                Your Shortlisted Colleges ({shortlists.length})
              </h3>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shortlists.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-emerald-200 bg-white p-4 shadow-xs"
                >
                  <div>
                    <h4 className="text-sm font-bold text-[#071734]">
                      {s.college?.shortName || s.college?.name}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {s.college?.location} {s.courseName ? `· ${s.courseName}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleViewCollege(s.collegeId)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleShortlist({ collegeId: s.collegeId })}
                      className="text-xs font-semibold text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <CollegeDetailModal
        college={selectedCollege}
        loading={modalLoading}
        onClose={() => setSelectedCollege(null)}
      />
    </div>
  );
}

