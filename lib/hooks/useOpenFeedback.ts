import { useTranslation } from 'react-i18next';

import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as WebBrowser from 'expo-web-browser';

import { useThemeColor } from './useThemeColor';

// The feedback forms' "Device" question (Google Forms' prefill id, from "Get pre-filled link").
// Each language has its own form, so each has its own id. Left out of the link while empty.
const deviceEntry: Record<string, string> = {
  en: '',
  lt: '',
};

// e.g. "3.0.0 (26120602) · iOS 18.2 · iPhone 15 Pro (iPhone16,1)"
function deviceInfo() {
  const config = Constants.expoConfig;
  const build =
    process.env.EXPO_OS === 'ios'
      ? config?.ios?.buildNumber
      : process.env.EXPO_OS === 'android'
        ? config?.android?.versionCode
        : undefined;
  const app = build ? `${config?.version} (${build})` : config?.version;
  const os = [process.env.EXPO_OS === 'web' ? 'web' : null, Device.osName, Device.osVersion].filter(Boolean).join(' ');
  const model = [
    // Android model names often leave the brand out ("SM-S911B")
    process.env.EXPO_OS === 'android' ? Device.manufacturer : null,
    Device.modelName,
    Device.modelId ? `(${Device.modelId})` : null,
  ]
    .filter(Boolean)
    .join(' ');
  return [app, os, model].filter(Boolean).join(' · ');
}

export default function useOpenFeedback() {
  const { t, i18n } = useTranslation();
  const primary = useThemeColor('primary');

  const openFeedback = (songName = '') => {
    const entry = deviceEntry[i18n.language];
    const device = entry ? `&entry.${entry}=${encodeURIComponent(deviceInfo())}` : '';
    return WebBrowser.openBrowserAsync(`${t('feedbackUrl')}${encodeURIComponent(songName)}${device}`, {
      controlsColor: primary,
      presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
      dismissButtonStyle: 'close',
    });
  };

  return openFeedback;
}
