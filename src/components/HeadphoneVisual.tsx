import { motion } from 'framer-motion';

export function HeadphoneVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center"
    >
      {/* Outer glow ring */}
      <div className="absolute inset-8 rounded-full bg-gold/5 blur-3xl" />
      
      {/* SVG Headphone Illustration */}
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8C97A" />
            <stop offset="50%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#B8922E" />
          </linearGradient>
          <linearGradient id="darkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="100%" stopColor="#0a0a14" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Headband */}
        <motion.path
          d="M80 155 C80 85 115 50 150 50 C185 50 220 85 220 155"
          stroke="url(#goldGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />
        
        {/* Inner headband */}
        <path
          d="M90 155 C90 95 120 62 150 62 C180 62 210 95 210 155"
          stroke="#1a1a2e"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Left ear cup - outer */}
        <motion.rect
          x="55" y="140" width="55" height="75" rx="20"
          fill="url(#darkGrad)"
          stroke="url(#goldGrad)"
          strokeWidth="2.5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        />
        {/* Left ear cup - inner detail */}
        <rect x="65" y="152" width="35" height="50" rx="14" fill="#0d0d1a" stroke="#D4A853" strokeWidth="1" opacity="0.6" />
        {/* Left ear cup - driver circle */}
        <circle cx="82" cy="177" r="12" fill="none" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.4" />
        <circle cx="82" cy="177" r="6" fill="none" stroke="url(#goldGrad)" strokeWidth="0.5" opacity="0.3" />

        {/* Right ear cup - outer */}
        <motion.rect
          x="190" y="140" width="55" height="75" rx="20"
          fill="url(#darkGrad)"
          stroke="url(#goldGrad)"
          strokeWidth="2.5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        />
        {/* Right ear cup - inner detail */}
        <rect x="200" y="152" width="35" height="50" rx="14" fill="#0d0d1a" stroke="#D4A853" strokeWidth="1" opacity="0.6" />
        {/* Right ear cup - driver circle */}
        <circle cx="217" cy="177" r="12" fill="none" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.4" />
        <circle cx="217" cy="177" r="6" fill="none" stroke="url(#goldGrad)" strokeWidth="0.5" opacity="0.3" />

        {/* Left cushion */}
        <ellipse cx="82" cy="177" rx="30" ry="40" fill="none" stroke="#D4A853" strokeWidth="0.5" opacity="0.15" />
        
        {/* Right cushion */}
        <ellipse cx="217" cy="177" rx="30" ry="40" fill="none" stroke="#D4A853" strokeWidth="0.5" opacity="0.15" />

        {/* Aether logo text */}
        <text x="150" y="260" textAnchor="middle" fill="url(#goldGrad)" fontSize="11" fontWeight="600" letterSpacing="4" fontFamily="Inter, system-ui">
          AETHER
        </text>
        <text x="150" y="275" textAnchor="middle" fill="#D4A853" fontSize="7" fontWeight="300" letterSpacing="6" opacity="0.6" fontFamily="Inter, system-ui">
          PRO SERIES
        </text>
      </svg>

      {/* Floating particles */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-1 h-1 rounded-full bg-gold/40"
        animate={{ y: [-10, 10, -10], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-gold/30"
        animate={{ y: [10, -10, 10], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-0.5 h-0.5 rounded-full bg-gold/50"
        animate={{ y: [-5, 15, -5], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
      />
    </motion.div>
  );
}
