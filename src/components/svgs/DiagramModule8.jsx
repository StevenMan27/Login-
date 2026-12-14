import { motion } from 'framer-motion';

export default function DiagramModule8() {
  return (
    <svg
      viewBox="0 0 760 270"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Diagram rangkaian Half Adder menggunakan gerbang XOR dan AND"
    >
      {/* Background container */}
      <rect x="16" y="14" width="728" height="242" rx="16" fill="rgba(255,255,255,0.8)" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="380" y="40" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="700">
        Rangkaian Half Adder (ALU Prosesor): Menjumlahkan 2 Bit Biner A dan B
      </text>

      {/* Input Labels & Lines */}
      <circle cx="80" cy="86" r="4.5" fill="#0F172A" />
      <text x="56" y="91" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">A</text>

      <circle cx="80" cy="116" r="4.5" fill="#0F172A" />
      <text x="56" y="121" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">B</text>

      {/* Branch points */}
      <circle cx="145" cy="86" r="4" fill="#1B6B93" />
      <circle cx="175" cy="116" r="4" fill="#1B6B93" />

      {/* Main wires to XOR */}
      <motion.line x1="80" y1="86" x2="278" y2="86" stroke="#1B6B93" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />
      <motion.line x1="80" y1="116" x2="278" y2="116" stroke="#1B6B93" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />

      {/* Branched wires down to AND */}
      <motion.path d="M145,86 L145,176 L278,176" fill="none" stroke="#0F766E" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.15 }} />
      <motion.path d="M175,116 L175,204 L278,204" fill="none" stroke="#0F766E" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.15 }} />

      {/* XOR Gate Symbol */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <path d="M270,70 Q286,101 270,132" fill="none" stroke="#104460" strokeWidth="2.4" />
        <path d="M282,70 Q298,101 282,132 Q328,130 356,101 Q328,72 282,70 Z" fill="#F0F7FA" stroke="#104460" strokeWidth="2.2" />
        <text x="316" y="105" textAnchor="middle" fill="#104460" fontSize="11" fontWeight="700">XOR</text>
      </motion.g>

      {/* Output S */}
      <motion.line x1="356" y1="101" x2="450" y2="101" stroke="#1B6B93" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.3 }} />
      <rect x="456" y="82" width="128" height="38" rx="9" fill="#F0F7FA" stroke="#1B6B93" />
      <text x="520" y="105" textAnchor="middle" fill="#104460" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">S = A ⊕ B</text>

      {/* AND Gate Symbol */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        <path d="M278,160 L318,160 A30,30 0 0,1 318,220 L278,220 Z" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2.2" />
        <text x="308" y="194" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="700">AND</text>
      </motion.g>

      {/* Output C */}
      <motion.line x1="348" y1="190" x2="450" y2="190" stroke="#0F766E" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.35 }} />
      <rect x="456" y="171" width="128" height="38" rx="9" fill="#F0FDFA" stroke="#0F766E" />
      <text x="520" y="194" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">C = A · B</text>

      {/* Mini Truth Table inside SVG */}
      <rect x="606" y="72" width="118" height="148" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="665" y="94" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">A B | C S</text>
      <line x1="614" y1="102" x2="716" y2="102" stroke="#CBD5E1" />
      <text x="665" y="124" textAnchor="middle" fill="#334155" fontSize="11" fontFamily="JetBrains Mono, monospace">0 0 | 0 0</text>
      <text x="665" y="148" textAnchor="middle" fill="#334155" fontSize="11" fontFamily="JetBrains Mono, monospace">0 1 | 0 1</text>
      <text x="665" y="172" textAnchor="middle" fill="#334155" fontSize="11" fontFamily="JetBrains Mono, monospace">1 0 | 0 1</text>
      <text x="665" y="196" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">1 1 | 1 0</text>
    </svg>
  );
}
