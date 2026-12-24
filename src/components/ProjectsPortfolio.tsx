/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FolderGit2, Star, GitFork, ArrowUpRight, Pin } from 'lucide-react';

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

const FALLBACK_REPOS: GithubRepo[] = [
  {
    id: 1,
    name: 'dotfiles',
    description: 'Hyprland and Wayland dotfiles (Charcoal, Jaipur, ColorBlock) for Neovim, Waybar, Kitty, and Rofi.',
    html_url: 'https://github.com/baanbhaba/dotfiles',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Shell',
    updated_at: '2026-08-21T10:45:00Z',
    fork: false,
  },
  {
    id: 2,
    name: 'personal-website',
    description: 'Personal portfolio site built with React, TypeScript, and Tailwind.',
    html_url: 'https://github.com/baanbhaba/personal-website',
    homepage: 'https://baanbhaba.dev',
    stargazers_count: 0,
    forks_count: 0,
    language: 'TypeScript',
    updated_at: '2026-08-19T10:22:06Z',
    fork: false,
  },
  {
    id: 3,
    name: 'project-alchemi',
    description: 'ALCHEMI is a desktop and web-based automated legacy code transformation platform with human-in-the-loop review, designed to analyze and migrate legacy Java.',
    html_url: 'https://github.com/baanbhaba/project-alchemi',
    stargazers_count: 0,
    forks_count: 0,
    language: 'TypeScript',
    updated_at: '2026-08-19T06:26:26Z',
    fork: false,
  },
  {
    id: 4,
    name: 'bettea-note',
    description: 'PyQt5 desktop notes app with machine-key encryption and 14 built-in themes.',
    html_url: 'https://github.com/baanbhaba/bettea-note',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Python',
    updated_at: '2026-08-18T00:00:00Z',
    fork: false,
  },
  {
    id: 5,
    name: 'bread',
    description: 'Offline-first Flutter expense tracker with Riverpod, Drift, Cash Flow Splits, Decoy Mode, and thermal PDF receipts.',
    html_url: 'https://github.com/baanbhaba/bread',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Dart',
    updated_at: '2026-08-17T00:00:00Z',
    fork: false,
  },
  {
    id: 6,
    name: 'kuro',
    description: 'Hybrid Rust, Electron, and React desktop music player.',
    html_url: 'https://github.com/baanbhaba/kuro',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Rust',
    updated_at: '2026-08-16T00:00:00Z',
    fork: false,
  },
  {
    id: 7,
    name: 'project-vega',
    description: 'Native Linux file manager built with Rust and Slint 1.9, featuring parallel directory statting, inotify watching, and git2 status.',
    html_url: 'https://github.com/baanbhaba/project-vega',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Rust',
    updated_at: '2026-08-15T00:00:00Z',
    fork: false,
  },
  {
    id: 8,
    name: 'retro-cam',
    description: 'Android camcorder app built with Kotlin, Jetpack Compose, CameraX, and OpenGL ES 2.0 shaders with 6 camcorder presets.',
    html_url: 'https://github.com/baanbhaba/retro-cam',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Kotlin',
    updated_at: '2026-08-14T00:00:00Z',
    fork: false,
  },
  {
    id: 9,
    name: 'baanbhaba',
    description: 'GitHub profile README.',
    html_url: 'https://github.com/baanbhaba/baanbhaba',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Markdown',
    updated_at: '2026-08-13T00:00:00Z',
    fork: false,
  },
];

const REPO_DESCRIPTIONS: Record<string, string> = {
  baanbhaba: 'GitHub profile README.',
  'bettea-note': 'PyQt5 desktop notes app with machine-key encryption and 14 built-in themes.',
  bread: 'Offline-first Flutter expense tracker with Riverpod, Drift, Cash Flow Splits, Decoy Mode, and thermal PDF receipts.',
  dotfiles: 'Hyprland Rice v2.0 dotfiles with 9 interconnected themes, KDE/Qt6 syncing, Neovim, Waybar, Kitty, and Rofi.',
  kuro: 'Hybrid Rust, Electron, and React desktop music player.',
  'personal-website': 'Personal portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, and Vercel serverless functions.',
  'project-alchemi': 'ALCHEMI is a desktop and web-based automated legacy code transformation platform with human-in-the-loop review, designed to analyze and migrate legacy Java.',
  'project-vega': 'Native Linux file manager built with Rust and Slint 1.9, featuring parallel directory statting, inotify watching, and git2 status.',
  'retro-cam': 'Android camcorder app built with Kotlin, Jetpack Compose, CameraX, and OpenGL ES 2.0 shaders with 6 camcorder presets.',
};

export default function ProjectsPortfolio() {
  const [repos, setRepos] = useState<GithubRepo[]>(FALLBACK_REPOS);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch('https://api.github.com/users/baanbhaba/repos?sort=updated&per_page=100');
        if (!res.ok) return;
        const data: GithubRepo[] = await res.json();
        if (data.length > 0) {
          setRepos(data);
        }
      } catch {
        // Keep fallback repos if offline or rate-limited
      }
    };

    fetchRepos();
  }, []);

  const featured = repos[0];
  const beltRepos = repos.length > 1 ? repos.slice(1) : repos;
  const seamlessHalf = [...beltRepos, ...beltRepos, ...beltRepos];

  return (
    <div className="bg-card-about border-2 border-black rounded-2xl p-6 md:p-8 shadow-solid-dark space-y-6">
      <style>{`
        @keyframes sushi-belt {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-sushi-belt {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: sushi-belt 50s linear infinite;
        }
        .sushi-belt-wrapper:hover .animate-sushi-belt {
          animation-play-state: paused;
        }
      `}</style>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-3xl sm:text-4xl text-black bg-saffron px-4 py-1.5 rounded-lg border-2 border-black shadow-solid-dark tracking-tighter uppercase inline-block transform -rotate-1">
          PROJECTS
        </h2>

        <a
          href="https://github.com/baanbhaba"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider bg-surface text-on-surface px-3.5 py-2 rounded-lg border-2 border-black shadow-solid-dark hover:bg-turmeric hover:text-black hover:-translate-y-0.5 transition-all"
        >
          View all on GitHub
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Pinned Latest / Featured Project */}
      {featured && (
        <motion.a
          href={featured.html_url}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="group block bg-surface border-2 border-black rounded-xl p-5 md:p-6 shadow-solid-dark hover:shadow-[8px_8px_0px_0px_#231917] hover:-translate-y-0.5 transition-all"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-terracotta text-white border-2 border-black">
                <Pin className="w-3 h-3" />
                Pinned · Latest
              </span>
              <span className="font-mono text-lg md:text-xl font-bold text-on-surface group-hover:text-terracotta transition-colors">
                {featured.name}
              </span>
            </div>
            <span className="p-1.5 rounded-lg border-2 border-black bg-saffron text-black group-hover:bg-terracotta group-hover:text-white transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <p className="text-sm md:text-base text-on-surface/80 leading-relaxed max-w-3xl">
            {REPO_DESCRIPTIONS[featured.name] || featured.description || 'Open-source repository on GitHub.'}
          </p>

          <div className="mt-4 flex items-center gap-3 font-mono text-xs font-bold text-on-surface/75">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/5 border border-black/15">
              <span className="w-2 h-2 rounded-full bg-saffron border border-black" />
              {featured.language || 'Code'}
            </span>
            {featured.stargazers_count > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/5 border border-black/15">
                <Star className="w-3 h-3" />
                {featured.stargazers_count}
              </span>
            )}
            {featured.forks_count > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/5 border border-black/15">
                <GitFork className="w-3 h-3" />
                {featured.forks_count}
              </span>
            )}
            {featured.homepage && (
              <span
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(featured.homepage!, '_blank', 'noreferrer');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-saffron text-black border border-black hover:bg-turmeric transition-colors cursor-pointer"
              >
                Live Demo
                <ArrowUpRight className="w-3 h-3" />
              </span>
            )}
          </div>
        </motion.a>
      )}

      {/* Horizontal Rolling Sushi-Belt of Other Repos */}
      <div className="sushi-belt-wrapper relative overflow-hidden py-2">
        <div className="animate-sushi-belt gap-4">
          {[...seamlessHalf, ...seamlessHalf].map((repo, idx) => (
            <a
              key={`${repo.id}-${idx}`}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between w-72 shrink-0 bg-surface border-2 border-black rounded-xl p-4 shadow-solid-dark hover:shadow-[6px_6px_0px_0px_#231917] hover:-translate-y-0.5 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="p-1 rounded-md border border-black bg-saffron text-black shrink-0">
                      <FolderGit2 className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-mono text-sm font-bold text-on-surface group-hover:text-terracotta transition-colors truncate">
                      {repo.name}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-on-surface/50 group-hover:text-terracotta shrink-0 transition-colors" />
                </div>
                <p className="text-xs text-on-surface/75 leading-relaxed line-clamp-2">
                  {REPO_DESCRIPTIONS[repo.name] || repo.description || 'Open-source repository on GitHub.'}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t-2 border-black/10 flex items-center justify-between font-mono text-[11px] font-bold text-on-surface/70">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-saffron border border-black" />
                  {repo.language || 'Code'}
                </span>
                {repo.stargazers_count > 0 && (
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {repo.stargazers_count}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* GitHub Contribution Graph */}
      <div className="bg-surface border-2 border-black rounded-xl p-4 shadow-solid-dark overflow-x-auto">
        <img
          src="https://ghchart.rshah.org/f4a300/baanbhaba"
          alt="GitHub contribution graph for baanbhaba"
          className="w-full min-w-[600px] h-auto"
          loading="lazy"
        />
      </div>
    </div>
  );
}
