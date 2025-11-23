const BASE = "http://127.0.0.1:8000/api";

export async function fetchJSON(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return res.status === 204 ? null : res.json();
}

export const getBooks = () => fetchJSON(`${BASE}/books/`);
export const getBook = (id) => fetchJSON(`${BASE}/books/${id}/`);
export const createBook = (payload) =>
  fetchJSON(`${BASE}/books/`, { method: "POST", body: JSON.stringify(payload) });
export const updateBook = (id, payload) =>
  fetchJSON(`${BASE}/books/${id}/`, { method: "PUT", body: JSON.stringify(payload) });
export const deleteBook = (id) =>
  fetchJSON(`${BASE}/books/${id}/`, { method: "DELETE" });


export const getUsers = () => fetchJSON(`${BASE}/users/`);
export const createUser = (payload) =>
  fetchJSON(`${BASE}/users/`, { method: "POST", body: JSON.stringify(payload) });
export const updateUser = (id, payload) =>
  fetchJSON(`${BASE}/users/${id}/`, { method: "PUT", body: JSON.stringify(payload) });
export const deleteUser = (id) =>
  fetchJSON(`${BASE}/users/${id}/`, { method: "DELETE" });


export const getUserBooks = () => fetchJSON(`${BASE}/userbooks/`);
export const createUserBook = (payload) =>
  fetchJSON(`${BASE}/userbooks/`, { method: "POST", body: JSON.stringify(payload) });
export const updateUserBook = (id, payload) =>
  fetchJSON(`${BASE}/userbooks/${id}/`, { method: "PUT", body: JSON.stringify(payload) });
export const deleteUserBook = (id) =>
  fetchJSON(`${BASE}/userbooks/${id}/`, { method: "DELETE" });
