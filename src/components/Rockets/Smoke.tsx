import { motion } from 'motion/react'

// Smoke puffs under the tail during launch
export default function Smoke() {
  return (
    <div className="absolute left-1/2 bottom-0" aria-hidden="true">
      {[-26, 22, -8, 34, -38, 6].map((dx, i) => (
        <motion.i
          key={i}
          className="absolute w-4 h-4 -ml-2 rounded-full bg-paper"
          initial={{ opacity: 0.8, scale: 0.4, x: 0, y: 0 }}
          animate={{ opacity: 0, scale: 2.6, x: dx, y: 40 + i * 14 }}
          transition={{ duration: 0.9, delay: i * 0.08, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
