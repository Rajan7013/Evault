import { mockDocuments } from '@/lib/mock-data';
import { DocumentCard } from './document-card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export function DocumentList() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center">
            <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">Browse Documents</h1>
        </div>
        <Tabs defaultValue="all">
            <div className="flex items-center">
                <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="all">
                <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
                {mockDocuments.map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                ))}
                </div>
            </TabsContent>
            <TabsContent value="recent">
                <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
                {[...mockDocuments].sort((a,b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()).map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                ))}
                </div>
            </TabsContent>
            <TabsContent value="popular">
                <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
                {[...mockDocuments].sort((a,b) => b.downloads - a.downloads).map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                ))}
                </div>
            </TabsContent>
        </Tabs>
    </div>
  );
}
