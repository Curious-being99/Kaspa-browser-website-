import React from 'react';
import { KaspaLogo } from './KaspaLogo';
import {
  Info,
  ShieldCheck,
  Code2,
  Github,
  ExternalLink,
  Network,
  Lock,
  Globe2,
  Radio,
  GitPullRequest
} from 'lucide-react';
import { GITHUB_REPO_URL, GITHUB_RELEASES_URL } from '../data/kaspaData';
import { GitHubRelease } from '../types';

interface AboutSectionProps {
  latestRelease: GitHubRelease | null;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ latestRelease }) => {
  return (
    <section id="about-us" className="py-20 bg-[#0C0D10] border-t border-[#282C37]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14161C] border border-[#70C7BA]/40 text-xs font-mono text-[#70C7BA]">
            <Info className="w-3.5 h-3.5" />
            <span>ABOUT KAZIUM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            An Android Browser with Kaspa at Its Core
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Familiar web browsing, practical privacy tools and direct access to the growing Kaspa ecosystem—brought together in one open-source Android application.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl bg-[#14161C] border border-[#282C37] space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                <KaspaLogo className="w-5 h-5 rounded-full shadow-sm" />
                <span>What is Kazium?</span>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                <strong>Kazium</strong> is an open-source Android web browser designed to connect everyday browsing with Kaspa tools and decentralized applications. It is a browser first: ordinary websites continue to render through Android System WebView.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                Its native interface is built with <strong>Kotlin</strong> and <strong>Jetpack Compose</strong>. The Kazview integration layer coordinates WebView with Android browser APIs, while the application adds Kaspa-aware links, wallet and dApp connectivity, and privacy controls.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#14161C] to-[#181c24] border border-[#70C7BA]/40 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white font-bold text-base">
                  <ShieldCheck className="w-5 h-5 text-[#70C7BA]" />
                  <span>Open-Source Development</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#70C7BA]/20 text-[#70C7BA] border border-[#70C7BA]/40 font-bold">
                  Apache 2.0
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Kazium is developed in the open. Review the Android application, inspect its build configuration, follow changes and download releases from the official repository.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0C0D10] border border-[#282C37] text-xs font-mono text-gray-200 hover:text-white hover:border-gray-500 transition-colors">
                  <Github className="w-3.5 h-3.5" />
                  <span>Inspect Source Code</span>
                  <ExternalLink className="w-3 h-3 text-gray-500" />
                </a>
                <a href={GITHUB_RELEASES_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0C0D10] border border-[#282C37] text-xs font-mono text-gray-200 hover:text-white hover:border-gray-500 transition-colors">
                  <GitPullRequest className="w-3.5 h-3.5 text-[#70C7BA]" />
                  <span>Changelogs &amp; Releases</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-sm font-bold font-mono text-[#70C7BA] uppercase tracking-wider mb-2">
              Browser Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-[#14161C] border border-[#282C37] hover:border-[#70C7BA]/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#0C0D10] border border-[#282C37] flex items-center justify-center text-[#70C7BA] mb-2.5"><Globe2 className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-white mb-1">Everyday Web Browsing</h4>
                <p className="text-xs text-gray-400 leading-relaxed">WebView-based page rendering with browser navigation, tabs, session controls and desktop-site mode.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#14161C] border border-[#282C37] hover:border-[#70C7BA]/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#0C0D10] border border-[#282C37] flex items-center justify-center text-[#70C7BA] mb-2.5"><Network className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-white mb-1">Kaspa Connectivity</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Kaspa wallet features, dApp connectivity and supported Kaspa-aware links from the browser.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#14161C] border border-[#282C37] hover:border-[#70C7BA]/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#0C0D10] border border-[#282C37] flex items-center justify-center text-[#70C7BA] mb-2.5"><Lock className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-white mb-1">Privacy &amp; Local Security</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Site-data controls, tracker filtering and Android-backed credential features. Encrypted DNS is currently scoped to local relay lookups; ordinary browser navigation uses Android DNS.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#14161C] border border-[#282C37] hover:border-[#70C7BA]/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#0C0D10] border border-[#282C37] flex items-center justify-center text-[#70C7BA] mb-2.5"><Radio className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-white mb-1">Networking Research</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Peer discovery and lightweight local-network services are active areas of experimentation, not claims of a production decentralized web.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
