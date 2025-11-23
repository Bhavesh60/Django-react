// src/pages/Users.jsx
import React, { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", email: "" });
  const [error, setError] = useState("");

  const load = async () => {
    try { const data = await getUsers(); setUsers(data); } catch (e) { setError(e.message); }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      setError("");
      const payload = { name: form.name, email: form.email };
      if (form.id) await updateUser(form.id, payload);
      else await createUser(payload);
      setForm({ id: "", name: "", email: "" });
      await load();
    } catch (e) { setError(e.message); }
  };

  const onEdit = (u) => setForm({ id: u.id, name: u.name || "", email: u.email || "" });

  const onDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try { await deleteUser(id); await load(); } catch (e) { setError(e.message); }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Users</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <div style={{ display: "flex", gap: 24 }}>
        <div style={{ flex: 1 }}>
          <h3>All users</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Name</th>
                <th style={th}>Email</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={td}>{u.id}</td>
                  <td style={td}>{u.name}</td>
                  <td style={td}>{u.email}</td>
                  <td style={td}>
                    <button onClick={() => onEdit(u)}>Edit</button>
                    <button onClick={() => onDelete(u.id)} style={{ marginLeft: 8 }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ width: 360 }}>
          <h3>{form.id ? "Update User" : "Add User"}</h3>
          <div style={{ display: "grid", gap: 8 }}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
            <div>
              <button onClick={submit}>{form.id ? "Update" : "Create"}</button>
              <button onClick={() => setForm({ id: "", name: "", email: "" })} style={{ marginLeft: 8 }}>Reset</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const th = { borderBottom: "1px solid #ddd", textAlign: "left", padding: "8px" };
const td = { borderBottom: "1px solid #eee", padding: "8px", verticalAlign: "top" };
