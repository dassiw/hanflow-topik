import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hanflow.topik',
  appName: 'HanFlow TOPIK',
  webDir: 'dist',
  android: {
    backgroundColor: '#F5F6FA',
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#F5F6FA',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#F5F6FA',
    },
  },
};

export default config;
