'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DocumentCard } from '@/components/document-card';
import { useAuthContext } from '@/lib/auth-provider';
import { getDocument } from '@/lib/documents';
import { useFavorites } from '@/hooks/useFavorites';
import type { Document } from '@/lib/types';
import { Heart, Trash2 } from 'lucide-react';

export default function FavoritesPage() {
  const [favoriteDocuments, setFavoriteDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();
  const { favorites, clearFavorites } = useFavorites();

  useEffect(() => {
    if (user && favorites.length > 0) {
      loadFavoriteDocuments();
    } else {
      setFavoriteDocuments([]);
      setLoading(false);
    }
  }, [user, favorites]);

  const loadFavoriteDocuments = async () => {
    try {
      const documents = await Promise.all(
        favorites.map(async (id: string) => {
          try {
            return await getDocument(id);
          } catch {
            return null;
          }
        })
      );
      setFavoriteDocuments(documents.filter((doc): doc is Document => doc !== null));
    } catch (error) {
      setFavoriteDocuments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFavorites = () => {
    clearFavorites();
    setFavoriteDocuments([]);
  };

  if (!user) {
    return (
      <AppLayout>
        <div className="max-w-6xl mx-auto p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-600">Please log in to view favorites</h1>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
            ❤️ My Favorites
          </h1>
          {favoriteDocuments.length > 0 && (
            <Button 
              onClick={handleClearFavorites}
              variant="outline" 
              className="border-red-500 text-red-600 hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {favoriteDocuments.length === 0 ? (
          <Card className="bg-white dark:bg-gray-800 shadow-xl border-2 border-dashed border-gray-300">
            <CardContent className="p-12 text-center">
              <Heart className="h-16 w-16 mx-auto text-gray-400 mb-4 animate-pulse" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No favorites yet</h3>
              <p className="text-gray-500">
                {user ? 'Click the star icon on documents to add them to favorites.' : 'Please log in to save favorites.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2">
            {favoriteDocuments.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}