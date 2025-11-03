'use client';

import React from 'react';
import { useLanguage } from '@/context/language-provider';
import get from 'lodash/get';

export function useTranslation() {
  const { translations } = useLanguage();

  const t = (key: string, defaultValue?: string): string => {
    return get(translations, key, defaultValue ?? key);
  };
  
  const T = ({ children }: { children: string }) => {
    return <>{t(children)}</>;
  };

  return { t, T };
}
