import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const rows = db.prepare('SELECT * FROM categories ORDER BY id').all();
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { name, type } = await req.json();

    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json({ error: 'Поле name обязательно' }, { status: 400 });
    }
    if (!['income', 'expense'].includes(type)) {
      return NextResponse.json({ error: "Поле type должно быть 'income' или 'expense'" }, { status: 400 });
    }

    // ИСПРАВЛЕНО: два знака вопроса
    const info = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name.trim(), type);
    
    const created = db.prepare('SELECT * FROM categories WHERE id = ?').get(info.lastInsertRowid);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}