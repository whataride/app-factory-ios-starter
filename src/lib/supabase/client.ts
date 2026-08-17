import Env from '@env';

import { createClient } from '@supabase/supabase-js';

import { supabaseStorageAdapter } from './storage-adapter';

/**
 * The one Supabase client for the app — auth, Postgres, and storage all go through
 * this. `autoRefreshToken`/`persistSession` keep the session alive across app
 * restarts via the MMKV-backed storage adapter; `detectSessionInUrl: false` because
 * there's no browser URL to inspect in React Native.
 */
export const supabase = createClient(Env.EXPO_PUBLIC_SUPABASE_URL, Env.EXPO_PUBLIC_SUPABASE_ANON_KEY, {
  auth: {
    storage: supabaseStorageAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
