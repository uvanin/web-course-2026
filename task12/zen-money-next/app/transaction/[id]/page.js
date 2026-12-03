"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TransactionDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [tx, setTx] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTransaction() {
      try {
        const res = await fetch(`/api/transactions/${id}`);
        if (!res.ok) {
          if (res.status === 404) throw new Error('Операция не найдена');
          const data = await res.json();
          throw new Error(data.error || 'Ошибка загрузки');
        }
        const data = await res.json();
        setTx(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchTransaction();
  }, [id]);

  async function handleDelete() {
    if (!confirm('Удалить операцию?')) return;
    try {
      const res = await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Не удалось удалить');
      router.push('/');
      router.refresh(); // обновляем кэш Next.js
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <p style={{ padding: '20px' }}>Загрузка...</p>;
  if (error) return <p className="error" style={{ padding: '20px' }}>{error}</p>;
  if (!tx) return null;

  const isIncome = tx.category_type === 'income';

  return (
    <div className="layout" style={{ gridTemplateColumns: '1fr', maxWidth: '600px' }}>
      <section className="card">
        <h2>Детали операции</h2>
        <Link href="/" className="btn" style={{ marginBottom: '16px', display: 'inline-block' }}>← Назад</Link>
        
        <div className="tx-item" style={{ marginBottom: '20px' }}>
          <div className="tx-main">
            <span className="tx-title" style={{ fontSize: '1.2rem', color: isIncome ? 'var(--income)' : 'var(--expense)' }}>
              {isIncome ? '+' : '−'} {tx.amount} ₽
            </span>
            <span className="tx-meta">Категория: {tx.category_name}</span>
            <span className="tx-meta">Дата: {tx.date}</span>
            {tx.comment && <span className="tx-meta">Комментарий: {tx.comment}</span>}
          </div>
        </div>

        <div className="dialog-actions" style={{ justifyContent: 'flex-start', gap: '10px' }}>
          <Link href={`/add?edit=${tx.id}`} className="btn">Редактировать</Link>
          <button onClick={handleDelete} className="btn danger">Удалить</button>
        </div>
      </section>
    </div>
  );
}