// CommonJS on purpose: Expo transpiles this file only, and loads what it requires as is.
const { cloudPlugins } = require("./app.config.cloud.js")

const IS_DEV = process.env.NODE_ENV === "development"

export default {
  expo: {
    name: IS_DEV ? "JLA Asociados dev" : "JLA Asociados",
    slug: "app",
    version: "1.0.0",
    scheme: IS_DEV ? "jla-dev" : "jla",
    orientation: "portrait",
    icon: "./assets/jla-symbol-1024.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    experiments: {
      autolinkingModuleResolution: true,
    },
    splash: {
      image: "./assets/jla-symbol.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: IS_DEV ? "ai.teros.chat-dev" : "ai.teros.chat",
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/jla-symbol.png",
        backgroundColor: "#ffffff",
      },
      package: IS_DEV ? "ai.teros.chat.dev" : "ai.teros.chat",
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: "./assets/jla-symbol.png",
      bundler: "metro",
      // TEMPORARY: single bundle for all environments.
      // With 'static' output, Metro generates a separate JS chunk per
      // React.lazy() window. On iOS Safari mobile, when the virtual keyboard
      // opens it can trigger a layout reflow that remounts window components.
      // The remount fires a fresh dynamic import() for the chunk — if the
      // network is flaky or Safari has evicted the HTTP cache, the import
      // stalls and the Suspense fallback (TerosLoading) shows forever.
      // 'single' bundles everything into one file, eliminating dynamic
      // imports entirely. This trades initial load size for stability.
      // TODO: re-enable 'static' once the mobile keyboard remount issue is
      // fixed (prevent unnecessary remounts on viewport resize, or add
      // service-worker precaching for hashed chunks).
      output: "single",
      // PWA Configuration
      name: "JLA Asociados - Agentes inteligentes",
      shortName: "JLA",
      description: "Plataforma de agentes inteligentes de JLA Asociados, correduría de seguros.",
      themeColor: "#D42129",
      backgroundColor: "#ffffff",
      display: "standalone",
      orientation: "portrait",
      startUrl: "/",
      lang: "en",
    },
    extra: {
      eas: {
        projectId: "7d82a725-7473-485e-a30f-432007d70c42",
      },
    },
    plugins: [
      "expo-font",
      // Plugins only the Teros cloud build adds; none in the public tree (OBS-REQ-4).
      ...cloudPlugins(),
    ],
  },
}
