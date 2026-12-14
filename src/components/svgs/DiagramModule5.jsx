import { motion } from 'framer-motion';

export default function DiagramModule5() {
  return (
    <svg
      viewBox="0 0 760 265"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Diagram alur uji validitas argumen dan varian implikasi"
    >
      <defs>
        <marker id="arr5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#1B6B93" />
        </marker>
      </defs>

      {/* Left Box: Uji Validitas */}
      <rect x="16" y="16" width="356" height="232" rx="16" fill="rgba(255,255,255,0.78)" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="194" y="44" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="700">Alur Uji Validitas Argumen</text>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <rect x="44" y="62" width="300" height="38" rx="9" fill="#F0F7FA" stroke="#1B6B93" />
        <text x="194" y="85" textAnchor="middle" fill="#104460" fontSize="11.5" fontWeight="600">1. Susun Tabel Hipotesa p₁...pₙ &amp; Kesimpulan q</text>
        <line x1="194" y1="100" x2="194" y2="118" stroke="#1B6B93" strokeWidth="1.6" markerEnd="url(#arr5)" />
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <rect x="44" y="122" width="300" height="38" rx="9" fill="#FFFBEB" stroke="#B45309" />
        <text x="194" y="145" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="600">2. Cari Baris Kritis (Semua Hipotesa = T)</text>
        <line x1="194" y1="160" x2="194" y2="178" stroke="#1B6B93" strokeWidth="1.6" markerEnd="url(#arr5)" />
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <rect x="44" y="182" width="144" height="48" rx="9" fill="#F0FDFA" stroke="#0F766E" />
        <text x="116" y="203" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="700">Semua q = T</text>
        <text x="116" y="220" textAnchor="middle" fill="#334155" fontSize="11">VALID</text>

        <rect x="200" y="182" width="144" height="48" rx="9" fill="#FEF2F2" stroke="#B91C1C" />
        <text x="272" y="203" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="700">Ada q = F</text>
        <text x="272" y="220" textAnchor="middle" fill="#334155" fontSize="11">INVALID</text>
      </motion.g>

      {/* Right Box: 4 Varian Proposisi Bersyarat */}
      <rect x="390" y="16" width="354" height="232" rx="16" fill="rgba(255,255,255,0.78)" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="567" y="44" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="700">Varian Implikasi &amp; Ekuivalensinya</text>

      <rect x="412" y="66" width="142" height="62" rx="12" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
      <text x="483" y="90" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="700">Implikasi Asal</text>
      <text x="483" y="112" textAnchor="middle" fill="#0F172A" fontSize="13" fontFamily="JetBrains Mono, monospace">p → q</text>

      <rect x="580" y="66" width="142" height="62" rx="12" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
      <text x="651" y="90" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="700">Kontraposisi</text>
      <text x="651" y="112" textAnchor="middle" fill="#0F172A" fontSize="13" fontFamily="JetBrains Mono, monospace">~q → ~p</text>

      <line x1="554" y1="97" x2="580" y2="97" stroke="#0F766E" strokeWidth="2" />
      <text x="567" y="90" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700">≡</text>

      <rect x="412" y="154" width="142" height="62" rx="12" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
      <text x="483" y="178" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700">Konvers</text>
      <text x="483" y="200" textAnchor="middle" fill="#0F172A" fontSize="13" fontFamily="JetBrains Mono, monospace">q → p</text>

      <rect x="580" y="154" width="142" height="62" rx="12" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
      <text x="651" y="178" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700">Invers</text>
      <text x="651" y="200" textAnchor="middle" fill="#0F172A" fontSize="13" fontFamily="JetBrains Mono, monospace">~p → ~q</text>

      <line x1="554" y1="185" x2="580" y2="185" stroke="#B45309" strokeWidth="2" />
      <text x="567" y="178" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="700">≡</text>

      <text x="567" y="236" textAnchor="middle" fill="#475569" fontSize="10.5">
        Baris atas (≡) saling ekuivalen; baris bawah (≡) juga saling ekuivalen satu sama lain.
      </text>
    </svg>
  );
}
