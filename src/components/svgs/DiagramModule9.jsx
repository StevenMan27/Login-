import { motion } from 'framer-motion';

export default function DiagramModule9() {
  return (
    <svg
      viewBox="0 0 760 270"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Hierarki aksioma, definisi, lema, teorema, korolari, konjektur, dan asumsi"
    >
      <defs>
        <marker id="arr9" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#1B6B93" />
        </marker>
      </defs>

      {/* Base: Aksioma & Definisi */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <rect x="20" y="182" width="230" height="66" rx="14" fill="#F0F7FA" stroke="#1B6B93" strokeWidth="1.6" />
        <text x="135" y="208" textAnchor="middle" fill="#104460" fontSize="13" fontWeight="700">1. Aksioma &amp; Postulat</text>
        <text x="135" y="228" textAnchor="middle" fill="#334155" fontSize="10.8">Diterima benar tanpa bukti</text>

        <rect x="265" y="182" width="230" height="66" rx="14" fill="#F8FAFC" stroke="#475569" strokeWidth="1.6" />
        <text x="380" y="208" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">2. Definisi</text>
        <text x="380" y="228" textAnchor="middle" fill="#334155" fontSize="10.8">Kesepakatan konsep (mis. 0! = 1)</text>
      </motion.g>

      {/* Arrow up to Lemma & Theorem */}
      <line x1="250" y1="182" x2="250" y2="148" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr9)" />

      {/* Middle: Lema -> Teorema -> Korolari */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
        <rect x="20" y="88" width="140" height="58" rx="12" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
        <text x="90" y="112" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700">3. Lema</text>
        <text x="90" y="130" textAnchor="middle" fill="#475569" fontSize="10.5">Teorema bantu</text>

        <line x1="160" y1="117" x2="195" y2="117" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr9)" />

        <rect x="203" y="84" width="160" height="66" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.8" />
        <text x="283" y="110" textAnchor="middle" fill="#0F766E" fontSize="13.5" fontWeight="700">4. Teorema / Dalil</text>
        <text x="283" y="130" textAnchor="middle" fill="#334155" fontSize="10.8">Terbukti secara deduktif</text>

        <line x1="363" y1="117" x2="398" y2="117" stroke="#1B6B93" strokeWidth="1.8" markerEnd="url(#arr9)" />

        <rect x="406" y="88" width="136" height="58" rx="12" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
        <text x="474" y="112" textAnchor="middle" fill="#1E40AF" fontSize="12.5" fontWeight="700">5. Korolari</text>
        <text x="474" y="130" textAnchor="middle" fill="#475569" fontSize="10.5">Akibat langsung</text>
      </motion.g>

      {/* Right Column: Konjektur & Asumsi */}
      <motion.g initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
        <rect x="562" y="20" width="178" height="106" rx="14" fill="rgba(255,255,255,0.88)" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="5 3" />
        <text x="651" y="46" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">6. Konjektur</text>
        <text x="651" y="66" textAnchor="middle" fill="#475569" fontSize="10.5">Dugaan belum terbukti</text>
        <text x="651" y="86" textAnchor="middle" fill="#64748B" fontSize="10">(Goldbach: s.d. 4×10¹⁸)</text>
        <text x="651" y="108" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600">Jika terbukti → Teorema</text>

        <rect x="520" y="152" width="220" height="96" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
        <text x="630" y="178" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700">10. Asumsi Model / Kode</text>
        <text x="630" y="198" textAnchor="middle" fill="#334155" fontSize="10.8">Dugaan sementara dasar model</text>
        <text x="630" y="220" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily="JetBrains Mono, monospace">a / b asumsi b ≠ 0</text>
      </motion.g>

      {/* Top banner */}
      <rect x="20" y="18" width="522" height="46" rx="12" fill="rgba(255,255,255,0.85)" stroke="#CBD5E1" />
      <text x="281" y="45" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600">
        Didukung alat uji proposisi: 7. Tautologi • 8. Kontradiksi • 9. Ekuivalensi (P ≡ Q)
      </text>
    </svg>
  );
}
