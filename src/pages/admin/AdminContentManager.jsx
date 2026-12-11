import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import AdminLayout from './AdminLayout';
import {
  createAdminCollege,
  deleteAdminCollege,
  addAdminCourse,
  deleteAdminCourse,
  addAdminCutoff,
  deleteAdminCutoff,
  createAdminAlumni,
  deleteAdminAlumni,
  fetchAdminFaqs,
  createAdminFaq,
  updateAdminFaq,
  deleteAdminFaq,
  updateAdminPricingPlan,
} from '../../services/adminService';
import { fetchColleges } from '../../services/collegeService';
import { fetchAlumni, fetchPricingPlans } from '../../services/contentService';
import { extractErrorMessage } from '../../services/api';
import { formatCurrencyINR } from '../../utils/formatters';

export function AdminCollegesPage() {
  const [colleges, setColleges] = useState([]);
  const [collegeForm, setCollegeForm] = useState({
    name: '',
    shortName: '',
    location: '',
    state: 'Maharashtra',
    description: '',
    website: '',
  });
  const [courseForm, setCourseForm] = useState({
    collegeId: '',
    name: '',
    fees: '',
    eligibility: '10+2 PCM min 45% + Valid MHT-CET / JEE Main',
    duration: '4 Years',
  });
  const [cutoffForm, setCutoffForm] = useState({
    collegeId: '',
    courseId: '',
    entranceExam: 'MHT-CET',
    category: 'OPEN',
    cutoffScore: '',
    admissionYear: '2025',
  });

  const load = () => {
    fetchColleges()
      .then((res) => setColleges(res || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const selectedCollegeForCutoff = colleges.find(
    (c) => String(c.id) === String(cutoffForm.collegeId)
  );

  return (
    <AdminLayout
      title="Colleges, Courses & Cutoffs"
      subtitle="Manage college directory, annual fees, and predictor cutoff thresholds"
    >
      <div className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await createAdminCollege(collegeForm);
                toast.success('College created!');
                setCollegeForm({ name: '', shortName: '', location: '', state: 'Maharashtra', description: '', website: '' });
                load();
              } catch (err) {
                toast.error(extractErrorMessage(err));
              }
            }}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow"
          >
            <h3 className="flex items-center gap-1.5 text-base font-bold text-[#071734]">
              <Plus className="h-4 w-4 text-blue-600" /> Add College
            </h3>
            <input
              type="text"
              required
              placeholder="Full College Name"
              value={collegeForm.name}
              onChange={(e) => setCollegeForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Short Name (COEP)"
                value={collegeForm.shortName}
                onChange={(e) => setCollegeForm((p) => ({ ...p, shortName: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                placeholder="City"
                value={collegeForm.location}
                onChange={(e) => setCollegeForm((p) => ({ ...p, location: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              required
              placeholder="State"
              value={collegeForm.state}
              onChange={(e) => setCollegeForm((p) => ({ ...p, state: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="url"
              placeholder="Website (optional)"
              value={collegeForm.website}
              onChange={(e) => setCollegeForm((p) => ({ ...p, website: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              required
              rows={2}
              placeholder="Description"
              value={collegeForm.description}
              onChange={(e) => setCollegeForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="w-full rounded-xl bg-[#1d75ff] py-2 text-xs font-semibold text-white">
              Save College
            </button>
          </form>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await addAdminCourse(courseForm.collegeId, {
                  name: courseForm.name,
                  fees: Number(courseForm.fees),
                  eligibility: courseForm.eligibility,
                  duration: courseForm.duration,
                });
                toast.success('Course added!');
                setCourseForm((p) => ({ ...p, name: '', fees: '' }));
                load();
              } catch (err) {
                toast.error(extractErrorMessage(err));
              }
            }}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow"
          >
            <h3 className="flex items-center gap-1.5 text-base font-bold text-[#071734]">
              <Plus className="h-4 w-4 text-blue-600" /> Add Course
            </h3>
            <select
              required
              value={courseForm.collegeId}
              onChange={(e) => setCourseForm((p) => ({ ...p, collegeId: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            >
              <option value="">Select College...</option>
              {colleges.map((c) => (
                <option key={c.id} value={c.id}>{c.shortName || c.name}</option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Course Name"
              value={courseForm.name}
              onChange={(e) => setCourseForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                required
                placeholder="Annual Fees"
                value={courseForm.fees}
                onChange={(e) => setCourseForm((p) => ({ ...p, fees: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Duration"
                value={courseForm.duration}
                onChange={(e) => setCourseForm((p) => ({ ...p, duration: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Eligibility"
              value={courseForm.eligibility}
              onChange={(e) => setCourseForm((p) => ({ ...p, eligibility: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="w-full rounded-xl bg-[#1d75ff] py-2 text-xs font-semibold text-white">
              Add Course
            </button>
          </form>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await addAdminCutoff(cutoffForm.collegeId, {
                  courseId: Number(cutoffForm.courseId),
                  entranceExam: cutoffForm.entranceExam,
                  category: cutoffForm.category,
                  cutoffScore: Number(cutoffForm.cutoffScore),
                  admissionYear: Number(cutoffForm.admissionYear),
                });
                toast.success('Cutoff saved!');
                setCutoffForm((p) => ({ ...p, cutoffScore: '' }));
                load();
              } catch (err) {
                toast.error(extractErrorMessage(err));
              }
            }}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow"
          >
            <h3 className="flex items-center gap-1.5 text-base font-bold text-[#071734]">
              <Plus className="h-4 w-4 text-blue-600" /> Save Cutoff
            </h3>
            <select
              required
              value={cutoffForm.collegeId}
              onChange={(e) => setCutoffForm((p) => ({ ...p, collegeId: e.target.value, courseId: '' }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            >
              <option value="">Select College...</option>
              {colleges.map((c) => (
                <option key={c.id} value={c.id}>{c.shortName || c.name}</option>
              ))}
            </select>
            <select
              required
              value={cutoffForm.courseId}
              onChange={(e) => setCutoffForm((p) => ({ ...p, courseId: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            >
              <option value="">Select Course...</option>
              {selectedCollegeForCutoff?.courses?.map((cr) => (
                <option key={cr.id} value={cr.id}>{cr.name}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={cutoffForm.entranceExam}
                onChange={(e) => setCutoffForm((p) => ({ ...p, entranceExam: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              >
                <option value="MHT-CET">MHT-CET</option>
                <option value="JEE Main">JEE Main</option>
              </select>
              <select
                value={cutoffForm.category}
                onChange={(e) => setCutoffForm((p) => ({ ...p, category: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              >
                <option value="OPEN">OPEN</option>
                <option value="OBC">OBC</option>
                <option value="EWS">EWS</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="0.01"
                required
                placeholder="Cutoff %ile"
                value={cutoffForm.cutoffScore}
                onChange={(e) => setCutoffForm((p) => ({ ...p, cutoffScore: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="number"
                required
                value={cutoffForm.admissionYear}
                onChange={(e) => setCutoffForm((p) => ({ ...p, admissionYear: e.target.value }))}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <button type="submit" className="w-full rounded-xl bg-[#1d75ff] py-2 text-xs font-semibold text-white">
              Save Cutoff
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {colleges.map((col) => (
            <div key={col.id} className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-[#071734]">
                    {col.name} ({col.shortName})
                  </h4>
                  <p className="text-xs text-slate-500">
                    {col.location}, {col.state} · {col.courses?.length || 0} Courses
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteAdminCollege(col.id);
                    toast.info('College deleted.');
                    load();
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
              {col.courses?.length > 0 && (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {col.courses.map((cr) => (
                    <div key={cr.id} className="rounded-xl bg-slate-50 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold text-[#071734]">
                        <span>{cr.name} ({formatCurrencyINR(cr.fees)}/yr)</span>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteAdminCourse(cr.id);
                            load();
                          }}
                          className="text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {cr.cutoffs?.map((cf) => (
                          <span key={cf.id} className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px]">
                            {cf.entranceExam} {cf.category}: {cf.cutoffScore}%
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteAdminCutoff(cf.id);
                                load();
                              }}
                              className="ml-1 text-red-500"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminContentPage() {
  const [alumni, setAlumni] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [pricing, setPricing] = useState([]);
  const [alumniForm, setAlumniForm] = useState({ name: '', college: '', course: '', graduationYear: '2025', story: '', rating: '5' });
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'Admissions', isActive: true });

  const load = () => {
    Promise.all([fetchAlumni(), fetchAdminFaqs(), fetchPricingPlans()])
      .then(([al, fq, pr]) => {
        setAlumni(al || []);
        setFaqs(fq || []);
        setPricing(pr || []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <AdminLayout
      title="Alumni, FAQs & Pricing Plans"
      subtitle="Manage public website testimonials, knowledge base FAQs, and counselling pricing"
    >
      <div className="space-y-10">
        {/* Pricing Plans */}
        <div className="grid gap-5 md:grid-cols-2">
          {pricing.map((plan) => (
            <div key={plan.id} className="rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#071734]">{plan.name}</h3>
                <span className="text-lg font-extrabold text-blue-600">{formatCurrencyINR(plan.price)}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{plan.description}</p>
              <button
                type="button"
                onClick={async () => {
                  const val = window.prompt(`New price (INR) for ${plan.name}:`, plan.price);
                  if (val !== null && val !== '' && !Number.isNaN(Number(val))) {
                    await updateAdminPricingPlan(plan.id, {
                      name: plan.name,
                      tagline: plan.tagline,
                      price: Number(val),
                      description: plan.description,
                      features: plan.features,
                      isPopular: plan.isPopular,
                      isActive: plan.isActive,
                    });
                    toast.success('Plan updated!');
                    load();
                  }
                }}
                className="mt-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700"
              >
                Edit Price
              </button>
            </div>
          ))}
        </div>

        {/* Alumni */}
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await createAdminAlumni({
                ...alumniForm,
                graduationYear: Number(alumniForm.graduationYear),
                rating: Number(alumniForm.rating),
              });
              toast.success('Alumni story added!');
              setAlumniForm({ name: '', college: '', course: '', graduationYear: '2025', story: '', rating: '5' });
              load();
            }}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow lg:col-span-4"
          >
            <h3 className="text-base font-bold text-[#071734]">Add Alumni Story</h3>
            <input type="text" required placeholder="Name" value={alumniForm.name} onChange={(e) => setAlumniForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <input type="text" required placeholder="College" value={alumniForm.college} onChange={(e) => setAlumniForm((p) => ({ ...p, college: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <input type="text" required placeholder="Course" value={alumniForm.course} onChange={(e) => setAlumniForm((p) => ({ ...p, course: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <input type="number" required placeholder="Grad Year" value={alumniForm.graduationYear} onChange={(e) => setAlumniForm((p) => ({ ...p, graduationYear: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <textarea required rows={3} placeholder="Story" value={alumniForm.story} onChange={(e) => setAlumniForm((p) => ({ ...p, story: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <button type="submit" className="w-full rounded-xl bg-[#1d75ff] py-2 text-xs font-semibold text-white">Add Alumni</button>
          </form>
          <div className="space-y-2.5 lg:col-span-8">
            {alumni.map((al) => (
              <div key={al.id} className="flex items-start justify-between rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow">
                <div>
                  <h4 className="text-sm font-bold text-[#071734]">{al.name} · <span className="text-blue-600">{al.college}</span></h4>
                  <p className="text-xs text-slate-500">{al.course} · Class of {al.graduationYear}</p>
                  <p className="mt-1 text-xs text-slate-700">“{al.story}”</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteAdminAlumni(al.id);
                    load();
                  }}
                  className="text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await createAdminFaq(faqForm);
              toast.success('FAQ created!');
              setFaqForm({ question: '', answer: '', category: 'Admissions', isActive: true });
              load();
            }}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 card-soft-shadow lg:col-span-4"
          >
            <h3 className="text-base font-bold text-[#071734]">Add New FAQ</h3>
            <select value={faqForm.category} onChange={(e) => setFaqForm((p) => ({ ...p, category: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs">
              <option value="Admissions">Admissions</option>
              <option value="Entrance Exams">Entrance Exams</option>
              <option value="College Predictor">College Predictor</option>
              <option value="Counselling">Counselling</option>
              <option value="Documents">Documents</option>
              <option value="Pricing & Payments">Pricing &amp; Payments</option>
              <option value="Scholarships">Scholarships</option>
            </select>
            <input type="text" required placeholder="Question" value={faqForm.question} onChange={(e) => setFaqForm((p) => ({ ...p, question: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <textarea required rows={3} placeholder="Answer" value={faqForm.answer} onChange={(e) => setFaqForm((p) => ({ ...p, answer: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <button type="submit" className="w-full rounded-xl bg-[#1d75ff] py-2 text-xs font-semibold text-white">Publish FAQ</button>
          </form>
          <div className="space-y-2.5 lg:col-span-8">
            {faqs.map((faq) => (
              <div key={faq.id} className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 card-soft-shadow">
                <div>
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">{faq.category}</span>
                  <h4 className="mt-1 text-sm font-bold text-[#071734]">{faq.question}</h4>
                  <p className="mt-1 text-xs text-slate-600">{faq.answer}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await updateAdminFaq(faq.id, {
                        question: faq.question,
                        answer: faq.answer,
                        category: faq.category,
                        isActive: !faq.isActive,
                      });
                      load();
                    }}
                    className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${faq.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
                  >
                    {faq.isActive ? 'Active' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteAdminFaq(faq.id);
                      load();
                    }}
                    className="text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

