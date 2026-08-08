import React from 'react';
import { Link } from 'react-router-dom';

export default function NavBar(){
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="nav-brand">HMS — Healthcare Management</div>
        <nav className="nav-links">
          <Link to="/">🏠 Home</Link>
          <Link to="/patients">👥 Patients</Link>
          <Link to="/doctors">👨‍⚕️ Doctors</Link>
          <Link to="/billing">💰 Billing</Link>
        </nav>
      </div>
    </header>
  )
}
