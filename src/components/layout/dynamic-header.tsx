'use client';

import { useState, useEffect } from 'react';
import { LanguageSwitcher } from '../language-switcher';
import { UserNav } from './user-nav';

export function DynamicHeader() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      {isClient ? (
        <>
          <LanguageSwitcher />
          <div className="ml-4">
            <UserNav />
          </div>
        </>
      ) : (
        <>
          <div className="h-10 w-10" />
          <div className="ml-4">
            <div className="h-9 w-9 rounded-full bg-muted" />
          </div>
        </>
      )}
    </>
  );
}
