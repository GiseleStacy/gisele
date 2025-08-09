import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.wesleyespindula.gisele',
  appName: 'Gisele Stacy',
  webDir: 'www',
  server: {
    url: 'https://wesleyespindula.com',
    cleartext: false,
    allowNavigation: ['wesleyespindula.com']
  }
};

export default config;
