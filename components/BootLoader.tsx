'use client'

import { useEffect, useState } from 'react'

const LINES = [
  'initializing kernel modules',
  'mounting /home/aygoub',
  'loading toolkit: nmap, burp, metasploit',
  'establishing secure session',
]

const STEP_MS = 140
const SESSION_KEY = 'aygoub-booted'

// Short boot sequence shown once per browser session. Skipped for reduced motion,
// and dismissable with a click or any key.
const BootLoader = () => {
  // Visible in the static HTML so the hero never flashes before the loader;
  // a CSS fallback (boot-failsafe) hides it even if JavaScript never runs.
  const [visible, setVisible] = useState(true)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    let alreadyBooted = false
    try {
      alreadyBooted = sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {}
    if (alreadyBooted || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      return
    }

    const timers = LINES.map((_, i) => setTimeout(() => setShown(i + 1), STEP_MS * (i + 1)))
    const done = setTimeout(() => setVisible(false), STEP_MS * (LINES.length + 2))
    const skip = () => setVisible(false)
    window.addEventListener('keydown', skip)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(done)
      window.removeEventListener('keydown', skip)
    }
  }, [])

  // Remember the boot only once it has actually ended (safe under StrictMode's double effects).
  useEffect(() => {
    if (visible) return
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {}
  }, [visible])

  if (!visible) return null

  const percent = Math.round((shown / LINES.length) * 100)

  return (
    <div
      className="boot-failsafe fixed inset-0 z-[100] bg-dark-900 flex items-center justify-center px-6 cursor-pointer"
      onClick={() => setVisible(false)}
      role="status"
      aria-live="polite"
    >
      <div className="font-mono text-sm md:text-base w-full max-w-lg">
        <p className="text-gray-500 mb-4">aygoub@portfolio:~$ ./boot.sh</p>
        {LINES.slice(0, shown).map((line) => (
          <p key={line} className="text-gray-300">
            <span className="text-green-400">[  OK  ]</span> {line}
          </p>
        ))}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex-1 h-1 bg-dark-700 overflow-hidden">
            <div className="h-full bg-primary-500 transition-all duration-150" style={{ width: `${percent}%` }} />
          </div>
          <span className="text-primary-400 w-12 text-right">{percent}%</span>
        </div>
      </div>
    </div>
  )
}

export default BootLoader
