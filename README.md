# Kazium Browser Website

The official web portal for **Kazium**, an open-source Android browser that combines everyday web browsing, privacy controls and Kaspa ecosystem connectivity.

Kazium's Android application is built with Kotlin and Jetpack Compose. Its Kazview browser integration coordinates Android System WebView with Android browser APIs such as Jetpack WebKit and Custom Tabs. Ordinary websites continue to render through Android System WebView; Kaspa integration provides wallet, dApp and ecosystem connectivity rather than replacing the web rendering engine.

## Application at a glance

- **Platform:** Android
- **Native interface:** Kotlin + Jetpack Compose (Material 3)
- **Website rendering:** Android System WebView
- **Browser integration:** Jetpack WebKit and Custom Tabs
- **Local persistence:** AndroidX Room / SQLite
- **Networking:** OkHttp and Cronet integration
- **Security:** Android Keystore and SHA-256 release verification
- **License:** Apache License 2.0

## Website capabilities

- Displays the latest Android release from the official GitHub Releases feed.
- Offers the signed APK when the expected release asset is available.
- Displays a published SHA-256 digest when the release asset provides one.
- Provides a QR code to make Android installation easier.
- Presents Kazium's current browser architecture and capabilities.

Peer discovery and lightweight local-network services are experimental development areas. The website distinguishes these projects from stable browser functionality and does not claim that Kazium replaces the public web with a fully decentralized network.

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
