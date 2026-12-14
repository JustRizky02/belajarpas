import { EMAIL_MAX_LENGTH, NAME_MAX_LENGTH, NAME_MIN_LENGTH } from '../config';
import type { UserInfo, UserInfoErrors, ValidationResult } from '../types/quiz';

export const VALIDATION_MESSAGES = {
  nameRequired: 'Nama wajib diisi.',
  nameLength: `Nama harus ${NAME_MIN_LENGTH} sampai ${NAME_MAX_LENGTH} karakter.`,
  nameLetter: 'Nama harus mengandung huruf.',
  emailRequired: 'Email wajib diisi.',
  emailFormat: 'Format email belum benar. Contoh: nama@email.com',
} as const;

// Pola sederhana: bagian lokal, @, domain bertitik, tanpa spasi dan tanpa label kosong.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

/** Memvalidasi nama dan email setelah di-trim (PRD 14.2). Fungsi murni. */
export function validateUserInfo(input: UserInfo): ValidationResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const errors: UserInfoErrors = {};

  if (name === '') {
    errors.name = VALIDATION_MESSAGES.nameRequired;
  } else {
    const length = [...name].length; // hitung karakter, bukan unit UTF-16
    if (length < NAME_MIN_LENGTH || length > NAME_MAX_LENGTH) {
      errors.name = VALIDATION_MESSAGES.nameLength;
    } else if (!/\p{L}/u.test(name)) {
      errors.name = VALIDATION_MESSAGES.nameLetter;
    }
  }

  if (email === '') {
    errors.email = VALIDATION_MESSAGES.emailRequired;
  } else if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    errors.email = VALIDATION_MESSAGES.emailFormat;
  }

  return { valid: Object.keys(errors).length === 0, errors, values: { name, email } };
}
