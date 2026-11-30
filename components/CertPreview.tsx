'use client'

import { createPortal } from 'react-dom'

export interface PreviewState {
  src: string
  name: string
  x: number
  y: number
}

const WIDTH = 420
const HEIGHT = 350 // tallest certificate image plus the title bar
const GAP = 24

// Floating certificate preview that follows the pointer and stays inside the screen.
// Rendered in <body> because transformed ancestors would break "position: fixed".
const CertPreview = ({ src, name, x, y }: PreviewState) => {
  const width = Math.min(WIDTH, window.innerWidth - 2 * GAP)
  // Right of the pointer when there is room, otherwise on its left.
  const left = Math.max(GAP, x + GAP + width <= window.innerWidth ? x + GAP : x - GAP - width)
  const top = Math.max(GAP, Math.min(y - HEIGHT / 2, window.innerHeight - HEIGHT - GAP))

  return createPortal(
    <div
      aria-hidden="true"
      className="fixed z-[60] pointer-events-none rounded-lg border border-primary-500/60 bg-[#050806] overflow-hidden shadow-[0_0_40px_-8px_rgba(74,222,128,0.4),0_30px_60px_-20px_rgba(0,0,0,0.9)]"
      style={{ left, top, width }}
    >
      <p className="px-3 py-2 border-b border-dark-700 font-mono text-xs text-gray-400 truncate">
        <span className="text-primary-400">$ open</span> {name}
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={src} src={src} alt="" className="block w-full h-auto bg-white" />
    </div>,
    document.body
  )
}

export default CertPreview
