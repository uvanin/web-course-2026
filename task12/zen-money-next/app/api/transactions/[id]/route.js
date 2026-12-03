import { NextResponse } from 'next/server';
import db from '@/lib/db';

const SELECT_WITH_CATEGORY = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.name AS category_name, c.type AS category_type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`;

export async function GET(req, { params }) {
  try {
    const resolvedParams = await params; 
    const id = Number(resolvedParams.id);

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'id должен быть положительным' }, { status: 400 });
    }

    const transaction = db.prepare(`${SELECT_WITH_CATEGORY} WHERE t.id = ?`).get(id);
    
    if (!transaction) {
      return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    }

    return NextResponse.json(transaction);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const resolvedParams = await params; 
    const id = Number(resolvedParams.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'id должен быть положительным' }, { status: 400 });
    }

    const existing = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
    if (!existing) {
      return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    }

    const body = await req.json();
    const merged = {
      amount: body.amount !== undefined ? body.amount : existing.amount,
      category_id: body.category_id !== undefined ? body.category_id : existing.category_id,
      date: body.date !== undefined ? body.date : existing.date,
      comment: body.comment !== undefined ? body.comment : existing.comment,
    };

    db.prepare(
      'UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?'
    ).run(merged.amount, merged.category_id, merged.date, merged.comment, id);

    const updated = db.prepare(`${SELECT_WITH_CATEGORY} WHERE t.id = ?`).get(id);
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const resolvedParams = await params; 
    const id = Number(resolvedParams.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'id должен быть положительным' }, { status: 400 });
    }

    const info = db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    if (info.changes === 0) {
      return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    }

    return new NextResponse(null, { status: 204 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}