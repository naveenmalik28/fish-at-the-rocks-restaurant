import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const offerSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  description: z.string().min(5, 'Description is required'),
  type: z.enum(['seasonal', 'lunch', 'event', 'giftcard']),
  image_url: z.string().url('Invalid image URL'),
  is_active: z.boolean().default(true),
});

export async function GET() {
  try {
    const items = db.prepare('SELECT * FROM special_offers ORDER BY created_at DESC').all();
    return NextResponse.json(items);
  } catch (error) {
    console.error('Error in GET /api/offers:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = offerSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { title, description, type, image_url, is_active } = result.data;

    const stmt = db.prepare(`
      INSERT INTO special_offers (title, description, type, image_url, is_active)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    const info = stmt.run(title, description, type, image_url, is_active ? 1 : 0);

    return NextResponse.json({
      success: true,
      offerId: info.lastInsertRowid,
      message: 'Special offer created successfully',
    });
  } catch (error) {
    console.error('Error in POST /api/offers:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, title, description, type, image_url, is_active } = z.object({
      id: z.number(),
      title: z.string().min(2),
      description: z.string().min(5),
      type: z.enum(['seasonal', 'lunch', 'event', 'giftcard']),
      image_url: z.string().url(),
      is_active: z.boolean(),
    }).parse(body);

    const stmt = db.prepare(`
      UPDATE special_offers 
      SET title = ?, description = ?, type = ?, image_url = ?, is_active = ?
      WHERE id = ?
    `);
    
    stmt.run(title, description, type, image_url, is_active ? 1 : 0, id);

    return NextResponse.json({ success: true, message: 'Special offer updated successfully' });
  } catch (error) {
    console.error('Error in PUT /api/offers:', error);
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
      return NextResponse.json({ error: 'Missing special offer ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM special_offers WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Special offer deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /api/offers:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
