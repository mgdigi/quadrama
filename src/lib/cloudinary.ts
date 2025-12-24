import { v2 as cloudinary } from 'cloudinary';

// Configuration Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export type ImageFolder = 'quads' | 'users' | 'entreprises' | 'general';

interface UploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

/**
 * Upload une image vers Cloudinary dans un dossier dédié
 */
export async function uploadImage(
  file: string | Buffer,
  folder: ImageFolder,
  options?: { publicId?: string }
): Promise<UploadResult> {
  const uploadOptions = {
    folder: `quadrama/${folder}`,
    resource_type: 'image' as const,
    ...(options?.publicId && { public_id: options.publicId }),
  };

  const result = await cloudinary.uploader.upload(
    typeof file === 'string' ? file : `data:image/png;base64,${file.toString('base64')}`,
    uploadOptions
  );

  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  };
}

/**
 * Upload plusieurs images vers Cloudinary
 */
export async function uploadMultipleImages(
  files: (string | Buffer)[],
  folder: ImageFolder
): Promise<UploadResult[]> {
  return Promise.all(files.map((file) => uploadImage(file, folder)));
}

/**
 * Supprime une image de Cloudinary
 */
export async function deleteImage(publicId: string): Promise<boolean> {
  const result = await cloudinary.uploader.destroy(publicId);
  return result.result === 'ok';
}

/**
 * Supprime plusieurs images de Cloudinary
 */
export async function deleteMultipleImages(publicIds: string[]): Promise<void> {
  await cloudinary.api.delete_resources(publicIds);
}

export default cloudinary;