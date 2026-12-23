/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import PhotoFrames from './components/PhotoFrames';
import ProjectsPortfolio from './components/ProjectsPortfolio';
import SkillsShowcase from './components/SkillsShowcase';
import Guestbook from './components/Guestbook';
import Footer from './components/Footer';

export default function App() {
  const isNotFound =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '';

  if (isNotFound) {
    return (
      <div className="min-h-screen bg-surface text-on-surface grain-overlay flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-card-about border-2 border-black rounded-2xl p-8 shadow-solid-dark text-center space-y-5">
          <span className="inline-block font-display text-5xl text-black bg-saffron px-5 py-2 rounded-xl border-2 border-black shadow-solid-dark transform -rotate-2">
            404
          </span>
          <h1 className="font-mono text-lg font-bold text-on-surface">
            LOST IN THE TERMINAL
          </h1>
          <p className="font-mono text-xs text-on-surface/70">
            The route <span className="text-terracotta font-bold">{window.location.pathname}</span> doesn&apos;t exist.
          </p>
          <a
            href="/"
            className="inline-block font-mono text-xs font-bold uppercase tracking-wider bg-terracotta text-white px-5 py-2.5 rounded-lg border-2 border-black shadow-solid-dark hover:bg-saffron hover:text-black transition-all"
          >
            cd ~ / Back Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface grain-overlay selection:bg-saffron selection:text-black overflow-x-hidden">
      {/* Navbar header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="space-y-12 pb-16">
        {/* Hero Section */}
        <Hero />

        {/* Photographic Frames & Music Synth Row (border-to-border above bento boxes) */}
        <PhotoFrames />

        {/* About & Linux Terminal Row */}
        <AboutSection />

        {/* Git Projects Portfolio Section (Full Width) */}
        <section id="projects" className="py-6 px-4 md:px-8 max-w-7xl mx-auto">
          <ProjectsPortfolio />
        </section>

        {/* Dedicated Skills Grid Showcase */}
        <SkillsShowcase />

        {/* Contact Guestbook Block */}
        <Guestbook />
      </main>

      {/* Footer Branding */}
      <Footer />

      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
}
