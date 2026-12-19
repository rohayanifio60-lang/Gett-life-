import { useState } from 'react';
import { CheckCircle2, Globe, Phone, Send, User } from 'lucide-react';
import { CONTACT_INFO } from '../data/services';
import { UI_COPY, type Language } from '../data/translations';
import type { InquiryPayload, InquiryResult } from '../types';
import {
  hasValidationErrors,
  validateInquiry,
  type InquiryErrors,
} from '../utils/validation';

const INITIAL_FORM: InquiryPayload = {
  name: '',
  phone: '',
  email: '',
  city: '',
  topic: 'kemitraan-kota',
  message: '',
};

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = UI_COPY[lang].contact;
  const [form, setForm] = useState<InquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [receipt, setReceipt] = useState<InquiryResult | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateInquiry(form, lang);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data?.errors) {
          setErrors(data.errors as InquiryErrors);
        }
        setSubmitError(data?.error || t.submitFallbackError);
        return;
      }
      setReceipt(data as InquiryResult);
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError(t.submitFallbackError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="kontak" className="py-16 lg:py-24 bg-zinc-50 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-orange-700 mb-2">{t.eyebrow}</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-900 mb-4">
              {t.title}
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed mb-8">
              {t.subtitlePrefix}
              <strong className="font-semibold text-zinc-900">{CONTACT_INFO.companyLegal}</strong>
              {t.subtitleSuffix}
            </p>

            <div className="space-y-4 text-sm">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-zinc-200 hover:border-orange-400 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-50 text-orange-600 shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-zinc-500">{t.phoneLabel}</span>
                  <span className="font-semibold text-zinc-900 tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-zinc-200">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-50 text-orange-600 shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-zinc-500">{t.founderLabel}</span>
                  <span className="font-semibold text-zinc-900">{CONTACT_INFO.founder}</span>
                </div>
              </div>

              <a
                href={CONTACT_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-zinc-200 hover:border-orange-400 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-50 text-orange-600 shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-zinc-500">{t.websiteLabel}</span>
                  <span className="font-semibold text-zinc-900">{CONTACT_INFO.websiteLabel}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Lead / Partnership Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8">
            {receipt ? (
              <div className="py-8 text-center">
                <CheckCircle2
                  className="w-12 h-12 text-orange-600 mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display font-bold text-2xl text-zinc-900 mb-2">
                  {t.receiptTitle}
                </h3>
                <p className="text-sm text-zinc-600 max-w-md mx-auto leading-relaxed mb-4">
                  {t.receiptThanks}{' '}
                  <strong className="font-semibold text-zinc-900">{receipt.name}</strong>.{' '}
                  {t.receiptBody} <strong>{t.topics[receipt.topic]}</strong> {t.receiptRef}{' '}
                  <span className="font-mono font-semibold text-orange-700">{receipt.id}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display font-bold text-xl text-zinc-900">{t.formTitle}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{t.formSubtitle}</p>
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.nameLabel}</span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t.namePlaceholder}
                      className={`h-11 rounded-lg border px-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-600/20 ${
                        errors.name ? 'border-red-500' : 'border-zinc-300 focus:border-orange-600'
                      }`}
                    />
                    {errors.name && <span className="text-xs text-red-600">{errors.name}</span>}
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.phoneFieldLabel}</span>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0812xxxxxxxx"
                      className={`h-11 rounded-lg border px-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-600/20 ${
                        errors.phone ? 'border-red-500' : 'border-zinc-300 focus:border-orange-600'
                      }`}
                    />
                    {errors.phone && <span className="text-xs text-red-600">{errors.phone}</span>}
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.emailFieldLabel}</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@email.com"
                      className={`h-11 rounded-lg border px-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-600/20 ${
                        errors.email ? 'border-red-500' : 'border-zinc-300 focus:border-orange-600'
                      }`}
                    />
                    {errors.email && <span className="text-xs text-red-600">{errors.email}</span>}
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.cityLabel}</span>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder={t.cityPlaceholder}
                      className={`h-11 rounded-lg border px-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-600/20 ${
                        errors.city ? 'border-red-500' : 'border-zinc-300 focus:border-orange-600'
                      }`}
                    />
                    {errors.city && <span className="text-xs text-red-600">{errors.city}</span>}
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                  <span>{t.topicLabel}</span>
                  <select
                    name="topic"
                    value={form.topic}
                    onChange={(e) =>
                      setForm({ ...form, topic: e.target.value as InquiryPayload['topic'] })
                    }
                    className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                  >
                    {Object.entries(t.topics).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                  <span>{t.messageLabel}</span>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t.messagePlaceholder}
                    className={`rounded-lg border p-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-600/20 ${
                      errors.message ? 'border-red-500' : 'border-zinc-300 focus:border-orange-600'
                    }`}
                  />
                  {errors.message && <span className="text-xs text-red-600">{errors.message}</span>}
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-60 rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {submitting ? t.submittingBtn : t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

