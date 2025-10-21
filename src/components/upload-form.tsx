'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthContext } from '@/lib/auth-provider';
import { createDocument, uploadFile } from '@/lib/documents';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { sanitizeInput, validateFileType, checkClientRateLimit } from '@/lib/client-security';
import { Loader2, Upload, FileText } from 'lucide-react';

const formSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().min(1, 'Description is required').max(1000, 'Description too long'),
  course: z.string().min(1, 'Course is required'),
  branch: z.string().min(1, 'Branch is required'),
  subject: z.string().min(1, 'Subject is required').max(100, 'Subject name too long'),
  subjectCode: z.string().min(1, 'Subject code is required').max(20, 'Subject code too long'),
  documentType: z.string().min(1, 'Document type is required'),
  regulation: z.string().min(1, 'Regulation is required'),
  year: z.string().min(1, 'Year is required'),
  semester: z.string().min(1, 'Semester is required'),
  tags: z.string().max(200, 'Tags too long').optional(),
  file: z.any().refine((file) => file && file.length > 0, 'File is required'),
});

const courses = ['B.Tech', 'M.Tech', 'MBA', 'MCA', 'B.Sc', 'M.Sc', 'BCA', 'BBA'];
const branches = [
  'Computer Science and Engineering (CSE)',
  'Electronics and Communication Engineering (ECE)',
  'Electrical and Electronics Engineering (EEE)',
  'Mechanical Engineering (MECH)',
  'Civil Engineering (CIVIL)',
  'Information Technology (IT)',
  'Chemical Engineering (CHEM)',
  'Aeronautical Engineering (AERO)',
  'Automobile Engineering (AUTO)',
  'Biotechnology (BIOTECH)',
  'Electronics and Instrumentation Engineering (EIE)',
  'Metallurgical Engineering (METAL)',
  'Mining Engineering (MINING)',
  'Petroleum Engineering (PETRO)',
  'Production Engineering (PROD)',
  'Textile Technology (TEXTILE)',
  'Food Technology (FOOD)',
  'Agricultural Engineering (AGRI)',
  'Marine Engineering (MARINE)',
  'Artificial Intelligence and Machine Learning (AIML)',
  'Data Science (DS)',
  'Cyber Security (CYBER)',
  'Robotics and Automation (ROBOTICS)'
];
const regulations = ['R20', 'R21', 'R22', 'R23', 'R24', 'R25', 'R26', 'R27', 'Other'];
const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
const semesters = ['1st Semester', '2nd Semester'];
const documentTypes = [
  'PDF Document',
  'Word Document',
  'PowerPoint Presentation',
  'Excel Spreadsheet',
  'Image File',
  'Exam Paper',
  'Lab Material',
  'Assignment',
  'Project Report',
  'Certificate',
  'Notes',
  'Syllabus',
  'Question Bank',
  'Reference Material',
  'CSV File',
  'JSON File',
  'ZIP Archive',
  'Text File',
  'Other'
];

export function UploadForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { user } = useAuthContext();
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      course: '',
      branch: '',
      subject: '',
      subjectCode: '',
      documentType: '',
      regulation: '',
      year: '',
      semester: '',
      tags: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Required',
        description: 'Please log in to upload documents.',
      });
      return;
    }
    
    // Rate limiting check
    if (!checkClientRateLimit('upload', 3, 300000)) { // 3 uploads per 5 minutes
      toast({
        variant: 'destructive',
        title: 'Rate Limit Exceeded',
        description: 'Please wait before uploading another document.',
      });
      return;
    }

    setIsLoading(true);
    setUploadProgress(0);

    try {
      const file = values.file[0];
      if (!file) throw new Error('No file selected');
      
      // Validate file type and size
      if (!validateFileType(file)) {
        throw new Error('Invalid file type or file too large (max 10MB)');
      }

      // Upload file to Supabase Storage
      setUploadProgress(25);
      const fileName = `${Date.now()}-${file.name}`;
      const filePath = `documents/${user.id}/${fileName}`;
      
      const fileUrl = await uploadFile(file, filePath);
      setUploadProgress(75);

      // Create document record with sanitized inputs
      const documentData = {
        title: sanitizeInput(values.title, 200),
        description: sanitizeInput(values.description, 1000),
        file_url: fileUrl,
        file_type: values.documentType,
        course: values.course,
        branch: values.branch,
        subject: sanitizeInput(values.subject, 100),
        subject_code: sanitizeInput(values.subjectCode, 20),
        regulation: values.regulation,
        year: values.year,
        semester: values.semester,
        tags: values.tags ? values.tags.split(',').map(tag => sanitizeInput(tag, 50)).slice(0, 10) : [],
        uploader_id: user.id,
        uploader_name: sanitizeInput(user.user_metadata?.display_name || user.email || 'Anonymous', 50),
        uploader_avatar: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(user.user_metadata?.display_name || user.email || '')}`,
        likes: 0,
        loves: 0,
        happy: 0,
        shared: 0,
        views: 0,
        downloads: 0,
      };

      const document = await createDocument(documentData);
      setUploadProgress(100);

      toast({
        title: 'Upload Successful',
        description: 'Your document has been uploaded successfully.',
      });

      router.push(`/documents/${document.id}`);
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: error.message || 'Failed to upload document. Please try again.',
      });
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 dark:from-gray-800 dark:via-purple-900/30 dark:to-blue-900/30 shadow-2xl shadow-purple-500/20 border border-purple-200/50 dark:border-purple-700/50">
      <CardHeader className="bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5 animate-bounce" />
          Upload Document
        </CardTitle>
        <CardDescription className="text-purple-100">
          Share your academic documents with the community
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="file"
              render={({ field: { onChange, value, ...field } }) => (
                <FormItem>
                  <FormLabel>Document File</FormLabel>
                  <FormControl>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-muted-foreground/50 transition-colors">
                      <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.bmp,.webp,.svg,.txt,.md,.rtf,.csv,.json,.zip,.rar,.7z"
                        onChange={(e) => onChange(e.target.files)}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        {value && value.length > 0 ? (
                          <div className="text-sm text-green-600 font-medium">
                            ✓ Selected: {value[0].name}
                          </div>
                        ) : (
                          <>
                            <div className="text-sm text-muted-foreground">
                              Click to upload or drag and drop
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              PDF, DOC, PPT, XLS, Images, Text, CSV, JSON, ZIP files
                            </div>
                          </>
                        )}
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Document title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="documentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Document Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10">
                          <SelectValue placeholder="Select document type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {documentTypes.map((type) => (
                          <SelectItem key={type} value={type} className="py-2">
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="Subject name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="subjectCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject Code</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. CS101, EE201" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe your document..."
                      className="min-h-20"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <FormField
                control={form.control}
                name="course"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Course</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10">
                          <SelectValue placeholder="Course" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {courses.map((course) => (
                          <SelectItem key={course} value={course} className="py-2">
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="branch"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Branch</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10">
                          <SelectValue placeholder="Branch" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {branches.map((branch) => (
                          <SelectItem key={branch} value={branch} className="py-2">
                            {branch}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="regulation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Regulation</FormLabel>
                    <FormControl>
                      {field.value === 'Other' ? (
                        <Input 
                          placeholder="Enter regulation (e.g. R28, R29)" 
                          {...field}
                        />
                      ) : (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Regulation" />
                          </SelectTrigger>
                          <SelectContent className="max-h-60 overflow-y-auto">
                            {regulations.map((regulation) => (
                              <SelectItem key={regulation} value={regulation} className="py-2">
                                {regulation}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Year</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10">
                          <SelectValue placeholder="Year" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {years.map((year) => (
                          <SelectItem key={year} value={year} className="py-2">
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="semester"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Semester</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10">
                          <SelectValue placeholder="Semester" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {semesters.map((semester) => (
                          <SelectItem key={semester} value={semester} className="py-2">
                            {semester}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags (Optional)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter tags separated by commas"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {uploadProgress > 0 && (
              <div className="w-full bg-secondary rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            )}

            <Button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Uploading...' : 'Upload Document'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}