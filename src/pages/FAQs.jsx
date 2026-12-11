import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import FAQAccordion from '../components/FAQAccordion';
import { PREVIEW_FAQS } from '../data/previewContent';

const faqCategories = [
  'All',
  'Entrance Exams & Counselling',
  'College Predictor',
  'Documents',
  'Pricing & Payments',
  'Counselling',
  'College Cutoffs & Admission Guidance',
];

export default function FAQs() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const query = search.trim().toLowerCase();
  const faqs = PREVIEW_FAQS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesSearch =
      !query ||
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white">
      <Hero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about MHT-CET counselling, admissions and our services."
        breadcrumb="FAQs"
        backgroundImage="/images/hero-campus.jpg"
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your question..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 shadow-xs outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[#071734] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="mt-8">
          <FAQAccordion items={faqs} />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#f0f6ff] p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-base font-bold text-[#071734]">Still have questions?</h3>
            <p className="text-xs text-slate-600">
              Our counsellors are happy to answer personalized queries about CAP rounds or eligibility.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1d75ff] px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Contact Us
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
