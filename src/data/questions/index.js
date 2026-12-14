import { questionsMod1 } from './questionsMod1.js';
import { questionsMod2 } from './questionsMod2.js';
import { questionsMod3 } from './questionsMod3.js';
import { questionsMod4 } from './questionsMod4.js';
import { questionsMod5 } from './questionsMod5.js';
import { questionsMod6 } from './questionsMod6.js';
import { questionsMod7 } from './questionsMod7.js';
import { questionsMod8 } from './questionsMod8.js';
import { questionsMod9 } from './questionsMod9.js';

export const ALL_QUESTIONS = [
  ...questionsMod1,
  ...questionsMod2,
  ...questionsMod3,
  ...questionsMod4,
  ...questionsMod5,
  ...questionsMod6,
  ...questionsMod7,
  ...questionsMod8,
  ...questionsMod9
];

export const QUESTION_MODULES = [
  { id: 'all', label: 'Semua Materi', count: ALL_QUESTIONS.length },
  { id: 'Pengantar Logika Informatika', label: 'W1 · Pengantar Logika', count: questionsMod1.length },
  { id: 'Proposisi dan Nilai Kebenaran', label: 'W2 · Proposisi & Tabel Kebenaran', count: questionsMod2.length },
  { id: 'Ekuivalensi Logika & Hukum Penyederhanaan', label: 'W3 · Ekuivalensi Logika', count: questionsMod3.length },
  { id: 'Tautologi, Kontradiksi, dan Kontingensi', label: 'W4 · Tautologi & Kontradiksi', count: questionsMod4.length },
  { id: 'Inferensi Logika & Varian Proposisi Bersyarat', label: 'W5 · Inferensi Logika', count: questionsMod5.length },
  { id: 'Fungsi Proposisi dan Kuantor', label: 'W9 · Fungsi Proposisi & Kuantor', count: questionsMod6.length },
  { id: 'Negasi Kuantor dan Kuantor Bersusun', label: 'W10 · Negasi & Kuantor Bersusun', count: questionsMod7.length },
  { id: 'Gerbang Logika & Rangkaian Digital', label: 'W11 · Gerbang Logika', count: questionsMod8.length },
  { id: 'Istilah Fundamental dalam Logika Informatika', label: 'W12 · Istilah Fundamental', count: questionsMod9.length }
];
