/**
 * Centralized Runtime Configuration System
 * 
 * This module provides a single source of truth for all runtime environment variables.
 * Inspired by Nuxt.js runtimeConfig pattern, it allows environment variables to be
 * injected at runtime rather than build time.
 * 
 * Usage:
 *   import { useRuntimeConfig } from '@/lib/runtime-config';
 *   const config = useRuntimeConfig();
 *   const url = config.public.pulseAssistUrl;
 */

interface RuntimeConfig {
  NEXT_PUBLIC_PULSE_ASSIST_URL: string;
  NEXT_PUBLIC_API_URL: string;
}

let runtimeConfig: RuntimeConfig | null = null;
let configPromise: Promise<void> | null = null;

async function fetchRuntimeConfig(): Promise<void> {
  try {
    const response = await fetch('/api/runtime-config', {
      cache: 'no-store',
    });
    if (response.ok) {
      runtimeConfig = await response.json();
      console.log('✅ Runtime config loaded:', runtimeConfig);
    } else {
      console.error('❌ Failed to fetch runtime config');
    }
  } catch (error) {
    console.error('❌ Error fetching runtime config:', error);
  }
}

/**
 * Get runtime configuration (Nuxt-style API)
 * This is the recommended way to access configuration
 */
export function useRuntimeConfig() {
  const getConfig = (): RuntimeConfig => {
    if (typeof window === 'undefined') {
      return {
        NEXT_PUBLIC_PULSE_ASSIST_URL: process.env.NEXT_PUBLIC_PULSE_ASSIST_URL || 'https://pulse-assist.fieldassist.io',
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://pulse-analytics-api.fieldassist.io',
      };
    }

    if (!runtimeConfig) {
      if (!configPromise) {
        configPromise = fetchRuntimeConfig();
      }
      return {
        NEXT_PUBLIC_PULSE_ASSIST_URL: process.env.NEXT_PUBLIC_PULSE_ASSIST_URL || 'https://pulse-assist.fieldassist.io',
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://pulse-analytics-api.fieldassist.io',
      };
    }

    return runtimeConfig;
  };

  const config = getConfig();

  return {
    public: {
      pulseAssistUrl: config.NEXT_PUBLIC_PULSE_ASSIST_URL,
      apiUrl: config.NEXT_PUBLIC_API_URL,
    },
  };
}

/**
 * Legacy function for backward compatibility
 * @deprecated Use useRuntimeConfig() instead
 */
export function getRuntimeConfig(key: 'NEXT_PUBLIC_PULSE_ASSIST_URL' | 'NEXT_PUBLIC_API_URL'): string {
  if (typeof window === 'undefined') {
    return process.env[key] || '';
  }

  if (!runtimeConfig) {
    if (!configPromise) {
      configPromise = fetchRuntimeConfig();
    }
    return process.env[key] || '';
  }

  return runtimeConfig[key];
}

/**
 * Initialize runtime config on app startup
 */
export async function initRuntimeConfig(): Promise<void> {
  if (typeof window !== 'undefined' && !runtimeConfig && !configPromise) {
    configPromise = fetchRuntimeConfig();
    await configPromise;
  }
}
