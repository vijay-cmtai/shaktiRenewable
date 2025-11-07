"use client"

import type React from "react"

import { useEffect, useState } from "react"

export function EnergyParticles() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; tx: number }>>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      tx: (Math.random() - 0.5) * 100,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-accent rounded-full"
          style={
            {
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animation: `particle-rise 4s ease-out infinite`,
              animationDelay: `${particle.id * 0.2}s`,
              "--tx": `${particle.tx}px`,
            } as React.CSSProperties & { "--tx": string }
          }
        />
      ))}
    </div>
  )
}
