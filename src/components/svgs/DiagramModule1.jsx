import { motion } from 'framer-motion';

export default function DiagramModule1() {
  return (
    <svg
      viewBox="0 0 760 280"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Diagram alur logika sistem login dan klasifikasi kalimat"
    >
      <defs>
        <marker id="arrow1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#1B6B93" />
        </marker>
        <marker id="arrow1-ok" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
        </marker>
        <marker id="arrow1-err" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#B45309" />
        </marker>
      </defs>

      {/* Left: Input Box */}
      <motion.g
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
      >
        <rect x="20" y="75" width="165" height="90" rx="14" fill="rgba(255,255,255,0.85)" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="102" y="106" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">Input Pengguna</text>
        <text x="102" y="128" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">username, password</text>
        <text x="102" y="148" textAnchor="middle" fill="#64748B" fontSize="10.5">(Kalimat Terbuka)</text>
      </motion.g>

      {/* Connector 1 */}
      <motion.line
        x1="185" y1="120" x2="238" y2="120"
        stroke="#1B6B93" strokeWidth="2" markerEnd="url(#arrow1)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.2 }}
      />

      {/* Center: Evaluation Diamond/Box */}
      <motion.g
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.2 }}
      >
        <rect x="245" y="60" width="230" height="120" rx="16" fill="#F0F7FA" stroke="#1B6B93" strokeWidth="1.8" />
        <text x="360" y="92" textAnchor="middle" fill="#104460" fontSize="13" fontWeight="700">Evaluasi Kondisi Logika</text>
        <rect x="267" y="104" width="186" height="30" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
        <text x="360" y="123" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily="JetBrains Mono, monospace">
          userCocok ∧ passCocok
        </text>
        <text x="360" y="158" textAnchor="middle" fill="#475569" fontSize="10.5">
          Mutlak bernilai True atau False
        </text>
      </motion.g>

      {/* Branch True */}
      <motion.path
        d="M475,95 C515,95 515,62 552,62"
        fill="none" stroke="#0F766E" strokeWidth="2" markerEnd="url(#arrow1-ok)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.4 }}
      />
      <text x="515" y="68" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="700">TRUE</text>

      <motion.g
        initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.45 }}
      >
        <rect x="560" y="25" width="180" height="74" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
        <text x="650" y="54" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="700">Akses Diterima</text>
        <text x="650" y="76" textAnchor="middle" fill="#334155" fontSize="11">Masuk ke Dashboard</text>
      </motion.g>

      {/* Branch False */}
      <motion.path
        d="M475,145 C515,145 515,180 552,180"
        fill="none" stroke="#B45309" strokeWidth="2" markerEnd="url(#arrow1-err)"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.4 }}
      />
      <text x="515" y="182" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">FALSE</text>

      <motion.g
        initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.45 }}
      >
        <rect x="560" y="142" width="180" height="74" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
        <text x="650" y="171" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="700">Akses Ditolak</text>
        <text x="650" y="193" textAnchor="middle" fill="#334155" fontSize="11">Tampilkan pesan gagal</text>
      </motion.g>

      {/* Bottom Legend */}
      <rect x="20" y="232" width="720" height="36" rx="10" fill="rgba(255,255,255,0.68)" stroke="#E2E8F0" />
      <text x="380" y="254" textAnchor="middle" fill="#334155" fontSize="11.5">
        Hanya Kalimat Deklaratif tertutup yang memiliki nilai kebenaran pasti (True / False); kalimat Imperatif &amp; Interogatif bukan proposisi.
      </text>
    </svg>
  );
}
