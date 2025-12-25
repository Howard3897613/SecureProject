'use client';

import { useState, useEffect, type ReactNode, createContext, useContext } from 'react';
import { onAuthStateChanged, type Auth, getAuth } from 'firebase/auth';
import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';

import { firebaseConfig } from './config';
import { FirebaseProvider } from './provider';

type FirebaseServices = {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

const AuthReadyContext = createContext<boolean>(false);

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<FirebaseServices | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    setServices({ app, auth, firestore });

    const unsubscribe = onAuthStateChanged(auth, () => {
      setIsAuthReady(true);
    });

    return () => unsubscribe(); // Cleanup on unmount
  }, []);

  if (!services || !isAuthReady) {
    return null;
  }

  return (
    <FirebaseProvider
      app={services.app}
      auth={services.auth}
      firestore={services.firestore}
    >
      <AuthReadyContext.Provider value={isAuthReady}>
        {children}
      </AuthReadyContext.Provider>
    </FirebaseProvider>
  );
}

export const useAuthReady = () => useContext(AuthReadyContext);
