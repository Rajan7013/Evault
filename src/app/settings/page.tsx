
import { AppLayout } from '@/components/app-layout';
import { Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center text-center py-20 bg-card/50 rounded-lg border-2 border-dashed border-border">
          <SettingsIcon className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold text-foreground">Settings Page</h2>
          <p className="text-muted-foreground mt-2 max-w-md">
              This page is under construction. Come back later to manage your settings.
          </p>
      </div>
    </AppLayout>
  );
}

    