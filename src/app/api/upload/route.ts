import { NextRequest, NextResponse } from 'next/server';
import { uploadImage, uploadMultipleImages, ImageFolder } from '../../../lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll('files') as File[];
    const folder = (formData.get('folder') as ImageFolder) || 'general';

    if (!files || files.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Aucun fichier fourni' },
        { status: 400 }
      );
    }

    const validFolders: ImageFolder[] = ['quads', 'users', 'entreprises', 'general'];
    if (!validFolders.includes(folder)) {
      return NextResponse.json(
        { success: false, error: 'Dossier invalide' },
        { status: 400 }
      );
    }

    const uploadPromises = files.map(async (file) => {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64 = `data:${file.type};base64,${buffer.toString('base64')}`;
      return uploadImage(base64, folder);
    });

    const results = await Promise.all(uploadPromises);

    return NextResponse.json({
      success: true,
      data: results,
      message: `${results.length} image(s) uploadée(s) avec succès`,
    });
  } catch (error: any) {
    console.error('Erreur upload Cloudinary:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Erreur lors de l\'upload' },
      { status: 500 }
    );
  }
}