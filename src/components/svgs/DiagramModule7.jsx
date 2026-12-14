import { motion } from 'framer-motion';

export default function DiagramModule7() {
  return (
    <svg
      viewBox="0 0 760 260"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Mekanisme negasi kuantor bersusun dan pengaruh urutan kuantor"
    >
      <defs>
        <marker id="arr7" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#1B6B93" />
        </marker>
      </defs>

      {/* Top Panel: Pushing Negation Rightward */}
      <rect x="18" y="14" width="724" height="122" rx="16" fill="rgba(255,255,255,0.82)" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">
        Mekanisme Negasi Kuantor Bersusun: Dorong ¬ ke Kanan &amp; Balik Kuantor (Urutan Variabel Tetap)
      </text>

      <motion.g initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
        <rect x="42" y="56" width="196" height="44" rx="10" fill="#FFFBEB" stroke="#B45309" />
        <text x="140" y="83" textAnchor="middle" fill="#92400E" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          ¬ ∀x ∃y P(x, y)
        </text>
      </motion.g>

      <line x1="238" y1="78" x2="274" y2="78" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr7)" />

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <rect x="282" y="56" width="196" height="44" rx="10" fill="#F0F7FA" stroke="#1B6B93" />
        <text x="380" y="83" textAnchor="middle" fill="#104460" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          ∃x ¬∃y P(x, y)
        </text>
      </motion.g>

      <line x1="478" y1="78" x2="514" y2="78" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr7)" />

      <motion.g initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
        <rect x="522" y="56" width="196" height="44" rx="10" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.6" />
        <text x="620" y="83" textAnchor="middle" fill="#0F766E" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          ∃x ∀y ¬P(x, y)
        </text>
      </motion.g>

      <text x="380" y="122" textAnchor="middle" fill="#475569" fontSize="11">
        Contoh: ¬∀x ∃y (x + y = 0)  ≡  ∃x ∀y (x + y ≠ 0)  |  Pola Implikasi: ¬∀x (A(x) → B(x))  ≡  ∃x (A(x) ∧ ¬B(x))
      </text>

      {/* Bottom Panels: Order matters */}
      <rect x="18" y="152" width="352" height="94" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.4" />
      <text x="194" y="178" textAnchor="middle" fill="#0F766E" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        ∀x ∃y (x + y = 0) → BENAR (di ℤ)
      </text>
      <text x="194" y="200" textAnchor="middle" fill="#334155" fontSize="11.2">y boleh bergantung pada x: pilih y = −x</text>
      <text x="194" y="224" textAnchor="middle" fill="#475569" fontSize="10.5">Kuantor sejenis boleh ditukar (∀x∀y ≡ ∀y∀x)</text>

      <rect x="390" y="152" width="352" height="94" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.4" />
      <text x="566" y="178" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        ∃y ∀x (x + y = 0) → SALAH (di ℤ)
      </text>
      <text x="566" y="200" textAnchor="middle" fill="#334155" fontSize="11.2">Satu y tetap harus cocok untuk semua x (gagal di x = 1 − y)</text>
      <text x="566" y="224" textAnchor="middle" fill="#475569" fontSize="10.5">Kuantor berbeda TIDAK boleh ditukar (∀x∃y ≢ ∃y∀x)</text>
    </svg>
  );
}
