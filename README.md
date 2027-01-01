# Kazium Browser Website

The official web portal for **Kazium**, an open-source Android browser that combines everyday web browsing, privacy controls and Kaspa ecosystem connectivity.

Kazium's Android application is built with Kotlin and Jetpack Compose. Its Kazview browser integration coordinates Android System WebView with Android browser APIs such as Jetpack WebKit and Custom Tabs. Ordinary websites continue to render through Android System WebView; Kaspa integration provides wallet, dApp and ecosystem connectivity rather than replacing the web rendering engine.

## Application at a glance

- **Platform:** Android (current app configuration: minSdk 24, targetSdk 36, compileSdk 36)
- **Native interface:** Kotlin + Jetpack Compose (Material 3)
- **Website rendering:** Android System WebView
- **Browser integration:** Jetpack WebKit and Custom Tabs
- **Local persistence:** AndroidX Room / SQLite
- **Networking:** OkHttp and Cronet integration
- **Security:** Android Keystore-backed credential protection; SHA-256 verification when a release publishes a digest
- **License:** Apache License 2.0

## Website capabilities

- Displays the latest Android release from the official GitHub Releases feed.
- Offers the signed APK when the expected release asset is available.
- Displays a published SHA-256 digest when the release asset provides one.
- Provides a QR code to make Android installation easier.
- Presents Kazium's current browser architecture and capabilities.

Peer discovery and lightweight local-network services are experimental development areas. Blood is also an in-development browser-chrome/UI integration, not a completed replacement for Android System WebView. Ordinary page navigation continues to use the installed Android System WebView for rendering and Android's normal DNS path; relay-scoped encrypted DNS does not provide browser-wide DNS encryption or public-IP masking. The website does not claim that Kazium replaces the public web with a fully decentralized network.

## Development

```bash
npm install
npm run dev
```

Build the production website:

```bash
npm run build
```

Run the TypeScript check:

```bash
npm run lint
```

## Official links

- Website: https://kaspabrowser.xyz
- Android application: https://github.com/Curious-being99/Kaspa-browser-
- Releases: https://github.com/Curious-being99/Kaspa-browser-/releases

## License

This website repository is licensed under the Apache License 2.0. See [LICENSE](LICENSE).
