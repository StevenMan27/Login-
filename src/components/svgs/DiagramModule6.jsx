import { motion } from 'framer-motion';

export default function DiagramModule6() {
  return (
    <svg
      viewBox="0 0 760 270"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Transformasi fungsi proposisi melalui substitusi dan kuantifikasi"
    >
      <defs>
        <marker id="arr6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#1B6B93" />
        </marker>
      </defs>

      {/* Open Sentence Box */}
      <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
        <rect x="20" y="75" width="210" height="106" rx="16" fill="rgba(255,255,255,0.88)" stroke="#94A3B8" strokeWidth="1.6" />
        <text x="125" y="102" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">Fungsi Proposisi P(x)</text>
        <rect x="44" y="114" width="162" height="28" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="125" y="132" textAnchor="middle" fill="#104460" fontSize="12" fontFamily="JetBrains Mono, monospace">P(x): x + 3 &gt; 5</text>
        <text x="125" y="164" textAnchor="middle" fill="#64748B" fontSize="10.5">Semesta D = Bilangan Asli</text>
      </motion.g>

      {/* Branch 1: Substitusi */}
      <motion.path d="M230,104 L286,60" fill="none" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr6)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45 }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
        <rect x="294" y="18" width="446" height="68" rx="14" fill="#F0F7FA" stroke="#1B6B93" strokeWidth="1.4" />
        <text x="314" y="42" fill="#104460" fontSize="12.5" fontWeight="700">1. Substitusi (1 Objek Spesifik)</text>
        <text x="314" y="64" fill="#334155" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          P(3): 3 + 3 &gt; 5 → Benar  |  P(1): 1 + 3 &gt; 5 → Salah
        </text>
      </motion.g>

      {/* Branch 2: Kuantor Universal */}
      <motion.path d="M230,128 L286,128" fill="none" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr6)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.1 }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        <rect x="294" y="96" width="446" height="72" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.4" />
        <text x="314" y="120" fill="#92400E" fontSize="12.5" fontWeight="700">2a. Kuantor Universal: ∀x P(x)  ≡  P(a₁) ∧ P(a₂) ∧ ...</text>
        <text x="314" y="142" fill="#334155" fontSize="11.2">
          Salah jika ada 1 Kontra-contoh (x = 1 → 4 &gt; 5 Salah). Pola baku: ∀x (A(x) → B(x))
        </text>
      </motion.g>

      {/* Branch 3: Kuantor Eksistensial */}
      <motion.path d="M230,152 L286,204" fill="none" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr6)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.2 }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
        <rect x="294" y="178" width="446" height="72" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.4" />
        <text x="314" y="202" fill="#0F766E" fontSize="12.5" fontWeight="700">2b. Kuantor Eksistensial: ∃x P(x)  ≡  P(a₁) ∨ P(a₂) ∨ ...</text>
        <text x="314" y="224" fill="#334155" fontSize="11.2">
          Benar jika ada 1 Saksi (x = 3 → 6 &gt; 5 Benar). Pola baku: ∃x (A(x) ∧ B(x))
        </text>
      </motion.g>
    </svg>
  );
}
