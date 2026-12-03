'use client'

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { createApp } from '@/app/lib/app';
import { createApi } from '@/app/lib/api';
import { createUI } from '@/app/lib/ui';

export default function Home() {
  const containerRef = useRef(null);

  useEffect(() => {
    const api = createApi('');
    const ui = createUI(document); 
    const app = createApp({ api, ui });
    app.start();
  }, []);

  return (
    <div>
      <header className="topbar">
        <h1>Zen-Money</h1>
        <Link href="/add" className="btn primary">Добавить</Link>
        <button id="theme-toggle" type="button" title="Переключить тему">Поменять тему</button>
      </header>

      <main className="layout">
        <aside className="sidebar">
          <section className="card">
            <h2>Новая категория</h2>
            <form id="cat-form" className="form">
              <label>Название <input type="text" name="name" required maxLength="50" /></label>
              <label>Тип <select name="type" required><option value="expense">Расход</option><option value="income">Доход</option></select></label>
              <button type="submit" className="btn">Создать категорию</button>
              <p id="cat-error" className="error hidden"></p>
            </form>
          </section>
        </aside>

        <section className="content">
          <section className="summary">
            <div className="summary-item income"><span>Доходы</span><strong id="sum-income">0 ₽</strong></div>
            <div className="summary-item expense"><span>Расходы</span><strong id="sum-expense">0 ₽</strong></div>
            <div className="summary-item balance"><span>Баланс</span><strong id="sum-balance">0 ₽</strong></div>
          </section>

          <section className="card filters">
            <h2>Фильтры</h2>
            <div className="filters-row">
              <label>Категория <select id="filter-category"><option value="">Все</option></select></label>
              <label>Тип <select id="filter-type"><option value="">Все</option><option value="income">Доход</option><option value="expense">Расход</option></select></label>
              <label>С <input type="date" id="filter-from" /></label>
              <label>По <input type="date" id="filter-to" /></label>
              <button id="filters-reset" type="button" className="btn">Сбросить</button>
            </div>
          </section>

          <p id="list-error" className="error hidden"></p>
          <ul id="tx-list" className="tx-list"></ul>
          <p id="empty-state" className="empty hidden">Операций пока нет.</p>
        </section>
      </main>

      <dialog id="edit-dialog" className="card">
        <form id="edit-form" className="form" method="dialog">
          <h2>Редактировать операцию</h2>
          <label>Сумма <input type="number" name="amount" min="0.01" step="0.01" required /></label>
          <label>Категория <select name="category_id" id="edit-category" required></select></label>
          <label>Дата <input type="date" name="date" required /></label>
          <label>Комментарий <input type="text" name="comment" maxLength="200" /></label>
          <p id="edit-error" className="error hidden"></p>
          <div className="dialog-actions">
            <button type="button" className="btn" id="edit-cancel">Отмена</button>
            <button type="submit" className="btn primary">Сохранить</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}