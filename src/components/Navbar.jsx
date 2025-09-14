import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  // Estilo para el enlace activo
  const activeLinkStyle = {
    color: '#fff',
    backgroundColor: '#0d6efd',
    borderRadius: '5px',
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <strong>GestorApp</strong>
        </NavLink>
        <div className="navbar-nav">
          <NavLink
            className="nav-link px-3"
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            to="/"
          >
            Inicio
          </NavLink>
          <NavLink
            className="nav-link px-3"
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            to="/tareas"
          >
            Ver Tareas
          </NavLink>
          <NavLink
            className="nav-link px-3"
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            to="/crear"
          >
            Crear Tarea
          </NavLink>
        </div>
      </div>
    </nav>
  );
}