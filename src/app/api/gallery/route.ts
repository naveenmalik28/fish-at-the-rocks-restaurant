import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const gallerySchema = z.object({
  title: z.string().min(2, 'Title is required'),
  category: z.enum(['seafood', 'interior', 'functions', 'dining']),
  image_url: z.string().url('Invalid image URL'),
});

export async function GET() {
  try {
    const items = db.prepare('SELECT * FROM gallery ORDER BY created_at DESC').all();
    return NextResponse.json(items);
  } catch (error) {
    console.error('Error in GET /api/gallery:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = gallerySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { title, category, image_url } = result.data;

    const stmt = db.prepare(`
      INSERT INTO gallery (title, category, image_url)
      VALUES (?, ?, ?)
    `);
    
    const info = stmt.run(title, category, image_url);

    return NextResponse.json({
      success: true,
      galleryId: info.lastInsertRowid,
      message: 'Gallery item added successfully',
    });
  } catch (error) {
    console.error('Error in POST /api/gallery:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing gallery item ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM gallery WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Gallery item deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /api/gallery:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
