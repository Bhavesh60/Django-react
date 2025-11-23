// src/pages/Books.jsx
import React, { useEffect, useState } from "react";
import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
} from "../api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: "", title: "", author: "", price: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const data = await getBooks();
      setBooks(data);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      setError("");
      const payload = { title: form.title, author: form.author, price: form.price };
      if (form.id) {
        await updateBook(form.id, payload);
      } else {
        await createBook(payload);
      }
      setForm({ id: "", title: "", author: "", price: "" });
      await load();
    } catch (e) { setError(e.message); }
  };

  const onEdit = (b) => setForm({ id: b.id, title: b.title || "", author: b.author || "", price: b.price || "" });

  const onDelete = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try { await deleteBook(id); await load(); } catch (e) { setError(e.message); }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Books</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <div style={{ display: "flex", gap: 24 }}>
        <div style={{ flex: 1 }}>
          <h3>All books {loading && "(loading...)"}</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Title</th>
                <th style={th}>Author</th>
                <th style={th}>Price</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(b => (
                <tr key={b.id}>
                  <td style={td}>{b.id}</td>
                  <td style={td}>{b.title}</td>
                  <td style={td}>{b.author}</td>
                  <td style={td}>{b.price}</td>
                  <td style={td}>
                    <button onClick={() => onEdit(b)}>Edit</button>
                    <button onClick={() => onDelete(b.id)} style={{ marginLeft: 8 }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ width: 360 }}>
          <h3>{form.id ? "Update Book" : "Add Book"}</h3>
          <div style={{ display: "grid", gap: 8 }}>
            <input name="title" value={form.title} onChange={handleChange} placeholder="Title" />
            <input name="author" value={form.author} onChange={handleChange} placeholder="Author" />
            <input name="price" value={form.price} onChange={handleChange} placeholder="Price" />
            <div>
              <button onClick={submit}>{form.id ? "Update" : "Create"}</button>
              <button onClick={() => setForm({ id: "", title: "", author: "", price: "" })} style={{ marginLeft: 8 }}>Reset</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const th = { borderBottom: "1px solid #ddd", textAlign: "left", padding: "8px" };
const td = { borderBottom: "1px solid #eee", padding: "8px", verticalAlign: "top" };
