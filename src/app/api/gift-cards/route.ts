import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { z } from 'zod';

const giftCardSchema = z.object({
  senderName: z.string().min(2, 'Sender name is required'),
  senderEmail: z.string().email('Invalid sender email address'),
  senderPhone: z.string().optional().nullable(),
  recipientName: z.string().min(2, 'Recipient name is required'),
  recipientEmail: z.string().email('Invalid recipient email address'),
  message: z.string().max(500, 'Message cannot exceed 500 characters').optional().nullable(),
  amount: z.number().positive('Amount must be positive').min(10, 'Minimum value is $10'),
  quantity: z.number().int().min(1, 'Minimum quantity is 1'),
  occasion: z.string().min(2, 'Occasion is required'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = giftCardSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.issues },
        { status: 400 }
      );
    }

    const {
      senderName,
      senderEmail,
      senderPhone,
      recipientName,
      recipientEmail,
      message,
      amount,
      quantity,
      occasion,
    } = result.data;

    // Generate unique code: GC-[YEAR]-[4 CHARS]-[4 DIGITS]
    const year = new Date().getFullYear();
    const randomChars = Math.random().toString(36).substring(2, 6).toUpperCase();
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const giftCardCode = `GC-${year}-${randomChars}-${randomDigits}`;

    const processing_fee = 19.95;
    const total_amount = (amount * quantity) + processing_fee;

    const stmt = db.prepare(`
      INSERT INTO gift_cards (
        gift_card_code,
        amount,
        quantity,
        processing_fee,
        total_amount,
        recipient_name,
        recipient_email,
        recipient_message,
        sender_name,
        sender_email,
        sender_phone,
        occasion,
        payment_status,
        delivery_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'paid', 'delivered')
    `);

    const info = stmt.run(
      giftCardCode,
      amount,
      quantity,
      processing_fee,
      total_amount,
      recipientName,
      recipientEmail,
      message || null,
      senderName,
      senderEmail,
      senderPhone || null,
      occasion
    );

    return NextResponse.json({
      success: true,
      giftCardId: info.lastInsertRowid,
      giftCardCode,
      totalAmount: total_amount,
      message: 'Gift card purchased successfully',
    });
  } catch (error: any) {
    console.error('Error in POST /api/gift-cards:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const giftCards = db.prepare('SELECT * FROM gift_cards ORDER BY created_at DESC').all();
    return NextResponse.json(giftCards);
  } catch (error: any) {
    console.error('Error in GET /api/gift-cards:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    if (!isAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, payment_status, delivery_status } = z.object({
      id: z.number(),
      payment_status: z.enum(['paid', 'unpaid']).optional(),
      delivery_status: z.enum(['delivered', 'pending']).optional(),
    }).parse(body);

    if (payment_status) {
      db.prepare('UPDATE gift_cards SET payment_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .run(payment_status, id);
    }

    if (delivery_status) {
      db.prepare('UPDATE gift_cards SET delivery_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .run(delivery_status, id);
    }

    return NextResponse.json({ success: true, message: 'Gift card updated successfully' });
  } catch (error: any) {
    console.error('Error in PATCH /api/gift-cards:', error);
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
      return NextResponse.json({ error: 'Missing gift card ID' }, { status: 400 });
    }

    const stmt = db.prepare('DELETE FROM gift_cards WHERE id = ?');
    stmt.run(parseInt(id));

    return NextResponse.json({ success: true, message: 'Gift card deleted successfully' });
  } catch (error: any) {
    console.error('Error in DELETE /api/gift-cards:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
