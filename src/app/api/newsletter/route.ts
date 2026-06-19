import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = newsletterSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { email } = result.data;

    // Check if email already exists
    const existing = db.prepare('SELECT id FROM newsletter WHERE email = ?').get(email);
    if (existing) {
      return NextResponse.json({
        success: true,
        message: 'You are already subscribed to our newsletter.',
      });
    }

    const stmt = db.prepare('INSERT INTO newsletter (email) VALUES (?)');
    stmt.run(email);

    return NextResponse.json({
      success: true,
      message: 'Subscribed to newsletter successfully',
    });
  } catch (error: any) {
    console.error('Error in POST /api/newsletter:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const subscribers = db.prepare('SELECT * FROM newsletter ORDER BY created_at DESC').all();
    return NextResponse.json(subscribers);
  } catch (error: any) {
    console.error('Error in GET /api/newsletter:', error);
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
      return NextResponse.json({ error: 'Missing subscription ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM newsletter WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Subscriber removed successfully' });
  } catch (error: any) {
    console.error('Error in DELETE /api/newsletter:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
