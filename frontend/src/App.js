
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Books from "./pages/Books";
import Users from "./pages/Users";
import UserBooks from "./pages/UserBooks";
import "./styles.css";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/books" replace />} />
        <Route path="/books" element={<Books />} />
        <Route path="/users" element={<Users />} />
        <Route path="/userbooks" element={<UserBooks />} />
      </Routes>
    </Router>
  );
}

