import type { CustomerInfo, PurchasesOffering, PurchasesPackage } from 'react-native-purchases';

import { createMutation, createQuery } from 'react-query-kit';

import { Purchases } from './client';

/** Current entitlements/subscription status for the signed-in user. */
export const useCustomerInfo = createQuery<CustomerInfo, void>({
  queryKey: ['revenuecat', 'customer-info'],
  fetcher: () => Purchases.getCustomerInfo(),
});

/** Available offerings (paywalls) configured in the RevenueCat dashboard. */
export const useOfferings = createQuery<PurchasesOffering | null, void>({
  queryKey: ['revenuecat', 'offerings'],
  fetcher: async () => {
    const offerings = await Purchases.getOfferings();
    return offerings.current;
  },
});

export const usePurchasePackage = createMutation<CustomerInfo, { pkg: PurchasesPackage }>({
  mutationFn: async ({ pkg }) => {
    const { customerInfo } = await Purchases.purchasePackage(pkg);
    return customerInfo;
  },
});

/** True if the named entitlement (as configured in RevenueCat) is currently active. */
export function hasEntitlement(customerInfo: CustomerInfo | undefined, entitlementId: string): boolean {
  return Boolean(customerInfo?.entitlements.active[entitlementId]);
}
