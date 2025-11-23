
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={nav}>
      <div style={{ fontWeight: 700 }}>Books App</div>
      <div style={links}>
        <Link style={link} to="/books">Books</Link>
        <Link style={link} to="/users">Users</Link>
        <Link style={link} to="/userbooks">Issued</Link>
      </div>
    </nav>
  );
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px 20px",
  borderBottom: "1px solid #ddd",
  marginBottom: 16,
};

const links = { display: "flex", gap: 12 };

const link = {
  textDecoration: "none",
  color: "#333",
  padding: "6px 10px",
  borderRadius: 4,
  background: "#f5f5f5",
};
