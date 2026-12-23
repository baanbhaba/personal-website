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
