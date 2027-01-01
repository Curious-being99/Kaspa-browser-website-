import { GitHubRelease, FeatureItem } from '../types';

export const GITHUB_REPO_URL = 'https://github.com/Curious-being99/Kaspa-browser-';
export const GITHUB_RELEASES_URL = 'https://github.com/Curious-being99/Kaspa-browser-/releases';
export const GITHUB_API_BASE = '/api/github';

export const FEATURES: FeatureItem[] = [
  {
    id: 'kazview-hybrid-browser',
    title: 'Kazview Hybrid Browser Core',
    badge: 'Browser Core',
    iconName: 'Globe',
    category: 'core',
    description: 'A native Android browser experience built around Chromium-powered Android System WebView, Jetpack WebKit and Android Custom Tabs.',
    highlights: [
      'Multi-tab browsing with standard and isolated Stealth sessions',
      'Desktop-site mode, reader mode, page translation and PWA shortcuts',
      'Background-tab freezing and bounded tab-state preservation',
      'WebAuthn/passkey support where permitted by the installed WebView'
    ],
    techDetail: 'Kotlin + Android System WebView + Jetpack WebKit'
  },
  {
    id: 'privacy-security-controls',
    title: 'Privacy & Credential Security',
    badge: 'Security',
    iconName: 'ShieldCheck',
    category: 'privacy',
    description: 'Browser hardening, tracker filtering and protected credential handling, with clear boundaries around network privacy.',
    highlights: [
      'Tracker/ad filtering for supported subresource and ServiceWorker requests',
      'Isolated Stealth profile and site-data controls',
      'Android Keystore-backed AES-256-GCM password vault and origin-verified autofill',
      'Strict WebView settings, HTTPS intent validation and SSL error rejection'
    ],
    techDetail: 'Android Keystore + WebView security APIs'
  },
  {
    id: 'kaspa-web3-integration',
    title: 'Kaspa, Web3 & Decentralized Names',
    badge: 'Kaspa',
    iconName: 'Cpu',
    category: 'blockchain',
    description: 'Native Kaspa wallet and dApp workflows alongside supported decentralized naming and token tools.',
    highlights: [
      'On-device wallet and explicit transaction/dApp approval flows',
      'KRC-20 and KCC-20 ecosystem tooling',
      'Supported .kas, .hns, .eth and ipfs:// resolution',
      'Kaspa ecosystem hubs and signal-focused development notifications'
    ],
    techDetail: 'Kaspa wallet services + protocol resolvers'
  },
  {
    id: 'networking-research',
    title: 'Peer Discovery & Network Research',
    badge: 'Experimental',
    iconName: 'Radar',
    category: 'network',
    description: 'Local discovery and relay components are separate capabilities, not a browser-wide anonymity or decentralized transport layer. Normal browser navigation uses Android DNS; relay-scoped DoH does not encrypt all page-navigation DNS.',
    highlights: [
      'LAN/NSD discovery and Bluetooth Mesh Radar',
      'Local node manager and configurable endpoint reachability checks',
      'Relay-scoped encrypted DNS; ordinary page navigation still uses Android DNS',
      'Local relays do not hide the device public IP without a configured upstream proxy'
    ],
    techDetail: 'Local networking components; scope varies by feature'
  },
  {
    id: 'blood-ui-migration',
    title: 'Blood Browser UI Migration',
    badge: 'In Development',
    iconName: 'Layers',
    category: 'core',
    description: 'An incremental effort to bring Blood-based browser chrome into Kazium without replacing the proven Android website renderer.',
    highlights: [
      'Blood UI integration is being developed behind a controlled rollout',
      'Android System WebView remains responsible for website rendering',
      'Existing Kotlin browser UI remains the fallback during migration',
      'Wallet implementation and desktop-site behavior remain separate'
    ],
    techDetail: 'Progressive Blood UI integration; not a renderer replacement'
  }
];

export const TECH_SPECS = [
  { label: 'Platform', value: 'Android (API 24–36)' },
  { label: 'Native UI', value: 'Kotlin + Jetpack Compose (Material 3)' },
  { label: 'Browser core', value: 'Kazview orchestration layer' },
  { label: 'Website rendering', value: 'Android System WebView (Chromium/Blink)' },
  { label: 'Browser APIs', value: 'Jetpack WebKit + Android Custom Tabs' },
  { label: 'Networking', value: 'OkHttp + Cronet integration' },
  { label: 'Local persistence', value: 'AndroidX Room / SQLite' },
  { label: 'Credential security', value: 'Android Keystore AES-256-GCM' },
  { label: 'Native extensions', value: 'Optional Rust JNI search crates' },
  { label: 'License', value: 'Apache License 2.0' }
];

export const FAQS = [
  {
    q: 'What is Kazium?',
    a: 'Kazium is an open-source Android browser and Kaspa Web3 gateway built with Kotlin and Jetpack Compose. It combines a full web browsing experience with privacy controls, credential security and Kaspa ecosystem features.'
  },
  {
    q: 'What is Kazview?',
    a: 'Kazview is Kazium’s browser-core coordinator. It builds on Android System WebView (Chromium/Blink), Jetpack WebKit and Android Custom Tabs, adding renderer warmup, browser configuration, tab lifecycle management, privacy controls and passkey handoff.'
  },
  {
    q: 'Does Kazium use Kaspa as its website rendering engine?',
    a: 'No. Ordinary websites are rendered by Android System WebView. Kaspa integration provides wallet, dApp, token and decentralized-name capabilities; it does not replace the web rendering engine.'
  },
  {
    q: 'What is the Blood browser integration?',
    a: 'Blood is being integrated progressively as a browser UI layer. This work does not replace Android System WebView as the website renderer. The existing Kotlin browser UI remains the fallback while the integration is developed and verified.'
  },
  {
    q: 'Does Kazium encrypt all browser DNS traffic or hide my IP address?',
    a: 'No. The current encrypted DNS resolver is scoped to local relay components; normal browser page navigation still uses Android’s DNS path. Local relay components do not hide the device public IP by themselves. Android Private DNS can be enabled in system settings for phone-wide DNS encryption.'
  },
  {
    q: 'Which privacy and credential protections are included?',
    a: 'Kazium includes supported tracker and advertising request filtering, isolated Stealth browsing profiles, site-data controls, and an Android Keystore-backed credential vault with origin-verified autofill. Website behavior and passkey availability can also depend on the installed Android System WebView and site policy.'
  },
  {
    q: 'How do I download and verify Kazium?',
    a: 'Use the download control to check the official GitHub Releases feed. The website offers the expected signed APK asset when it is available and displays its SHA-256 digest when the release publishes one. If the asset is unavailable, it opens the official releases page.'
  },
  {
    q: 'Is Kazium open source?',
    a: 'Yes. Kazium is published under the Apache License 2.0. You can inspect the Android application source, build configuration and release history in the official GitHub repository.'
  }
];
