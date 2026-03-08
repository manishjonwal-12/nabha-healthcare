'use client';

import React, { useEffect, useState } from 'react';
import { initializeFirebase } from './index';
import { FirebaseProvider } from './provider';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { Auth } from 'firebase/auth';
import { Database } from 'firebase/database';

export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
  const [instances, setInstances] = useState<{
    app: FirebaseApp;
    db: Firestore;
    auth: Auth;
    rtdb: Database;
  } | null>(null);

  useEffect(() => {
    const { app, db, auth, rtdb } = initializeFirebase();
    setInstances({ app, db, auth, rtdb });
  }, []);

  if (!instances) return null;

  return (
    <FirebaseProvider
      app={instances.app}
      db={instances.db}
      auth={instances.auth}
      rtdb={instances.rtdb}
    >
      {children}
    </FirebaseProvider>
  );
}
