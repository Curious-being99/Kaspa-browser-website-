import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Compass, ExternalLink, Globe, Home, Plus, Search, ShieldCheck, Smartphone, X } from 'lucide-react';

type Shortcut = { label: string; url: string };
const shortcuts: Shortcut[] = [
  { label: 'Kaspa', url: 'https://kaspa.org' },
  { label: 'Kaspa Explorer', url: 'https://kas.fyi' },
  { label: 'KasMail', url: 'https://kasmail.com' },
  { label: 'GitHub', url: 'https://github.com' },
];

function normalizeDestination(value: string): string {
  const input = value.trim();
  if (!input) return '';
  if (/^(https?:\/\/|mailto:)/i.test(input)) return input;
  if (/^(localhost|\d{1,3}(\.\d{1,3}){3})(:\d+)?([/?#].*)?$/i.test(input) || /^[\w-]+(\.[\w-]+)+(:\d+)?([/?#].*)?$/i.test(input)) {
    return 'https://' + input;
  }
  return 'https://duckduckgo.com/?q=' + encodeURIComponent(input);
}

export default function IPhonePwa() {
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<Shortcut[]>([]);
  const [showInstall, setShowInstall] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [canGoBack, setCanGoBack] = useState(false);
  const isStandalone = typeof window !== 'undefined' && (window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);
  const currentHost = useMemo(() => window.location.host, []);

  const navigate = (value: string) => {
    const destination = normalizeDestination(value);
    if (!destination) return;
    window.location.assign(destination);
  };

  const addCurrent = () => {
    const destination = normalizeDestination(query);
    if (!destination || !/^https?:\/\//i.test(destination)) return;
    setSaved(items => items.some(item => item.url === destination) ? items : [...items, { label: new URL(destination).hostname, url: destination }]);
    setShowSaved(true);
  };

  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#F3F4F6] pb-10">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0C0D10]/95 backdrop-blur-xl" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <a href="/" className="flex items-center gap-3" aria-label="Kazium website home">
            <img src="/logo-square.png" alt="" className="h-9 w-9 rounded-xl" />
            <span className="text-lg font-extrabold tracking-tight">Kazium <span className="text-[#70C7BA]">iPhone</span></span>
          </a>
          <button onClick={() => setShowInstall(true)} className="rounded-full border border-[#70C7BA]/40 px-3 py-2 text-xs font-bold text-[#70C7BA]">
            <Smartphone className="mr-1 inline h-4 w-4" /> Install
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4">
        <section className="pb-8 pt-14 text-center sm:pt-20">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#70C7BA]/30 bg-[#70C7BA]/10">
            <Compass className="h-8 w-8 text-[#70C7BA]" />
          </div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#70C7BA]">Your web, your gateway</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">Browse beyond.</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-gray-400 sm:text-base">A Kazium-branded web gateway for iPhone. Search the web, open ecosystem destinations and save your favourite links.</p>
        </section>

        <form onSubmit={event => { event.preventDefault(); navigate(query); }} className="rounded-2xl border border-[#70C7BA]/35 bg-[#15191D] p-2 shadow-[0_12px_60px_rgba(112,199,186,0.08)]">
          <div className="flex items-center gap-3 px-3">
            <Search className="h-5 w-5 shrink-0 text-[#70C7BA]" />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search or enter website address" aria-label="Search or enter website address" className="h-12 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500" />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X className="h-5 w-5 text-gray-400" /></button>}
            <button type="submit" className="rounded-xl bg-[#70C7BA] px-4 py-3 text-sm font-extrabold text-[#0C0D10]">Go</button>
          </div>
        </form>

        <section className="mt-9">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Explore</h2>
            <button onClick={() => setShowSaved(value => !value)} className="flex items-center gap-1 text-xs font-semibold text-[#70C7BA]"><Bookmark className="h-4 w-4" /> Saved links ({saved.length})</button>
          </div>
          {showSaved && <div className="mb-4 grid grid-cols-2 gap-3">{saved.map(item => <a key={item.url} href={item.url} className="truncate rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm">{item.label}</a>)}</div>}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {shortcuts.map(item => <a key={item.url} href={item.url} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#70C7BA]/40">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#70C7BA]/10 text-[#70C7BA]"><Globe className="h-5 w-5" /></div>
              <div className="text-sm font-bold">{item.label}</div><div className="mt-1 truncate text-xs text-gray-500">{new URL(item.url).hostname}</div>
            </a>)}
          </div>
          <button onClick={addCurrent} disabled={!query.trim()} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 py-3 text-xs font-semibold text-gray-400 disabled:opacity-40"><Plus className="h-4 w-4" /> Save current address</button>
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="h-5 w-5 text-[#70C7BA]" /> Privacy by design</div>
          <p className="mt-2 text-sm leading-6 text-gray-400">This PWA does not request wallet seed phrases, private keys or browser permissions it does not need. Searches are sent to DuckDuckGo when you submit them. This web app does not provide Android's native Kazview engine, system-wide tracker blocking, native Kaspa wallet signing or a full independent browser engine.</p>
        </section>

        <section className="mt-5 rounded-2xl border border-white/10 p-5">
          <h2 className="text-sm font-bold">iPhone web app</h2>
          <p className="mt-2 text-sm leading-6 text-gray-400">{isStandalone ? 'Kazium is running from your Home Screen.' : 'Install Kazium from Safari using Share → Add to Home Screen, then enable Open as Web App.'}</p>
          <button onClick={() => setShowInstall(true)} className="mt-3 text-sm font-bold text-[#70C7BA]">View installation steps <ArrowRight className="ml-1 inline h-4 w-4" /></button>
        </section>
        <footer className="pb-8 pt-10 text-center text-xs text-gray-600">Kazium · {currentHost} · iPhone PWA</footer>
      </main>

      {showInstall && <div role="dialog" aria-modal="true" aria-labelledby="install-title" className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 sm:items-center">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#171A20] p-6" style={{ paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}>
          <div className="mb-4 flex items-center justify-between"><h2 id="install-title" className="text-lg font-extrabold">Install Kazium on iPhone</h2><button onClick={() => setShowInstall(false)} aria-label="Close"><X className="h-5 w-5" /></button></div>
          <ol className="space-y-4 text-sm text-gray-300">
            <li className="flex gap-3"><span className="text-[#70C7BA]">1.</span> Open this page in Safari (not an in-app browser).</li>
            <li className="flex gap-3"><span className="text-[#70C7BA]">2.</span> Tap the Share icon in Safari.</li>
            <li className="flex gap-3"><span className="text-[#70C7BA]">3.</span> Choose “Add to Home Screen”.</li>
            <li className="flex gap-3"><span className="text-[#70C7BA]">4.</span> Enable “Open as Web App”, then tap Add.</li>
          </ol>
          <button onClick={() => setShowInstall(false)} className="mt-6 w-full rounded-xl bg-[#70C7BA] py-3 font-extrabold text-[#0C0D10]">Got it</button>
        </div>
      </div>}
    </div>
  );
}
