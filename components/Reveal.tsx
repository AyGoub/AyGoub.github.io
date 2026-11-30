'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Fades a block up the first time it scrolls into view.
const Reveal = ({ children }: { children: ReactNode }) => {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: reduce ? 0 : 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
