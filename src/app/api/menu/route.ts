import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const menuItemSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  description: z.string().min(5, 'Description is required'),
  price: z.number().positive('Price must be positive'),
  category: z.enum(['starters', 'seafood', 'mains', 'desserts', 'beverages']),
  is_special: z.boolean().default(false),
  image_url: z.string().url('Invalid image URL'),
});

export async function GET() {
  try {
    const items = db.prepare('SELECT * FROM menu_items ORDER BY category, name ASC').all();
    return NextResponse.json(items);
  } catch (error) {
    console.error('Error in GET /api/menu:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = menuItemSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { name, description, price, category, is_special, image_url } = result.data;

    const stmt = db.prepare(`
      INSERT INTO menu_items (name, description, price, category, is_special, image_url)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    const info = stmt.run(name, description, price, category, is_special ? 1 : 0, image_url);

    return NextResponse.json({
      success: true,
      itemId: info.lastInsertRowid,
      message: 'Menu item created successfully',
    });
  } catch (error) {
    console.error('Error in POST /api/menu:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, name, description, price, category, is_special, image_url } = z.object({
      id: z.number(),
      name: z.string().min(2),
      description: z.string().min(5),
      price: z.number().positive(),
      category: z.enum(['starters', 'seafood', 'mains', 'desserts', 'beverages']),
      is_special: z.boolean(),
      image_url: z.string().url(),
    }).parse(body);

    const stmt = db.prepare(`
      UPDATE menu_items 
      SET name = ?, description = ?, price = ?, category = ?, is_special = ?, image_url = ?
      WHERE id = ?
    `);
    
    stmt.run(name, description, price, category, is_special ? 1 : 0, image_url, id);

    return NextResponse.json({ success: true, message: 'Menu item updated successfully' });
  } catch (error) {
    console.error('Error in PUT /api/menu:', error);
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
      return NextResponse.json({ error: 'Missing menu item ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM menu_items WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /api/menu:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
