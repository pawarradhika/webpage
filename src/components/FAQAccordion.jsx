import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const defaultFaqs = [
  {
    id: 1,
    category: 'General',
    question: 'What services do you offer?',
    answer:
      'We offer a complete range of services tailored to your needs, from initial consultation and planning to implementation and ongoing support. Visit our Services page to see the full list.',
  },
  {
    id: 2,
    category: 'General',
    question: 'How can I get started with your team?',
    answer:
      'Getting started is simple. Fill out the contact form or book a free consultation call. One of our experts will understand your requirements and suggest the best way forward.',
  },
  {
    id: 3,
    category: 'Pricing',
    question: 'How much does it cost?',
    answer:
      'Pricing depends on the scope and complexity of your project. After a short discussion, we share a clear, transparent quote with no hidden charges.',
  },
  {
    id: 4,
    category: 'Pricing',
    question: 'What payment methods do you accept?',
    answer:
      'We accept bank transfers, UPI, credit/debit cards, and net banking. For larger projects, we also offer milestone-based payment plans.',
  },
  {
    id: 5,
    category: 'Support',
    question: 'Do you provide support after delivery?',
    answer:
      'Yes. Every project includes a support period after delivery, and you can opt for extended maintenance plans if you need long-term assistance.',
  },
  {
    id: 6,
    category: 'Support',
    question: 'How quickly will I get a response to my query?',
    answer:
      'We respond to all queries within 24 business hours. For urgent matters, you can call our support line for faster assistance.',
  },
  {
    id: 7,
    category: 'Process',
    question: 'How long does a typical project take?',
    answer:
      'Timelines vary by project size. Small projects usually take 2–4 weeks, while larger ones may take 2–3 months. We share a detailed timeline before we begin.',
  },
  {
    id: 8,
    category: 'Process',
    question: 'Can I request changes during the project?',
    answer:
      'Absolutely. We welcome feedback at every stage. Minor revisions are included, and any major scope changes are discussed and agreed with you in advance.',
  },
];

export default function FAQAccordion({ items = defaultFaqs }) {
  const [openId, setOpenId] = useState(items?.[0]?.id || null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  if (!items || items.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        No matching questions found. Try a different keyword or category, or reach out via our Contact page.
      </div>
    );
  }

  return (
    <>
      <style>{`
        .accordion-content {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.3s ease;
        }
        .accordion-content[data-open='true'] {
          grid-template-rows: 1fr;
        }
        .accordion-inner {
          overflow: hidden;
        }
      `}</style>

      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
        {items.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <div>
                  <span className="mb-1 inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    {faq.category}
                  </span>
                  <h3 className="text-sm font-semibold text-[#071734] sm:text-base">
                    {faq.question}
                  </h3>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition">
                  {isOpen ? <Minus className="h-4 w-4 text-blue-600" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>

              <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                <div className="accordion-inner">
                  <p className="pt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}