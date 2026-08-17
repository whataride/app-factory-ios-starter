import Env from '@env';
import { Platform } from 'react-native';

import Purchases from 'react-native-purchases';

/**
 * Configures RevenueCat once at app startup. Call `configurePurchases()` near the app
 * root (e.g. src/app/_layout.tsx), after a user id is known if you want purchases
 * attributed to a specific account (pass it as `appUserID`; omit to let RevenueCat
 * generate an anonymous id and call `Purchases.logIn(userId)` after sign-in instead).
 *
 * No-ops (logs a warning) if the seed's product doesn't monetize via IAP and the
 * platform-specific RevenueCat key was never set — see env.ts.
 */
export function configurePurchases(appUserID?: string) {
  const apiKey = Platform.select({
    ios: Env.EXPO_PUBLIC_REVENUECAT_API_KEY_IOS,
    android: Env.EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID,
  });

  if (!apiKey) {
    console.warn(
      '[revenuecat] no API key set for this platform — skipping configure(). '
      + 'Set EXPO_PUBLIC_REVENUECAT_API_KEY_IOS/ANDROID if this product monetizes via IAP.',
    );
    return;
  }

  Purchases.configure({ apiKey, appUserID });
}

export { Purchases };
