
import { AppLayout } from '@/components/app-layout';
import { Bell } from 'lucide-react';

export default function NotificationsPage() {
  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Bell className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
              Notifications
            </h1>
            <p className="text-muted-foreground mt-1">
              Your recent updates and alerts.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center text-center py-20 bg-card/50 rounded-lg border-2 border-dashed border-border">
          <Bell className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold text-foreground">No New Notifications</h2>
          <p className="text-muted-foreground mt-2 max-w-md">
              You're all caught up! We'll let you know when there's something new.
          </p>
      </div>
    </AppLayout>
  );
}
