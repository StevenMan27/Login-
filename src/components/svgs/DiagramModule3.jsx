import { motion } from 'framer-motion';

export default function DiagramModule3() {
  const steps = [
    { expr: '¬(p ∨ ¬q) ∨ (¬p ∧ q)', law: 'Ekspresi Awal' },
    { expr: '(¬p ∧ ¬¬q) ∨ (¬p ∧ q)', law: 'Hukum De Morgan' },
    { expr: '(¬p ∧ q) ∨ (¬p ∧ q)', law: 'Negasi Ganda' },
    { expr: '¬p ∧ q', law: 'Hukum Idempoten' }
  ];

  return (
    <svg
      viewBox="0 0 760 260"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Diagram alur penyederhanaan aljabar proposisi"
    >
      <rect x="20" y="16" width="720" height="44" rx="12" fill="#F0F7FA" stroke="#1B6B93" strokeWidth="1.4" />
      <text x="380" y="43" textAnchor="middle" fill="#104460" fontSize="13" fontWeight="700">
        Definisi: P ≡ Q  ⇔  (P ↔ Q) adalah Tautologi (identik di semua baris tabel kebenaran)
      </text>

      {steps.map((step, i) => {
        const y = 78 + i * 44;
        const isLast = i === steps.length - 1;
        return (
          <motion.g
            key={step.law}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: i * 0.1 }}
          >
            <rect
              x="75" y={y} width="350" height="34" rx="9"
              fill={isLast ? '#F0FDFA' : 'rgba(255,255,255,0.88)'}
              stroke={isLast ? '#0F766E' : '#CBD5E1'}
              strokeWidth={isLast ? '1.8' : '1.2'}
            />
            <text x="250" y={y + 21} textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight={isLast ? '700' : '500'} fontFamily="JetBrains Mono, monospace">
              {step.expr}
            </text>

            <line x1="425" y1={y + 17} x2="480" y2={y + 17} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />

            <rect x="485" y={y} width="200" height="34" rx="9" fill="#FFFBEB" stroke="#FCD34D" />
            <text x="585" y={y + 21} textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="600">
              {step.law}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
