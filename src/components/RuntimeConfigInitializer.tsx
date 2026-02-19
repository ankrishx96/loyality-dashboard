'use client';

import { useEffect } from 'react';
import { initRuntimeConfig } from '@/lib/runtime-config';

export function RuntimeConfigInitializer() {
  useEffect(() => {
    initRuntimeConfig();
  }, []);

  return null;
}
