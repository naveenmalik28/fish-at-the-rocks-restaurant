import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const functionInquirySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(8, 'Phone number is required'),
  eventType: z.string().min(2, 'Event type is required'),
  guestCount: z.number().int().min(1, 'At least 1 guest required'),
  eventDate: z.string().min(1, 'Event date is required'),
  message: z.string().optional().nullable(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = functionInquirySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { name, email, phone, eventType, guestCount, eventDate, message } = result.data;

    const stmt = db.prepare(`
      INSERT INTO functions (name, email, phone, event_type, guest_count, event_date, message)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    const info = stmt.run(name, email, phone, eventType, guestCount, eventDate, message || null);

    return NextResponse.json({
      success: true,
      inquiryId: info.lastInsertRowid,
      message: 'Event inquiry submitted successfully',
    });
  } catch (error: any) {
    console.error('Error in POST /api/functions:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const inquiries = db.prepare('SELECT * FROM functions ORDER BY event_date DESC').all();
    return NextResponse.json(inquiries);
  } catch (error: any) {
    console.error('Error in GET /api/functions:', error);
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
      return NextResponse.json({ error: 'Missing inquiry ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM functions WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Inquiry deleted successfully' });
  } catch (error: any) {
    console.error('Error in DELETE /api/functions:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
