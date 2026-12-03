// app/add/page.js
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createApi } from '../lib/api'; 
export default function AddTransactionPage() {
  const api = createApi('');
  const router = useRouter();
  
  const [categories, setCategories] = useState([]);
  const [formType, setFormType] = useState('expense'); 
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getCategories()
      .then(setCategories)
      .catch((e) => setError(e.message));
  }, []);

  const filteredCategories = categories.filter((c) => c.type === formType);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const fd = new FormData(e.currentTarget);
    const payload = {
      amount: Number(fd.get('amount')),
      category_id: Number(fd.get('category_id')),
      date: fd.get('date'),
      comment: (fd.get('comment') || '').trim() || null,
    };

    try {
      await api.createTransaction(payload);
      router.push('/'); 
      router.refresh(); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="layout" style={{ gridTemplateColumns: '1fr', maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0 }}>Добавить операцию</h2>
          <Link href="/" className="btn" style={{ textDecoration: 'none' }}>← Назад</Link>
        </div>
        
        <form onSubmit={handleSubmit} className="form">
          <label>
            Сумма
            <input type="number" name="amount" min="0.01" step="0.01" required />
          </label>
          
          <label>
            Тип
            <select name="type" value={formType} onChange={(e) => setFormType(e.target.value)} required>
              <option value="expense">Расход</option>
              <option value="income">Доход</option>
            </select>
          </label>
          
          <label>
            Категория
            <select name="category_id" required>
              {filteredCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
          
          <label>
            Дата
            <input type="date" name="date" defaultValue={new Date().toISOString().slice(0, 10)} required />
          </label>
          
          <label>
            Комментарий
            <input type="text" name="comment" maxLength="200" />
          </label>
          
          <button type="submit" className="btn primary" disabled={loading}>
            {loading ? 'Сохранение...' : 'Сохранить'}
          </button>
          
          {error && <p className="error" style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
        </form>
      </section>
    </div>
  );
}