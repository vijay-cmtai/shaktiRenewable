"use client"

export function AnimatedGradient() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 energy-flow"
        style={{
          backgroundImage: "linear-gradient(45deg, #0E3B26, #8BC34A, #00BFA6, #0E3B26)",
        }}
      />
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(139, 195, 74, 0.3)" />
              <stop offset="100%" stopColor="rgba(0, 191, 166, 0.1)" />
            </linearGradient>
          </defs>
          <path d="M0,300 Q300,200 600,300 T1200,300 L1200,600 L0,600 Z" fill="url(#waveGradient)" />
          <path d="M0,350 Q300,250 600,350 T1200,350 L1200,600 L0,600 Z" fill="url(#waveGradient)" opacity="0.5" />
        </svg>
      </div>
    </div>
  )
}
