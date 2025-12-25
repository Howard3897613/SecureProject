'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import MainSidebar from '@/components/main-sidebar';
import { Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { useUser, useAuthReady } from '@/firebase';
import { Loader2 } from 'lucide-react';

export default function MainLayout({ children }: { children: ReactNode }) {
  const { user, loading: userLoading } = useUser();
  const isAuthReady = useAuthReady();
  const router = useRouter();

  useEffect(() => {
    // Only redirect when auth is ready AND user loading is complete, and there is no user.
    if (isAuthReady && !userLoading && !user) {
      router.push('/login');
    }
  }, [isAuthReady, user, router, userLoading]); // The missing userLoading dependency is now added.

  // While we wait for the initial auth state to resolve OR for the user object to load,
  // show a loading screen. This is the crucial check that prevents premature renders.
  if (!isAuthReady || userLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // If we have passed the loading stage, we can now render the layout.
  // The useEffect above will handle redirecting unauthenticated users.
  // This ensures that for authenticated users, client-side navigation
  // correctly renders the new `children` without getting stuck or looping.
  return (
    <>
      <Sidebar>
        <MainSidebar />
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </SidebarInset>
    </>
  );
}
