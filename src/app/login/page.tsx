'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Chrome, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUser, signInWithGoogle, useAuthReady } from '@/firebase';
import { Shield } from 'lucide-react';

export default function LoginPage() {
  const { user, loading: userLoading } = useUser();
  const isAuthReady = useAuthReady();
  const router = useRouter();

  useEffect(() => {
    if (isAuthReady && !userLoading && user) {
      router.push('/');
    }
  }, [isAuthReady, user, userLoading, router]);

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Error signing in with Google: ', error);
    }
  };

  // Show loading indicator while auth status is being determined or if a user
  // object is being loaded. This prevents the login page from flashing
  // for an already logged-in user.
  if (!isAuthReady || userLoading || user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 rounded-lg border bg-card p-8 text-card-foreground">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-primary p-2 text-primary-foreground">
            <Shield size={24} />
          </div>
          <h1 className="text-lg font-semibold">安全課程專案</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          請登入以繼續
        </p>
        <Button onClick={handleSignIn} className="w-full">
          <Chrome className="mr-2 h-4 w-4" />
          使用 Google 登入
        </Button>
      </div>
    </div>
  );
}
