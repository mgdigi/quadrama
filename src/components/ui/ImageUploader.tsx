'use client';

import React, { useState, useCallback, useRef } from 'react';
import { useUpload } from '@/hooks';
import Image from 'next/image';

type ImageFolder = 'quads' | 'users' | 'entreprises' | 'general';

interface ImageUploaderProps {
  folder: ImageFolder;
  onUploadComplete: (urls: string[]) => void;
  maxFiles?: number;
  existingImages?: string[];
  className?: string;
}

export function ImageUploader({
  folder,
  onUploadComplete,
  maxFiles = 5,
  existingImages = [],
  className = '',
}: ImageUploaderProps) {
  const { upload, isUploading, error } = useUpload();
  const [previews, setPreviews] = useState<string[]>(existingImages);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = maxFiles - previews.length;
    const filesToAdd = files.slice(0, remainingSlots);

    // Créer les previews
    filesToAdd.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviews((prev) => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });

    setSelectedFiles((prev) => [...prev, ...filesToAdd]);
  }, [maxFiles, previews.length]);

  const handleUpload = useCallback(async () => {
    if (selectedFiles.length === 0) return;

    try {
      const results = await upload(selectedFiles, folder);
      const urls = results.map((r) => r.url);
      onUploadComplete([...existingImages, ...urls]);
      setSelectedFiles([]);
    } catch (err) {
      console.error('Erreur upload:', err);
    }
  }, [selectedFiles, folder, upload, onUploadComplete, existingImages]);

  const removeImage = useCallback((index: number) => {
    setPreviews((prev) => prev.filter((_, i) => i !== index));
    if (index >= existingImages.length) {
      setSelectedFiles((prev) => prev.filter((_, i) => i !== index - existingImages.length));
    }
  }, [existingImages.length]);

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {previews.map((preview, index) => (
          <div key={index} className="relative aspect-square rounded-lg overflow-hidden border">
            <Image
              src={preview}
              alt={`Image ${index + 1}`}
              fill
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
            >
              ×
            </button>
          </div>
        ))}

        {previews.length < maxFiles && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <span className="text-3xl text-gray-400">+</span>
            <span className="text-sm text-gray-500">Ajouter</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />

      {selectedFiles.length > 0 && (
        <button
          type="button"
          onClick={handleUpload}
          disabled={isUploading}
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? 'Upload en cours...' : `Uploader ${selectedFiles.length} image(s)`}
        </button>
      )}

      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}
    </div>
  );
}