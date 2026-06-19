import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const dailySpecialSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  description: z.string().min(5, 'Description is required'),
  price: z.number().positive('Price must be positive'),
  image_url: z.string().url('Invalid image URL'),
  is_active: z.boolean().default(true),
});

export async function GET() {
  try {
    const items = db.prepare('SELECT * FROM daily_specials ORDER BY created_at DESC').all();
    return NextResponse.json(items);
  } catch (error) {
    console.error('Error in GET /api/specials:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = dailySpecialSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { name, description, price, image_url, is_active } = result.data;

    const stmt = db.prepare(`
      INSERT INTO daily_specials (name, description, price, image_url, is_active)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    const info = stmt.run(name, description, price, image_url, is_active ? 1 : 0);

    return NextResponse.json({
      success: true,
      specialId: info.lastInsertRowid,
      message: 'Daily special created successfully',
    });
  } catch (error) {
    console.error('Error in POST /api/specials:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, name, description, price, image_url, is_active } = z.object({
      id: z.number(),
      name: z.string().min(2),
      description: z.string().min(5),
      price: z.number().positive(),
      image_url: z.string().url(),
      is_active: z.boolean(),
    }).parse(body);

    const stmt = db.prepare(`
      UPDATE daily_specials 
      SET name = ?, description = ?, price = ?, image_url = ?, is_active = ?
      WHERE id = ?
    `);
    
    stmt.run(name, description, price, image_url, is_active ? 1 : 0, id);

    return NextResponse.json({ success: true, message: 'Daily special updated successfully' });
  } catch (error) {
    console.error('Error in PUT /api/specials:', error);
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
      return NextResponse.json({ error: 'Missing daily special ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM daily_specials WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Daily special deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /api/specials:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
