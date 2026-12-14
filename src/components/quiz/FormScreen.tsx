import { useRef, useState, type FormEvent } from 'react';
import { TOTAL_QUESTIONS } from '../../config';
import { useFocusOnMount } from '../../hooks/useFocusOnMount';
import type { useQuizSession } from '../../hooks/useQuizSession';
import { validateUserInfo } from '../../lib/validation';
import type { UserInfoErrors } from '../../types/quiz';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

type Session = ReturnType<typeof useQuizSession>;

const INPUT =
  'mt-1.5 block min-h-11 w-full rounded-xl border bg-white px-4 py-2.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

/** Form nama dan email sebelum hasil (FR-15, FR-16, TO-04 sampai TO-06). */
export function FormScreen({ session }: { session: Session }) {
  const { state, isExpired, answeredCount } = session;
  const headingRef = useFocusOnMount<HTMLHeadingElement>();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<UserInfoErrors>({});
  const draft = state.userDraft;

  const update = (field: 'name' | 'email', value: string) => {
    session.saveDraft({ ...draft, [field]: value });
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateUserInfo(draft);
    if (!result.valid) {
      setErrors(result.errors);
      (result.errors.name ? nameRef : emailRef).current?.focus();
      return;
    }
    setErrors({});
    session.submitUser(result.values);
  };

  return (
    <Container className="py-6 sm:py-10">
      <div className="mx-auto max-w-[720px]">
        <Card className="p-5 sm:p-8">
          {isExpired && (
            <div role="alert" className="mb-5 rounded-xl border border-warn bg-warn-soft px-4 py-3 text-sm font-medium text-warn">
              Waktu habis! Kamu menjawab {answeredCount} dari {TOTAL_QUESTIONS} soal. Isi data untuk melihat hasil.
            </div>
          )}
          <h1 ref={headingRef} tabIndex={-1} className="font-heading text-2xl font-bold outline-none">
            Satu langkah lagi
          </h1>
          <p className="mt-2 text-sm text-ink/70">Isi nama dan emailmu untuk melihat hasil.</p>

          <form noValidate onSubmit={onSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="text-sm font-semibold">
                Nama
              </label>
              <input
                id="name"
                ref={nameRef}
                type="text"
                autoComplete="name"
                value={draft.name}
                onChange={(e) => update('name', e.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`${INPUT} ${errors.name ? 'border-2 border-warn' : 'border-ink/15'}`}
              />
              {errors.name && (
                <p id="name-error" role="alert" className="mt-1.5 text-sm font-medium text-warn">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                ref={emailRef}
                type="email"
                autoComplete="email"
                value={draft.email}
                onChange={(e) => update('email', e.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`${INPUT} ${errors.email ? 'border-2 border-warn' : 'border-ink/15'}`}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mt-1.5 text-sm font-medium text-warn">
                  {errors.email}
                </p>
              )}
            </div>

            <p className="text-xs text-ink/70">
              Data kamu hanya dipakai untuk menampilkan hasil di layar ini dan tidak disimpan atau dikirim ke mana pun.
            </p>

            <div className="flex gap-3">
              {!isExpired && (
                <Button variant="secondary" onClick={() => session.backToQuiz(draft)}>
                  Kembali
                </Button>
              )}
              <Button type="submit" className="flex-1">
                Tampilkan Hasil
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </Container>
  );
}
