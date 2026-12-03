export function createApi(baseUrl = '') {
  async function request(path, options = {}) {
    const res = await fetch(baseUrl + path, {
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store', 
      ...options,
      });
      if (res.status === 204) return null;
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || `Ошибка ${res.status}`);
      }
      return data;
    }
  
    return {
      getCategories: () => request('/api/categories'),
      createCategory: (payload) => request('/api/categories', { method: 'POST', body: JSON.stringify(payload) }),
      getTransactions: (filters = {}) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([k, v]) => {
          if (v !== undefined && v !== null && v !== '') params.append(k, v);
        });
        const qs = params.toString();
        return request('/api/transactions' + (qs ? `?${qs}` : ''));
      },
      createTransaction: (payload) => request('/api/transactions', { method: 'POST', body: JSON.stringify(payload) }),
      updateTransaction: (id, payload) => request(`/api/transactions/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
      deleteTransaction: (id) => request(`/api/transactions/${id}`, { method: 'DELETE' }),
    };
  }