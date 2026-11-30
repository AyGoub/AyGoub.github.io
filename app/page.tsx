'use client'

import { lazy, Suspense } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import BootLoader from '@/components/BootLoader'
import Reveal from '@/components/Reveal'

// Lazy load components for better performance
const About = lazy(() => import('@/components/About'))
const Skills = lazy(() => import('@/components/Skills'))
const Certifications = lazy(() => import('@/components/Certifications'))
const Projects = lazy(() => import('@/components/Projects'))
const TryHackMe = lazy(() => import('@/components/TryHackMe'))
const Writeups = lazy(() => import('@/components/Writeups'))
const Contact = lazy(() => import('@/components/Contact'))
const Footer = lazy(() => import('@/components/Footer'))

// Loading component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-20">
    <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
)

export default function Home() {
  return (
    <main className="min-h-screen">
      <BootLoader />
      <Header />
      <Hero />
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <About />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <Skills />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <Certifications />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <Projects />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <TryHackMe />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <Writeups />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <Contact />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<LoadingSpinner />}>
          <Footer />
        </Suspense>
      </Reveal>
    </main>
  )
}


