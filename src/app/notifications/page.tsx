'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, Heart, ThumbsUp, Download, MessageCircle, Trash2, Check } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '@/lib/auth-provider';
import { supabase } from '@/lib/supabase';

interface Notification {
  id: string;
  type: string;
  message: string;
  created_at: string;
  read: boolean;
  user_name?: string;
  user_avatar?: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    if (!user) return;
    try {
      // For now, show empty state as we don't have notification system implemented
      setNotifications([]);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-600">Please log in to view notifications</h1>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
            🔔 Notifications
          </h1>
          <div className="flex gap-2">
            <Button size="sm" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <Check className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
            <Button variant="outline" size="sm" className="border-red-500 text-red-600 hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          </div>
        </div>



        <Card className="bg-gradient-to-br from-white via-gray-50 to-blue-50 shadow-xl border-2 border-dashed border-gray-300">
          <CardContent className="p-12 text-center">
            <Bell className="h-16 w-16 mx-auto text-gray-400 mb-4 animate-pulse" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No notifications yet</h3>
            <p className="text-gray-500">You'll see notifications here when people interact with your documents.</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}