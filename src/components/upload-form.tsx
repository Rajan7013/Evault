
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, WandSparkles, Loader2, UploadCloud } from 'lucide-react';
import { suggestDocumentTags } from '@/ai/flows/suggest-document-tags';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useStorage } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { useRouter } from 'next/navigation';
import { Progress } from './ui/progress';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters long.'),
  description: z.string().min(10, 'Description must be at least 10 characters long.'),
  regulation: z.string().nonempty('Regulation is required.'),
  course: z.string().nonempty('Course is required.'),
  branch: z.string().nonempty('Branch is required.'),
  year: z.string().nonempty("Year is required."),
  semester: z.string().nonempty("Semester is required."),
  subject: z.string().nonempty('Subject Name is required.'),
  subjectCode: z.string().nonempty('Subject Code is required.'),
  documentType: z.string().nonempty('Document type is required.'),
  file: z.any().refine(files => files?.length === 1, 'A single file is required.'),
});

export function UploadForm() {
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'processing' | 'success' | 'error'>('idle');
  const { toast } = useToast();
  const {data: user} = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const router = useRouter();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      regulation: '',
      course: '',
      branch: '',
      year: '',
      semester: '',
      subject: '',
      subjectCode: '',
      documentType: '',
    },
  });

  const handleSuggestTags = async () => {
    const documentContent = form.getValues('description');
    if (!documentContent) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a description to suggest tags.',
      });
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await suggestDocumentTags({ documentContent });
      setTags(prev => [...new Set([...prev, ...result.tags.map(t => t.toLowerCase())])]);
    } catch (error) {
      console.error('AI tag suggestion error:', error);
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Failed to suggest tags. Please try again.',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() !== '' && !tags.includes(newTag.trim().toLowerCase())) {
      setTags([...tags, newTag.trim().toLowerCase()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };
  
  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user || !firestore || !storage) {
      toast({ variant: 'destructive', title: 'Authentication Error', description: 'You must be logged in to upload a document.' });
      return;
    }

    setUploadStatus('uploading');
    setUploadProgress(0);

    const file = values.file[0] as File;
    const storagePath = `documents/${user.uid}/${Date.now()}-${file.name}`;
    const storageRef = ref(storage, storagePath);

    try {
        const uploadTask = uploadBytesResumable(storageRef, file);

        await new Promise<void>((resolve, reject) => {
            uploadTask.on('state_changed',
                (snapshot) => {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    setUploadProgress(progress);
                },
                (error) => {
                    console.error('Upload failed:', error);
                    errorEmitter.emit('permission-error', new FirestorePermissionError({
                        path: storagePath,
                        operation: 'create',
                    }));
                    reject(new Error(`Storage error: ${error.message}`));
                },
                async () => {
                    setUploadStatus('processing');
                    try {
                        const fileUrl = await getDownloadURL(uploadTask.snapshot.ref);
                        const thumbnailUrl = file.type.startsWith('image/') ? fileUrl : `https://placehold.co/400x300/1A1A2E/EAEAEA/png?text=${values.documentType}`;

                        const generatedTags = [
                            ...tags,
                            ...values.title.toLowerCase().split(' ').filter(Boolean),
                            values.subject.toLowerCase(),
                            values.subjectCode.toLowerCase(),
                            values.course.toLowerCase(),
                            values.branch.toLowerCase(),
                            values.documentType.toLowerCase(),
                            values.regulation.toLowerCase(),
                        ];

                        const docData = {
                            ...values,
                            year: Number(values.year),
                            semester: Number(values.semester),
                            tags: [...new Set(generatedTags)],
                            fileUrl,
                            thumbnailUrl,
                            thumbnailHint: "document placeholder",
                            uploadDate: serverTimestamp(),
                            uploaderId: user.uid,
                            uploader: {
                                name: user.displayName,
                                avatarUrl: user.photoURL,
                            },
                            views: 0,
                            downloads: 0,
                            likes: 0,
                        };
                        
                        // @ts-ignore
                        delete docData.file;

                        const docCollection = collection(firestore, 'documents');
                        const docRef = await addDoc(docCollection, docData)
                          .catch((dbError) => {
                            console.error('Database write failed:', dbError);
                             errorEmitter.emit('permission-error', new FirestorePermissionError({
                                path: 'documents',
                                operation: 'create',
                                requestResourceData: docData,
                            }));
                            throw new Error(`Database error: ${dbError.message}`);
                          });
                        
                        setUploadStatus('success');
                        toast({
                            title: 'Success!',
                            description: 'Your document has been uploaded.',
                        });
                        router.push(`/documents/${docRef.id}`);
                        resolve();

                    } catch (innerError) {
                        reject(innerError);
                    }
                }
            );
        });
    } catch (error: any) {
        setUploadStatus('error');
        if (!(error instanceof FirestorePermissionError)) {
          toast({
              variant: 'destructive',
              title: 'Upload Failed',
              description: error.message || 'An unknown error occurred during upload.',
          });
        }
    }
  }

  const isUploading = uploadStatus === 'uploading' || uploadStatus === 'processing';

  return (
    <Card className="shadow-2xl shadow-primary/10 bg-card/50 border-border/20">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Document Details</CardTitle>
        <CardDescription>Fill out the form below to upload your document.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-8">
                    <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Document Title</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Advanced Algorithms Lecture Notes" {...field} disabled={isUploading} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    
                    <FormField control={form.control} name="documentType" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Document Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isUploading}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select the type of document" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="Notes">Notes</SelectItem>
                                    <SelectItem value="Exam Paper">Exam Paper</SelectItem>
                                    <SelectItem value="Assignment">Assignment</SelectItem>
                                    <SelectItem value="Image">Image</SelectItem>
                                    <SelectItem value="PPT">PPT</SelectItem>
                                    <SelectItem value="PDF">PDF</SelectItem>
                                    <SelectItem value="Word">Word Document</SelectItem>
                                    <SelectItem value="Lab Manual">Lab Manual</SelectItem>
                                    <SelectItem value="ZIP">ZIP</SelectItem>
                                    <SelectItem value="JSON">JSON</SelectItem>
                                    <SelectItem value="CSV">CSV</SelectItem>
                                    <SelectItem value="Certificate">Certificate</SelectItem>
                                    <SelectItem value="Resume">Resume</SelectItem>
                                </SelectContent>
                            </Select><FormMessage />
                        </FormItem>
                    )} />

                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="course" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Course</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isUploading}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                                    <SelectContent><SelectItem value="B-Tech">B-Tech</SelectItem><SelectItem value="M-Tech">M-Tech</SelectItem><SelectItem value="MBA">MBA</SelectItem></SelectContent>
                                </Select><FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="branch" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Branch</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isUploading}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Computer Science and Engineering">Computer Science and Engineering (CSE)</SelectItem>
                                        <SelectItem value="CSE (Artificial Intelligence and Machine Learning)">CSE (Artificial Intelligence and Machine Learning)</SelectItem>
                                        <SelectItem value="CSE (Data Science)">CSE (Data Science)</SelectItem>
                                        <SelectItem value="CSE (Cyber Security)">CSE (Cyber Security)</SelectItem>
                                        <SelectItem value="Information Technology">Information Technology (IT)</SelectItem>
                                        <SelectItem value="Electronics and Communication Engineering">Electronics and Communication Engineering (ECE)</SelectItem>
                                        <SelectItem value="Electrical and Electronics Engineering">Electrical and Electronics Engineering (EEE)</SelectItem>
                                        <SelectItem value="Mechanical Engineering">Mechanical Engineering (ME)</SelectItem>
                                        <SelectItem value="Civil Engineering">Civil Engineering (CE)</SelectItem>
                                        <SelectItem value="Aeronautical Engineering">Aeronautical Engineering</SelectItem>
                                        <SelectItem value="Chemical Engineering">Chemical Engineering</SelectItem>
                                    </SelectContent>
                                </Select><FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="year" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Year</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isUploading}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                                    <SelectContent><SelectItem value="1">1</SelectItem><SelectItem value="2">2</SelectItem><SelectItem value="3">3</SelectItem><SelectItem value="4">4</SelectItem></SelectContent>
                                </Select><FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="regulation" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Regulation</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isUploading}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                                    <SelectContent><SelectItem value="R23">R23</SelectItem><SelectItem value="R25">R25</SelectItem></SelectContent>
                                </Select><FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="semester" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Semester</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isUploading}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                                    <SelectContent><SelectItem value="1">1</SelectItem><SelectItem value="2">2</SelectItem></SelectContent>
                                </Select><FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="subjectCode" render={({ field }) => (
                            <FormItem><FormLabel>Subject Code</FormLabel><FormControl><Input placeholder="e.g., CS201" {...field} disabled={isUploading} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                     <FormField control={form.control} name="subject" render={({ field }) => (
                        <FormItem><FormLabel>Subject Name</FormLabel><FormControl><Input placeholder="e.g., Data Structures" {...field} disabled={isUploading} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>

                <div className="space-y-8">
                     <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="A brief description of the document's content." className="min-h-[200px]" {...field} disabled={isUploading} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div>
                        <FormLabel>Tags</FormLabel>
                        <div className="flex items-center gap-2 mt-2">
                            <Input
                            placeholder="Add a tag"
                            value={newTag}
                            onChange={(e) => setNewTag(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                            disabled={isUploading}
                            />
                            <Button type="button" variant="outline" onClick={handleAddTag} disabled={isUploading}>Add</Button>
                            <Button type="button" variant="secondary" onClick={handleSuggestTags} disabled={isSuggesting || isUploading}>
                            {isSuggesting ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <WandSparkles className="mr-2 h-4 w-4" />
                            )}
                            Suggest
                            </Button>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-sm">
                            {tag}
                            <button type="button" className="ml-2 rounded-full text-secondary-foreground/50 hover:text-secondary-foreground transition-colors" onClick={() => handleRemoveTag(tag)} disabled={isUploading}>
                                <X className="h-3 w-3" />
                            </button>
                            </Badge>
                        ))}
                        </div>
                    </div>

                    <FormField
                        control={form.control}
                        name="file"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Document File</FormLabel>
                            <FormControl>
                                <Input type="file" onChange={(e) => field.onChange(e.target.files)} 
                                className="file:bg-primary file:text-primary-foreground hover:file:bg-primary/80 file:font-semibold file:py-2 file:px-4 file:border-0 file:mr-4"
                                disabled={isUploading}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </div>
            
            {(uploadStatus === 'uploading' || uploadStatus === 'processing') && (
              <div className="space-y-2">
                <p className="text-sm text-center text-muted-foreground">
                  {uploadStatus === 'uploading' ? `Uploading... ${uploadProgress.toFixed(0)}%` : 'Processing document...'}
                </p>
                <Progress value={uploadProgress} className="w-full" />
              </div>
            )}

            <Button type="submit" size="lg" className="w-full text-lg font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40" disabled={isUploading}>
              {isUploading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <UploadCloud className="mr-2 h-5 w-5" />
              )}
              {isUploading ? (uploadStatus === 'processing' ? 'Processing...' : 'Uploading...') : 'Upload Document'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

    