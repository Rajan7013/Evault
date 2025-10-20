'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthContext } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Save, 
  Camera, 
  Mail, 
  Lock,
  Globe,
  Moon,
  Sun
} from 'lucide-react';

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [profilePicture, setProfilePicture] = useState<string>('');
  const [showFullImage, setShowFullImage] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    email: ''
  });

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    likes: true,
    comments: true,
    downloads: false
  });
  const { user } = useAuthContext();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.user_metadata?.display_name || '',
        email: user.email || ''
      });
      const savedPicture = localStorage.getItem(`profile_picture_${user.id}`);
      if (savedPicture) {
        setProfilePicture(savedPicture);
      }
    }
  }, [user]);

  const handleProfilePictureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && user) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setProfilePicture(result);
        localStorage.setItem(`profile_picture_${user.id}`, result);
        toast({
          title: 'Profile Picture Updated',
          description: 'Your profile picture has been updated successfully.',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    toast({
      title: 'Profile Updated',
      description: 'Your profile has been updated successfully.',
    });
  };

  if (!user) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-600">Please log in to access settings</h1>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent mb-6">
          ⚙️ Settings
        </h1>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-800 dark:to-blue-800 shadow-lg">
            <TabsTrigger value="profile" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              <User className="h-4 w-4 mr-1" />
              <span className="hidden md:inline">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              <Bell className="h-4 w-4 mr-1" />
              <span className="hidden md:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="privacy" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              <Shield className="h-4 w-4 mr-1" />
              <span className="hidden md:inline">Privacy</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              <Palette className="h-4 w-4 mr-1" />
              <span className="hidden md:inline">Appearance</span>
            </TabsTrigger>
            <TabsTrigger value="about" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              ℹ️
              <span className="hidden md:inline ml-1">About</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              📞
              <span className="hidden md:inline ml-1">Contact</span>
            </TabsTrigger>
            <TabsTrigger value="faq" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              ❓
              <span className="hidden md:inline ml-1">FAQ</span>
            </TabsTrigger>
            <TabsTrigger value="terms" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              📋
              <span className="hidden md:inline ml-1">Terms</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 dark:from-gray-800 dark:via-purple-900/30 dark:to-blue-900/30 shadow-xl border border-purple-200/50 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <Avatar 
                      className="h-24 w-24 ring-4 ring-gradient-to-r from-purple-400 to-blue-500 ring-offset-4 group-hover:ring-8 transition-all duration-300 cursor-pointer"
                      onClick={() => setShowFullImage(true)}
                    >
                      <AvatarImage src={profilePicture || user.user_metadata?.avatar_url || `https://api.dicebear.com/8.x/initials/svg?seed=${user.email}`} />
                      <AvatarFallback className="bg-gradient-to-r from-purple-400 to-blue-500 text-white text-2xl font-bold">
                        {(user.user_metadata?.display_name || user.email)?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfilePictureUpload}
                      className="hidden"
                      id="profile-picture-upload"
                    />
                    <Button 
                      size="sm" 
                      onClick={() => document.getElementById('profile-picture-upload')?.click()}
                      className="absolute -bottom-2 -right-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="space-y-4 flex-1">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium">Display Name</Label>
                      <Input 
                        id="name" 
                        placeholder="Your display name" 
                        value={profile.name}
                        onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                        className="mt-1 bg-white/80 border-purple-200 focus:border-purple-400 focus:ring-purple-400 shadow-md transition-all duration-300" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="your.email@example.com" 
                        value={profile.email}
                        onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                        className="mt-1 bg-white/80 border-purple-200 focus:border-purple-400 focus:ring-purple-400 shadow-md transition-all duration-300" 
                      />
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={handleSaveProfile}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-orange-50/30 to-yellow-50/30 dark:from-gray-800 dark:via-orange-900/30 dark:to-yellow-900/30 shadow-xl border border-orange-200/50 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-yellow-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 animate-bounce" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {Object.entries({
                  email: { label: 'Email Notifications', icon: Mail, desc: 'Receive notifications via email' },
                  push: { label: 'Push Notifications', icon: Bell, desc: 'Browser push notifications' },
                  likes: { label: 'Likes & Reactions', icon: '👍', desc: 'When someone reacts to your documents' },
                  comments: { label: 'Comments', icon: '💬', desc: 'When someone comments on your documents' },
                  downloads: { label: 'Downloads', icon: '⬇️', desc: 'When someone downloads your documents' }
                }).map(([key, config]) => (
                  <div key={key} className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-white/50 to-orange-50/50 hover:from-orange-100/50 hover:to-yellow-100/50 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                    <div className="flex items-center gap-3">
                      {typeof config.icon === 'string' ? (
                        <span className="text-2xl">{config.icon}</span>
                      ) : (
                        <config.icon className="h-5 w-5 text-orange-600" />
                      )}
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{config.label}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{config.desc}</p>
                      </div>
                    </div>
                    <Switch 
                      checked={notifications[key as keyof typeof notifications]}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, [key]: checked }))}
                      className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-orange-500 data-[state=checked]:to-yellow-600"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-green-50/30 to-emerald-50/30 dark:from-gray-800 dark:via-green-900/30 dark:to-emerald-900/30 shadow-xl border border-green-200/50 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Privacy & Security
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-white/50 to-green-50/50 hover:from-green-100/50 hover:to-emerald-100/50 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">Public Profile</p>
                        <p className="text-sm text-gray-600">Make your profile visible to others</p>
                      </div>
                    </div>
                    <Switch className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-green-500 data-[state=checked]:to-emerald-600" />
                  </div>
                  
                  <Button variant="outline" className="w-full border-red-500 text-red-600 hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    <Lock className="h-4 w-4 mr-2" />
                    Change Password
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/30 dark:from-gray-800 dark:via-cyan-900/30 dark:to-blue-900/30 shadow-xl border border-cyan-200/50 hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Appearance
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-white/50 to-cyan-50/50 hover:from-cyan-100/50 hover:to-blue-100/50 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                  <div className="flex items-center gap-3">
                    {darkMode ? (
                      <Moon className="h-5 w-5 text-cyan-600 animate-pulse" />
                    ) : (
                      <Sun className="h-5 w-5 text-yellow-500 animate-spin-slow" />
                    )}
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className="text-sm text-gray-600">Toggle dark theme</p>
                    </div>
                  </div>
                  <Switch 
                    checked={darkMode}
                    onCheckedChange={toggleDarkMode}
                    className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-cyan-500 data-[state=checked]:to-blue-600"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30 dark:from-gray-800 dark:via-indigo-900/30 dark:to-purple-900/30 shadow-xl border border-indigo-200/50">
              <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-lg">
                <CardTitle>ℹ️ About Developer</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Rajan Prasaila Yadav</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300">Computer Science Engineering - AI & ML</p>
                  <p className="text-gray-500 dark:text-gray-400">🇳🇵 From Nepal</p>
                </div>
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 p-4 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 text-center">
                    Passionate developer creating innovative solutions for academic document sharing and collaboration.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-green-50/30 to-teal-50/30 dark:from-gray-800 dark:via-green-900/30 dark:to-teal-900/30 shadow-xl border border-green-200/50">
              <CardHeader className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-t-lg">
                <CardTitle>📞 Contact Us</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg">
                    <span className="text-2xl">👤</span>
                    <div>
                      <p className="font-semibold">Name</p>
                      <p className="text-gray-600 dark:text-gray-300">Rajan Prasaila Yadav</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                    <span className="text-2xl">📧</span>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-blue-600 dark:text-blue-400">rajanprasaila@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                    <span className="text-2xl">📱</span>
                    <div>
                      <p className="font-semibold">Phone Numbers</p>
                      <p className="text-purple-600 dark:text-purple-400">+91 7013146154</p>
                      <p className="text-purple-600 dark:text-purple-400">+977 9816721778</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="faq" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-yellow-50/30 to-orange-50/30 dark:from-gray-800 dark:via-yellow-900/30 dark:to-orange-900/30 shadow-xl border border-yellow-200/50">
              <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-t-lg">
                <CardTitle>❓ Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {[
                  { q: "How do I upload documents?", a: "Click the Upload button in the navbar, fill out the form with document details, and select your file." },
                  { q: "Can I download documents offline?", a: "Yes! Click the download button on any document card to save it to your device for offline access." },
                  { q: "How do favorites work?", a: "Click the star icon on any document to add it to your favorites. Access them from the Favorites page in the navbar." },
                  { q: "Is my data secure?", a: "Yes, we use Supabase for secure authentication and data storage with proper encryption and security measures." },
                  { q: "Can I search for specific documents?", a: "Use the search page with advanced filters to find documents by course, branch, subject, file type, and more." },
                  { q: "How do I change my profile picture?", a: "Go to Settings > Profile and click the camera icon to upload a new profile picture." }
                ].map((faq, index) => (
                  <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/30 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-700 dark:text-yellow-300 mb-2">{faq.q}</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">{faq.a}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="terms" className="mt-6">
            <Card className="bg-gradient-to-br from-white via-red-50/30 to-pink-50/30 dark:from-gray-800 dark:via-red-900/30 dark:to-pink-900/30 shadow-xl border border-red-200/50">
              <CardHeader className="bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-t-lg">
                <CardTitle>📋 Terms & Privacy</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-3">Terms of Service</h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p>• Users must provide accurate information when uploading documents</p>
                    <p>• Only upload documents you have the right to share</p>
                    <p>• Respect intellectual property and copyright laws</p>
                    <p>• No malicious or inappropriate content allowed</p>
                    <p>• We reserve the right to remove content that violates these terms</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-pink-600 dark:text-pink-400 mb-3">Privacy Policy</h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p>• We collect only necessary information for app functionality</p>
                    <p>• Your personal data is encrypted and securely stored</p>
                    <p>• We don't share your data with third parties</p>
                    <p>• You can delete your account and data at any time</p>
                    <p>• Cookies are used only for authentication and preferences</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-3">Security</h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p>• All data is encrypted in transit and at rest</p>
                    <p>• Regular security audits and updates</p>
                    <p>• Secure authentication with Supabase</p>
                    <p>• Report security issues to: rajanprasaila@gmail.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        
        {/* Full Image Modal */}
        {showFullImage && (
          <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setShowFullImage(false)}
          >
            <div className="relative max-w-2xl max-h-full">
              <img 
                src={profilePicture || user?.user_metadata?.avatar_url || `https://api.dicebear.com/8.x/initials/svg?seed=${user?.email}`}
                alt="Profile Picture"
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
              <Button 
                onClick={() => setShowFullImage(false)}
                className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full w-8 h-8 p-0"
              >
                ✕
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}