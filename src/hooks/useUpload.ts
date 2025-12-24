'use client';

import { useState, useCallback } from 'react';

type ImageFolder = 'quads' | 'users' | 'entreprises' | 'general';

interface UploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

interface UseUploadReturn {
  upload: (files: File[], folder: ImageFolder) => Promise<UploadResult[]>;
  isUploading: boolean;
  progress: number;
  error: string | null;
  reset: () => void;
}

export function useUpload(): UseUploadReturn {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(async (files: File[], folder: ImageFolder): Promise<UploadResult[]> => {
    setIsUploading(true);
    setError(null);
    setProgress(0);

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));
      formData.append('folder', folder);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Erreur lors de l\'upload');
      }

      setProgress(100);
      return data.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setIsUploading(false);
    setProgress(0);
    setError(null);
  }, []);

  return { upload, isUploading, progress, error, reset };
}