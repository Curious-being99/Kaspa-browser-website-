import React from 'react';
import {
  Cpu,
  Layers,
  Boxes,
  Zap,
  Lock,
  Smartphone
} from 'lucide-react';
import { TECH_SPECS } from '../data/kaspaData';

export const ArchitectureSection: React.FC = () => {
  return (
    <section id="architecture" className="py-20 bg-[#0C0D10] border-t border-[#282C37]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14161C] border border-[#70C7BA]/30 text-xs font-mono text-[#70C7BA]">
            <Cpu className="w-3.5 h-3.5" />
            <span>ARCHITECTURE &amp; ENGINEERING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Native Android. Familiar Web. Kaspa Connectivity.
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Kazium keeps the Android browser interface native while using the platform's web rendering stack for compatibility with the websites people already use.
          </p>
          <p className="text-xs text-gray-500 max-w-3xl mx-auto">
            Current Android configuration: minSdk 24, targetSdk 36. Blood is an experimental browser-interface integration and is not a replacement for the Android System WebView renderer. WebView remains the production page renderer while Blood build, host integration and device validation are incomplete.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-2xl bg-[#14161C] border border-[#282C37] p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#282C37]">
              <Boxes className="w-5 h-5 text-[#70C7BA]" />
              <h3 className="text-base font-bold text-white font-mono">Technology Stack</h3>
            </div>
            <div className="divide-y divide-[#282C37]">
              {TECH_SPECS.map((spec, i) => (
                <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-mono">{spec.label}</span>
                  <span className="font-mono font-semibold text-white text-right pl-3 truncate">{spec.value}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 text-[11px] text-gray-400 leading-relaxed font-mono">
              Implementation details can evolve between releases. Check the application repository and release notes for the exact build and feature status.
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#14161C] border border-[#282C37] space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#70C7BA]/15 flex items-center justify-center text-[#70C7BA]"><Layers className="w-4 h-4" /></div>
              <div className="text-sm font-bold font-mono text-white">1. Kazview Browser Layer</div>
              <p className="text-xs text-gray-400 leading-relaxed">Coordinates Android System WebView with Jetpack WebKit and Custom Tabs. WebView remains responsible for rendering ordinary websites.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#14161C] border border-[#282C37] space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#70C7BA]/15 flex items-center justify-center text-[#70C7BA]"><Zap className="w-4 h-4" /></div>
              <div className="text-sm font-bold font-mono text-white">2. Network Integration</div>
              <p className="text-xs text-gray-400 leading-relaxed">Uses Android-compatible networking libraries, including OkHttp and Cronet integration, for application network operations.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#14161C] border border-[#282C37] space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#70C7BA]/15 flex items-center justify-center text-[#70C7BA]"><Lock className="w-4 h-4" /></div>
              <div className="text-sm font-bold font-mono text-white">3. Local State &amp; Security</div>
              <p className="text-xs text-gray-400 leading-relaxed">Uses Android application storage and platform security facilities for browser state, credentials and sensitive operations.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#14161C] border border-[#282C37] space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#70C7BA]/15 flex items-center justify-center text-[#70C7BA]"><Smartphone className="w-4 h-4" /></div>
              <div className="text-sm font-bold font-mono text-white">4. Native Android UI</div>
              <p className="text-xs text-gray-400 leading-relaxed">Kotlin and Jetpack Compose provide the browser interface, controls and integration with Android platform capabilities.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
