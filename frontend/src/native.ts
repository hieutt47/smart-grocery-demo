/// <reference types="vite/client" />
import {Capacitor} from '@capacitor/core';
import {App as CapApp} from '@capacitor/app';
import {Haptics, ImpactStyle} from '@capacitor/haptics';
import {Share} from '@capacitor/share';
import {StatusBar, Style} from '@capacitor/status-bar';

const DEFAULT_PUBLIC_BASE_URL = 'https://bua-nha-demo-vx8c.onrender.com';

export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}

export function getApiBaseUrl(): string {
  if (!isNativeApp()) return '';
  const configured = (import.meta.env.VITE_API_BASE_URL as string | undefined) || DEFAULT_PUBLIC_BASE_URL;
  return configured.replace(/\/$/, '');
}

export function getPublicBaseUrl(): string {
  return getApiBaseUrl() || window.location.origin;
}

export async function hapticLight(): Promise<void> {
  if (!isNativeApp()) return;
  try {
    await Haptics.impact({style: ImpactStyle.Light});
  } catch {
    // Ignore on unsupported devices or simulators
  }
}

export async function shareViaNative(title: string, text: string, url: string): Promise<boolean> {
  if (!isNativeApp()) return false;
  try {
    await Share.share({title, text, url, dialogTitle: title});
    return true;
  } catch {
    return false;
  }
}

export function setupNativeShell(onBack: () => boolean): () => void {
  if (!isNativeApp()) return () => {};

  void StatusBar.setStyle({style: Style.Light}).catch(() => {});
  void StatusBar.setBackgroundColor({color: '#f8f7f3'}).catch(() => {});

  const listenerPromise = CapApp.addListener('backButton', ({canGoBack}) => {
    if (!onBack() && !canGoBack) {
      void CapApp.exitApp();
    }
  });

  return () => {
    void listenerPromise.then(handle => handle.remove()).catch(() => {});
  };
}
