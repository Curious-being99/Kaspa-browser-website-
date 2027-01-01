import { GitHubRelease, FeatureItem } from '../types';

export const GITHUB_REPO_URL = 'https://github.com/Curious-being99/Kaspa-browser-';
export const GITHUB_RELEASES_URL = 'https://github.com/Curious-being99/Kaspa-browser-/releases';
export const GITHUB_API_BASE = '/api/github';

export const FEATURES: FeatureItem[] = [
  {
    id: 'kazview-hybrid-browser',
    title: 'Kazview Hybrid Browser Engine',
    badge: 'Browser Core',
    iconName: 'Globe',
    category: 'core',
    description: 'A native Android browser experience built around Android System WebView, Jetpack WebKit and Custom Tabs integration.',
    highlights: [
      'Everyday web navigation with tabs and session controls',
      'Desktop-site mode and responsive browser interface',
      'WebView-based website rendering',
      'Custom handling for supported Kaspa-related URL schemes'
    ],
    techDetail: 'Kotlin + Android System WebView + Jetpack WebKit'
  },
  {
    id: 'privacy-security-controls',
    title: 'Privacy & Security Controls',
    badge: 'Privacy',
    iconName: 'ShieldCheck',
    category: 'privacy',
    description: 'Browser-level tools designed to give users more control over site data, tracking and sensitive local information.',
    highlights: [
      'Tracker and advertising request protection',
      'Cookie, cache and site-data management',
      'Encrypted DNS-over-HTTPS support',
      'Password and passkey vault integration with Android security features'
    ],
    techDetail: 'Android platform security + browser privacy controls'
  },
  {
    id: 'kaspa-web3-integration',
    title: 'Kaspa Ecosystem Integration',
    badge: 'Kaspa',
    iconName: 'Cpu',
    category: 'blockchain',
    description: 'A browser designed to make Kaspa tools and decentralized applications easier to access from Android.',
    highlights: [
      'Kaspa wallet functionality and dApp connectivity',
      'Kaspa-aware links and supported URI handling',
      'Access to Kaspa ecosystem resources from the browser',
      'Open-source development with publicly reviewable code'
    ],
    techDetail: 'Kaspa ecosystem connectivity'
  },
  {
    id: 'networking-research',
    title: 'Networking & Decentralized Research',
    badge: 'In Development',
    iconName: 'Radar',
    category: 'network',
    description: 'Ongoing work exploring peer discovery, local networking and more resilient ways for browser clients to connect.',
    highlights: [
      'Peer-discovery and local-network experiments',
      'Research into lightweight on-device network services',
      'Optional Rust-based search and browser-state components',
      'Experimental capabilities are clearly separated from stable browsing'
    ],
    techDetail: 'Experimental networking and Rust components'
  }
];

export const TECH_SPECS = [
  { label: 'Platform', value: 'Native Android application' },
  { label: 'Primary language', value: 'Kotlin' },
  { label: 'UI framework', value: 'Jetpack Compose (Material 3)' },
  { label: 'Website rendering', value: 'Android System WebView' },
  { label: 'Browser integration', value: 'Jetpack WebKit + Custom Tabs' },
  { label: 'Local data', value: 'AndroidX Room / SQLite' },
  { label: 'Networking', value: 'OkHttp; Cronet integration' },
  { label: 'Security', value: 'Android Keystore; SHA-256 verification' },
  { label: 'License', value: 'Apache License 2.0' }
];

export const FAQS = [
  {
    q: 'What is Kazium?',
    a: 'Kazium is an open-source Android web browser built with Kotlin and Jetpack Compose. It combines familiar web browsing with privacy controls and features for accessing the Kaspa ecosystem.'
  },
  {
    q: 'Does Kazium use Kaspa as its website rendering engine?',
    a: 'No. Websites are rendered using Android System WebView. Kaspa integration provides wallet, dApp and ecosystem connectivity; it does not replace the browser rendering engine.'
  },
  {
    q: 'What is Kazview?',
    a: 'Kazview is the browser integration layer used by Kazium. It coordinates Android System WebView with Android browser APIs such as Jetpack WebKit and Custom Tabs.'
  },
  {
    q: 'Does Kazium support decentralized networking?',
    a: 'Kazium is exploring peer discovery and local-network capabilities. These experimental features are under development and should not be confused with a fully decentralized replacement for the public web.'
  },
  {
    q: 'How do I download the latest Android release?',
    a: 'Use the download control on this website. It checks the official GitHub Releases feed and offers the signed APK asset when that exact asset is available. Otherwise, it opens the official releases page.'
  },
  {
    q: 'How can I verify the APK?',
    a: 'When a SHA-256 digest is published for the release asset, the website displays it so you can compare it with the downloaded file. Always download releases from the official repository.'
  },
  {
    q: 'Is Kazium open source?',
    a: 'Yes. Kazium is published under the Apache License 2.0. You can inspect the application source code, build configuration and release history in the official GitHub repository.'
  }
];
