import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(8, 'Phone number is required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  guests: z.number().int().min(1, 'At least 1 guest required'),
  specialRequest: z.string().optional().nullable(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = bookingSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const { name, email, phone, date, time, guests, specialRequest } = result.data;

    const stmt = db.prepare(`
      INSERT INTO bookings (name, email, phone, date, time, guests, special_request, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `);
    
    const info = stmt.run(name, email, phone, date, time, guests, specialRequest || null);

    return NextResponse.json({
      success: true,
      bookingId: info.lastInsertRowid,
      message: 'Booking created successfully',
    });
  } catch (error: any) {
    console.error('Error in POST /api/bookings:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const bookings = db.prepare('SELECT * FROM bookings ORDER BY date DESC, time DESC').all();
    return NextResponse.json(bookings);
  } catch (error: any) {
    console.error('Error in GET /api/bookings:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Support updating status (PATCH) via Admin Panel
export async function PATCH(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, status } = z.object({
      id: z.number(),
      status: z.enum(['pending', 'confirmed', 'cancelled']),
    }).parse(body);

    const stmt = db.prepare('UPDATE bookings SET status = ? WHERE id = ?');
    stmt.run(status, id);

    return NextResponse.json({ success: true, message: 'Booking status updated successfully' });
  } catch (error: any) {
    console.error('Error in PATCH /api/bookings:', error);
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
      return NextResponse.json({ error: 'Missing booking ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM bookings WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error: any) {
    console.error('Error in DELETE /api/bookings:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
