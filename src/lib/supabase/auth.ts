import { useEffect } from 'react';

import { signIn, signOut } from '@/features/auth/use-auth-store';

import { supabase } from './client';

/**
 * Bridges Supabase's own session lifecycle into this template's existing
 * `useAuthStore` (src/features/auth/use-auth-store.tsx) so route guards and the rest
 * of the app keep working against the store's existing {access, refresh} token shape
 * — nothing downstream needs to know Supabase is the auth provider.
 *
 * Call `useSupabaseAuthSync()` once, near the app root (e.g. in src/app/_layout.tsx),
 * alongside the existing `hydrateAuth()` call.
 */
export function useSupabaseAuthSync() {
  useEffect(() => {
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        signIn({ access: session.access_token, refresh: session.refresh_token });
      }
      else {
        signOut();
      }
    });
    return () => subscription.subscription.unsubscribe();
  }, []);
}

export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error)
    throw error;
  return data;
}

export async function signUpWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error)
    throw error;
  return data;
}

export async function signOutOfSupabase() {
  const { error } = await supabase.auth.signOut();
  if (error)
    throw error;
}
