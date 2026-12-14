import { LEARNING_STYLES, RESULT_COPY } from '../data/learningStyles';
import type { QuizResult, StyleContent } from '../types/quiz';

export interface ResultContent {
  /** Judul hasil, contoh "Visual", "Visual + Auditori", "Seimbang: Visual + Auditori + Kinestetik". */
  title: string;
  description: string;
  /** Konten per gaya, urutan tetap. Dipakai untuk karakteristik dan tips yang dikelompokkan. */
  groups: StyleContent[];
}

/** Merangkai konten halaman hasil dari QuizResult (PRD 13.3). Fungsi murni. */
export function getResultContent(result: QuizResult): ResultContent {
  const groups = result.styles.map((id) => LEARNING_STYLES[id]);
  const joined = groups.map((g) => g.label).join(' + ');

  if (result.kind === 'single') {
    return { title: joined, description: groups[0].description, groups };
  }

  const intro = result.kind === 'combined' ? RESULT_COPY.combinedIntro : RESULT_COPY.balancedIntro;
  const title = result.kind === 'balanced' ? `${RESULT_COPY.balancedPrefix}${joined}` : joined;
  const description = [intro, ...groups.map((g) => g.shortLine)].join(' ');

  return { title, description, groups };
}
