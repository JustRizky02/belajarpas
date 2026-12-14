import { describe, expect, it } from 'vitest';
import { VALIDATION_MESSAGES as M, validateUserInfo } from './validation';

const ok = { name: 'Budi Santoso', email: 'budi@email.com' };

describe('validateUserInfo: nama (AC-25)', () => {
  it('menerima nama valid dan mengembalikan nilai ter-trim', () => {
    const r = validateUserInfo({ name: '  Budi  ', email: ok.email });
    expect(r.valid).toBe(true);
    expect(r.values.name).toBe('Budi');
  });

  it('menolak kosong dan hanya spasi', () => {
    expect(validateUserInfo({ ...ok, name: '' }).errors.name).toBe(M.nameRequired);
    expect(validateUserInfo({ ...ok, name: '    ' }).errors.name).toBe(M.nameRequired);
  });

  it('menolak 1 karakter dan menerima 2 karakter', () => {
    expect(validateUserInfo({ ...ok, name: 'A' }).errors.name).toBe(M.nameLength);
    expect(validateUserInfo({ ...ok, name: 'Al' }).valid).toBe(true);
  });

  it('menerima 50 karakter dan menolak 51 karakter', () => {
    expect(validateUserInfo({ ...ok, name: 'a'.repeat(50) }).valid).toBe(true);
    expect(validateUserInfo({ ...ok, name: 'a'.repeat(51) }).errors.name).toBe(M.nameLength);
  });

  it('menolak nama tanpa huruf', () => {
    expect(validateUserInfo({ ...ok, name: '12345' }).errors.name).toBe(M.nameLetter);
    expect(validateUserInfo({ ...ok, name: '!!--' }).errors.name).toBe(M.nameLetter);
  });

  it('menerima nama dengan huruf non-Latin dan tanda baca', () => {
    expect(validateUserInfo({ ...ok, name: '李小龍' }).valid).toBe(true);
    expect(validateUserInfo({ ...ok, name: 'Müller-O\'Brien' }).valid).toBe(true);
    expect(validateUserInfo({ ...ok, name: 'Дмитрий' }).valid).toBe(true);
  });

  it('menerima nama berisi tag sebagai teks (ditampilkan apa adanya oleh UI, AC-35)', () => {
    const r = validateUserInfo({ ...ok, name: '<b>Budi</b>' });
    expect(r.valid).toBe(true);
    expect(r.values.name).toBe('<b>Budi</b>');
  });
});

describe('validateUserInfo: email (AC-26)', () => {
  it('menerima email valid', () => {
    ['a@b.co', 'nama.belakang+tag@kampus.ac.id', 'x_y@sub.domain.com'].forEach((email) => {
      expect(validateUserInfo({ ...ok, email }).valid).toBe(true);
    });
  });

  it('menolak kosong dan hanya spasi', () => {
    expect(validateUserInfo({ ...ok, email: '' }).errors.email).toBe(M.emailRequired);
    expect(validateUserInfo({ ...ok, email: '   ' }).errors.email).toBe(M.emailRequired);
  });

  it('menolak format tidak valid', () => {
    ['budi', 'budi@', '@email.com', 'budi@email', 'budi@email.', 'budi@.com', 'bu di@email.com', 'budi@@email.com', 'budi@email..com'].forEach(
      (email) => {
        expect(validateUserInfo({ ...ok, email }).errors.email, email).toBe(M.emailFormat);
      },
    );
  });

  it('menolak email lebih dari 100 karakter dan menerima tepat 100', () => {
    const make = (len: number) => `${'a'.repeat(len - '@e.co'.length)}@e.co`;
    expect(validateUserInfo({ ...ok, email: make(100) }).valid).toBe(true);
    expect(validateUserInfo({ ...ok, email: make(101) }).errors.email).toBe(M.emailFormat);
  });

  it('men-trim spasi di sekitar email', () => {
    const r = validateUserInfo({ ...ok, email: '  budi@email.com ' });
    expect(r.valid).toBe(true);
    expect(r.values.email).toBe('budi@email.com');
  });
});

describe('validateUserInfo: gabungan', () => {
  it('melaporkan kedua error sekaligus', () => {
    const r = validateUserInfo({ name: '', email: 'salah' });
    expect(r.valid).toBe(false);
    expect(Object.keys(r.errors)).toEqual(['name', 'email']);
  });

  it('tidak mengubah input asli', () => {
    const input = { name: ' Budi ', email: ' b@e.co ' };
    validateUserInfo(input);
    expect(input).toEqual({ name: ' Budi ', email: ' b@e.co ' });
  });
});
