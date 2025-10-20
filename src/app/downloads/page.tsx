'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuthContext } from '@/lib/auth-provider';
import { supabase } from '@/lib/supabase';
import { 
  Download, 
  Search, 
  Calendar, 
  FileText, 
  Trash2, 
  ExternalLink,
  Filter
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DownloadRecord {
  id: string;
  document_id: string;
  downloaded_at: string;
  documents: {
    title: string;
    file_type: string;
    course: string;
    subject: string;
    file_url: string;
  };
}

export default function DownloadsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [downloads, setDownloads] = useState<DownloadRecord[]>([]);
  const [filteredDownloads, setFilteredDownloads] = useState<DownloadRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  useEffect(() => {
    if (user) {
      loadDownloads();
    }
  }, [user]);

  useEffect(() => {
    const filtered = downloads.filter(download =>
      download.documents.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      download.documents.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      download.documents.file_type.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredDownloads(filtered);
  }, [searchQuery, downloads]);

  const loadDownloads = async () => {
    if (!user) return;
    // Downloads table doesn't exist yet, show empty state
    setDownloads([]);
    setLoading(false);
  };

  if (!user) {
    return (
      <AppLayout>
        <div className="max-w-6xl mx-auto p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-600">Please log in to view downloads</h1>
        </div>
      </AppLayout>
    );
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('PDF')) return '📄';
    if (fileType.includes('Word')) return '📝';
    if (fileType.includes('PowerPoint')) return '📊';
    if (fileType.includes('Excel')) return '📈';
    if (fileType.includes('Image')) return '🖼️';
    return '📄';
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
            📥 My Downloads
          </h1>
          <Button variant="outline" className="border-red-500 text-red-600 hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        </div>

        {/* Search Bar */}
        <Card className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 shadow-lg border border-purple-200/50">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-purple-500" />
              <Input
                placeholder="Search downloads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/80 border-purple-200 focus:border-purple-400 focus:ring-purple-400 shadow-md transition-all duration-300"
              />
            </div>
          </CardContent>
        </Card>

        {/* Downloads List */}
        <div className="space-y-4">
          {filteredDownloads.map((download) => (
            <Card key={download.id} className="bg-white dark:bg-gray-800 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 border border-purple-200/50 group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  {/* File Icon */}
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-400 via-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3">
                      <span className="text-2xl animate-bounce group-hover:animate-pulse">
                        {getFileIcon(download.documents.file_type)}
                      </span>
                    </div>
                  </div>

                  {/* File Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-all duration-300">
                      {download.documents.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge className="bg-gradient-to-r from-orange-400 to-red-500 text-white">
                        {download.documents.course}
                      </Badge>
                      <Badge variant="outline" className="border-purple-300 text-purple-600 bg-purple-50">
                        {download.documents.subject}
                      </Badge>
                      <Badge variant="outline" className="border-blue-300 text-blue-600 bg-blue-50">
                        {download.documents.file_type}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Downloaded {formatDistanceToNow(new Date(download.downloaded_at), { addSuffix: true })}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => window.open(download.documents.file_url, '_blank')}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:rotate-3"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Re-download
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => window.open(`/documents/${download.document_id}`, '_blank')}
                      className="border-green-500 text-green-600 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:-rotate-3"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDownloads.length === 0 && (
          <Card className="bg-gradient-to-br from-white via-gray-50 to-blue-50 shadow-xl border-2 border-dashed border-gray-300">
            <CardContent className="p-12 text-center">
              <Download className="h-16 w-16 mx-auto text-gray-400 mb-4 animate-bounce" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No downloads found</h3>
              <p className="text-gray-500">
                {searchQuery ? 'Try adjusting your search terms.' : 'Your downloaded documents will appear here.'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}