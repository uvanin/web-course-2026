import { NextResponse } from 'next/server';
import db from '@/lib/db';

const SELECT_WITH_CATEGORY = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.name AS category_name, c.type AS category_type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`;

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const category_id = searchParams.get('category_id');
    const type = searchParams.get('type');
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    const where = [];
    const params = [];

    if (category_id) {
      where.push('t.category_id = ?');
      params.push(Number(category_id));
    }
    if (type) {
      if (!['income', 'expense'].includes(type)) {
        return NextResponse.json({ error: 'Неверный type' }, { status: 400 });
      }
      where.push('c.type = ?');
      params.push(type);
    }
    if (from) {
      where.push('t.date >= ?');
      params.push(from);
    }
    if (to) {
      where.push('t.date <= ?');
      params.push(to);
    }

    const sql = `
      ${SELECT_WITH_CATEGORY}
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
      ORDER BY t.date DESC, t.id DESC
    `;
    const rows = db.prepare(sql).all(...params);
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { amount, category_id, date, comment } = body;

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json({ error: 'amount должен быть числом больше 0' }, { status: 400 });
    }
    const cat = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
    if (!cat) {
      return NextResponse.json({ error: 'Категория не найдена' }, { status: 400 });
    }
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'date должен быть в формате YYYY-MM-DD' }, { status: 400 });
    }

    const info = db.prepare(
      'INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)'
    ).run(amount, category_id, date, comment ?? null);

    const created = db.prepare(`${SELECT_WITH_CATEGORY} WHERE t.id = ?`).get(info.lastInsertRowid);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}