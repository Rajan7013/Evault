'use client';
import { useState }.from('react');
import { useAuth, useFirestore, useStorage, useUser } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User as UserIcon, Mail, Edit } from 'lucide-react';
import { Label } from './ui/label';

export function UserProfile() {
  const auth = useAuth();
  const user = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(user?.photoURL || null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async () => {
    if (!user || !auth?.currentUser || !firestore || !storage) return;

    setIsUpdating(true);
    let newAvatarUrl = user.photoURL;

    try {
      // 1. Upload new avatar if selected
      if (avatarFile) {
        setIsUploading(true);
        const storageRef = ref(storage, `avatars/${user.uid}/${avatarFile.name}`);
        const snapshot = await uploadBytes(storageRef, avatarFile);
        newAvatarUrl = await getDownloadURL(snapshot.ref);
        setIsUploading(false);
      }

      // 2. Update Firebase Auth profile
      await updateProfile(auth.currentUser, {
        displayName: displayName,
        photoURL: newAvatarUrl,
      });

      // 3. Update Firestore user document
      const userDocRef = doc(firestore, 'users', user.uid);
      await updateDoc(userDocRef, {
        displayName: displayName,
        photoURL: newAvatarUrl,
      });

      toast({
        title: 'Profile Updated',
        description: 'Your profile information has been successfully updated.',
      });
    } catch (error: any) {
      console.error('Profile update error:', error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: error.message || 'An error occurred while updating your profile.',
      });
    } finally {
      setIsUpdating(false);
      setAvatarFile(null);
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  const userInitial = displayName?.charAt(0).toUpperCase() || '?';
  const loading = isUpdating || isUploading;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
       <div className="flex items-center gap-4">
        <UserIcon className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
            My Profile
          </h1>
          <p className="text-muted-foreground mt-1">
            View and edit your personal information.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="w-32 h-32 text-4xl border-4 border-primary">
                <AvatarImage src={previewUrl || user.photoURL || ''} alt={displayName} />
                <AvatarFallback>{userInitial}</AvatarFallback>
              </Avatar>
              <Label htmlFor='avatar-upload' className="absolute bottom-0 right-0 bg-secondary text-secondary-foreground rounded-full p-2 cursor-pointer hover:bg-secondary/80 transition-colors">
                  <Edit className="w-4 h-4" />
                  <Input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={loading} />
              </Label>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your display name"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </div>

          <Button onClick={handleUpdateProfile} className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isUploading ? 'Uploading Image...' : isUpdating ? 'Updating...' : 'Update Profile'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
