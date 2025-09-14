import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Importación de componentes reutilizables
import Navbar from './components/Navbar';

// Importación de las páginas
import HomePage from './pages/HomePage';
import TareasPage from './pages/TareasPage';
import CrearTareaPage from './pages/CrearTareaPage';
import TareaDetallePage from './pages/TareaDetallePage';

export default function App() {
  return (
    // El BrowserRouter ya está en index.js, aquí solo definimos la estructura
    <div className="bg-dark text-white min-vh-100">
      <Navbar />
      <main className="container py-4">
        {/* Parte 1: Definición de las Rutas */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tareas" element={<TareasPage />} />
          <Route path="/crear" element={<CrearTareaPage />} />
          {/* Parte 3: Ruta Dinámica */}
          <Route path="/tarea/:id" element={<TareaDetallePage />} />
        </Routes>
      </main>
    </div>
  );
}