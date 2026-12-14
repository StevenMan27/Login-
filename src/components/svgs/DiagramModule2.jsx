import { motion } from 'framer-motion';

const OPERATORS = [
  { name: 'Negasi', sym: '¬p', rule: 'Membalik nilai (T ↔ F)', tone: '#1B6B93', bg: '#F0F7FA' },
  { name: 'Konjungsi', sym: 'p ∧ q', rule: 'T hanya jika T ∧ T', tone: '#0F766E', bg: '#F0FDFA' },
  { name: 'Disjungsi', sym: 'p ∨ q', rule: 'F hanya jika F ∨ F', tone: '#334155', bg: '#F8FAFC' },
  { name: 'Implikasi', sym: 'p → q', rule: 'F hanya jika T → F', tone: '#B45309', bg: '#FFFBEB' },
  { name: 'Biimplikasi', sym: 'p ↔ q', rule: 'T jika p dan q sama', tone: '#104460', bg: '#EFF6FF' }
];

export default function DiagramModule2() {
  return (
    <svg
      viewBox="0 0 760 250"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Diagram lima operator logika proposisional dan hukum dasar"
    >
      <rect x="16" y="14" width="728" height="44" rx="12" fill="rgba(255,255,255,0.8)" stroke="#CBD5E1" />
      <text x="380" y="34" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">
        Prinsip Proposisi: p ∈ {'{T, F}'}
      </text>
      <text x="380" y="50" textAnchor="middle" fill="#475569" fontSize="11">
        Hukum Non-Kontradiksi (tak mungkin T &amp; F bersama) • Hukum Eksklusi Tertium (tanpa nilai tengah)
      </text>

      {OPERATORS.map((op, idx) => {
        const x = 16 + idx * 147;
        return (
          <motion.g
            key={op.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <rect x={x} y="76" width="138" height="148" rx="14" fill={op.bg} stroke={op.tone} strokeWidth="1.5" />
            <text x={x + 69} y="104" textAnchor="middle" fill={op.tone} fontSize="13" fontWeight="700">
              {op.name}
            </text>
            <rect x={x + 24} y="118" width="90" height="36" rx="9" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x={x + 69} y="141" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {op.sym}
            </text>
            <text x={x + 69} y="182" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
              {op.rule}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
