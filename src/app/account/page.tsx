import { buildMetadata } from '@/lib/seo';
import { AccountClient } from '@/components/account/AccountClient';

export const metadata = buildMetadata({
  title: 'Account',
  description: 'View your recent orders, saved products, browsing history, and display currency.',
  path: '/account',
});

export default function AccountPage() {
  return <AccountClient />;
}
