import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { UI_COPY, type Language } from '../data/translations';

interface TestimonialsFaqSectionProps {
  lang: Language;
}

export function TestimonialsFaqSection({ lang }: TestimonialsFaqSectionProps) {
  const t = UI_COPY[lang].testimonialsFaq;
  const [openFaqId, setOpenFaqId] = useState<string>(t.faqs[0].id);

  return (
    <section className="py-16 lg:py-24 bg-zinc-50 border-y border-zinc-200/80">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Testimonials */}
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-orange-700 mb-2">{t.testiEyebrow}</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-900">
            {t.testiTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {t.testimonials.map((item) => (
            <figure
              key={item.id}
              className="rounded-2xl bg-white border border-zinc-200 p-6 flex flex-col h-full"
            >
              <p className="text-xs text-orange-700 font-medium mb-3">{item.service}</p>
              <blockquote className="text-sm text-zinc-700 leading-relaxed mb-4 flex-1">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <p className="text-xs font-medium text-zinc-900 mb-4 pb-4 border-b border-zinc-100">
                {t.resultPrefix}
                {item.outcome}
              </p>
              <figcaption className="text-sm">
                <span className="block font-display font-bold text-zinc-900">{item.name}</span>
                <span className="text-xs text-zinc-500">
                  {item.role} · {item.city}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div id="faq" className="pt-14 border-t border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-10 scroll-mt-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-orange-700 mb-2">{t.faqEyebrow}</p>
            <h2 className="font-display font-bold text-3xl tracking-tight text-zinc-900 mb-3">
              {t.faqTitle}
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">{t.faqSubtitle}</p>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200 border-y border-zinc-200 bg-white rounded-2xl px-5 sm:px-7">
            {t.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left font-display font-semibold text-base text-zinc-900 hover:text-orange-700 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-orange-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-zinc-600 leading-relaxed">{faq.answer}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

