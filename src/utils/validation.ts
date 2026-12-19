import type { InquiryPayload } from '../types';

export type InquiryErrors = Partial<Record<keyof InquiryPayload, string>>;

export function validateInquiry(
  payload: InquiryPayload,
  lang: 'id' | 'en' = 'id'
): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name =
      lang === 'en'
        ? 'Full name is required (at least 2 characters).'
        : 'Nama lengkap wajib diisi (minimal 2 karakter).';
  }

  const phoneDigits = payload.phone.replace(/\D/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.phone =
      lang === 'en'
        ? 'Please enter a valid phone or WhatsApp number (9–15 digits).'
        : 'Masukkan nomor telepon atau WhatsApp yang valid (9–15 digit).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(payload.email.trim())) {
    errors.email =
      lang === 'en'
        ? 'Please enter a valid email address.'
        : 'Masukkan alamat email yang valid.';
  }

  if (!payload.city.trim() || payload.city.trim().length < 2) {
    errors.city =
      lang === 'en'
        ? 'City or region is required.'
        : 'Nama kota atau wilayah wajib diisi.';
  }

  if (!payload.message.trim() || payload.message.trim().length < 10) {
    errors.message =
      lang === 'en'
        ? 'Please write a short message (at least 10 characters).'
        : 'Tuliskan pesan atau pertanyaan singkat (minimal 10 karakter).';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryErrors): boolean {
  return Object.keys(errors).length > 0;
}
