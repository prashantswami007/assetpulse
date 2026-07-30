import { Settings as SettingsIcon } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ComingSoon } from '@/components/shared/ComingSoon';

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Platform preferences, thresholds and user management." />
      <ComingSoon
        icon={SettingsIcon}
        title="Settings module arrives in a later iteration"
        note="Alert thresholds, unit preferences, and user role management."
      />
    </>
  );
}
