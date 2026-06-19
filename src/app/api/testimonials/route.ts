import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const testimonialSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(5, 'Comment must be at least 5 characters'),
  source: z.string().min(2, 'Source is required (e.g. Google, Guest)'),
});

export async function GET() {
  try {
    const testimonials = db.prepare('SELECT * FROM testimonials ORDER BY created_at DESC').all();
    return NextResponse.json(testimonials);
  } catch (error) {
    console.error('Error in GET /api/testimonials:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = testimonialSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { name, rating, comment, source } = result.data;

    const stmt = db.prepare(`
      INSERT INTO testimonials (name, rating, comment, source)
      VALUES (?, ?, ?, ?)
    `);
    
    const info = stmt.run(name, rating, comment, source);

    return NextResponse.json({
      success: true,
      testimonialId: info.lastInsertRowid,
      message: 'Testimonial added successfully',
    });
  } catch (error) {
    console.error('Error in POST /api/testimonials:', error);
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
      return NextResponse.json({ error: 'Missing testimonial ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM testimonials WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /api/testimonials:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
