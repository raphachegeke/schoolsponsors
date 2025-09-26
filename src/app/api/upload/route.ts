import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { mkdirSync, existsSync } from 'fs';
import { verifyToken, extractTokenFromHeader } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader);
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const data = await request.formData();
    const file: File | null = data.get('file') as unknown as File;
    const uploadType = data.get('type') as string; // 'profile' or 'document'

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = uploadType === 'profile' 
      ? ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      : ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: `Invalid file type. Allowed types: ${allowedTypes.join(', ')}` },
        { status: 400 }
      );
    }

    // Validate file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size exceeds 5MB limit' },
        { status: 400 }
      );
    }

    // Generate unique filename
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create unique filename
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 15);
    const fileExtension = file.name.split('.').pop();
    const fileName = `${timestamp}-${randomId}.${fileExtension}`;

    // Define upload directory
    const uploadDir = uploadType === 'profile' 
      ? join(process.cwd(), 'public', 'uploads', 'profiles')
      : join(process.cwd(), 'public', 'uploads', 'documents');

    // Create directory if it doesn't exist
    if (!existsSync(uploadDir)) {
      mkdirSync(uploadDir, { recursive: true });
    }

    // Save file
    const filePath = join(uploadDir, fileName);
    await writeFile(filePath, buffer);

    // Generate file URL
    const fileUrl = `/uploads/${uploadType}/${fileName}`;

    // Here you would typically:
    // 1. Update the user's profile in the database with the new file URL
    // 2. Create a document record if it's a document upload
    // 3. Log the upload activity

    if (uploadType === 'profile') {
      // Update user avatar in database
      // await db.user.update({
      //   where: { id: payload.userId },
      //   data: { avatar: fileUrl },
      // });
      console.log(`Profile picture updated for user ${payload.userId}: ${fileUrl}`);
    } else {
      // Create document record
      // await db.document.create({
      //   data: {
      //     userId: payload.userId,
      //     fileName: file.name,
      //     fileUrl,
      //     fileType: file.type,
      //     fileSize: file.size,
      //   },
      // });
      console.log(`Document uploaded by user ${payload.userId}: ${fileUrl}`);
    }

    return NextResponse.json({
      message: 'File uploaded successfully',
      fileUrl,
      fileName,
      fileType: file.type,
      fileSize: file.size,
    });
  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}