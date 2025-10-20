
'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      console.error("Firestore Permission Error Caught:", error.public);
      
      let description = `Your request to ${error.public.operation} '${error.public.path}' was denied.`;
      
      if (error.public.operation === 'create' || error.public.operation === 'update') {
          description += ' Check your security rules to ensure you have write permissions.';
      } else {
          description += ' Check your security rules to ensure you have read permissions.';
      }

      toast({
        variant: 'destructive',
        title: 'Permission Denied',
        description: description,
        duration: 9000,
      });
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, [toast]);

  return null;
}

    