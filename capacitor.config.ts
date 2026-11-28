import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.openstore.app',
  appName: 'OpenStore',
  webDir: 'dist',
  android: {
    // A loja é uma SPA (HashRouter), então não há nada servido fora do bundle.
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
}

export default config
