// src/pages/UserBooks.jsx
import React, { useEffect, useState } from "react";
import { getUserBooks, getUsers, getBooks, createUserBook, deleteUserBook } from "../api";

export default function UserBooks() {
  const [records, setRecords] = useState([]);
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: "", user_id: "", book_id: "" });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const [r, u, b] = await Promise.all([getUserBooks(), getUsers(), getBooks()]);
      setRecords(r);
      setUsers(u);
      setBooks(b);
    } catch (e) { setError(e.message); }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      setError("");
      // payload must use user_id and book_id (per serializer in backend)
      const payload = { user_id: form.user_id, book_id: form.book_id };
      await createUserBook(payload);
      setForm({ id: "", user_id: "", book_id: "" });
      await load();
    } catch (e) { setError(e.message); }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try { await deleteUserBook(id); await load(); } catch (e) { setError(e.message); }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Issued Books (UserBooks)</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}

      <div style={{ display: "flex", gap: 24 }}>
        <div style={{ flex: 1 }}>
          <h3>All issued</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>User</th>
                <th style={th}>Book</th>
                <th style={th}>Issued Date</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map(r => (
                <tr key={r.id}>
                  <td style={td}>{r.id}</td>
                  <td style={td}>{r.user?.name || r.user}</td>
                  <td style={td}>{r.book?.title || r.book}</td>
                  <td style={td}>{r.issued_date}</td>
                  <td style={td}>
                    <button onClick={() => onDelete(r.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ width: 360 }}>
          <h3>Issue a Book</h3>
          <div style={{ display: "grid", gap: 8 }}>
            <select name="user_id" value={form.user_id} onChange={handleChange}>
              <option value="">Select user</option>
              {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
            </select>

            <select name="book_id" value={form.book_id} onChange={handleChange}>
              <option value="">Select book</option>
              {books.map(b => <option key={b.id} value={b.id}>{b.title} - {b.author}</option>)}
            </select>

            <div>
              <button onClick={submit}>Issue</button>
              <button onClick={() => setForm({ id: "", user_id: "", book_id: "" })} style={{ marginLeft: 8 }}>Reset</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const th = { borderBottom: "1px solid #ddd", textAlign: "left", padding: "8px" };
const td = { borderBottom: "1px solid #eee", padding: "8px", verticalAlign: "top" };
