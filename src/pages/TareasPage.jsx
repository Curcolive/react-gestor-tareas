import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Datos iniciales que simularemos cargar desde una API
const tareasIniciales = [
    { id: 1, titulo: 'Estudiar React Router' },
    { id: 2, titulo: 'Practicar con react-hook-form' },
    { id: 3, titulo: 'Entender el hook useEffect' },
];

export default function TareasPage() {
    const [tareas, setTareas] = useState([]);
    const [cargando, setCargando] = useState(true);

  // Parte 3: Simular carga de datos con useEffect
    useEffect(() => {
    console.log('El componente TareasPage se ha montado. Simulando carga de datos...');
    
    // Usamos setTimeout para simular la demora de una llamada a una API
    const timer = setTimeout(() => {
        setTareas(tareasIniciales);
        setCargando(false); // Cambiamos el estado a "no cargando"
        console.log('Datos de tareas cargados.');
    }, 1000); // 1000 milisegundos = 1 segundo

    // Función de limpieza: se ejecuta si el componente se desmonta antes de que termine el timeout
    return () => {
      console.log('Limpiando el temporizador.');
      clearTimeout(timer);
    };
  }, []); // El array vacío [] asegura que el efecto se ejecute solo una vez

  if (cargando) {
    return (
        <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-2 text-white">Cargando tareas...</p>
        </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-white">Lista de Tareas</h1>
        <Link to="/crear" className="btn btn-success">
          + Añadir Nueva Tarea
        </Link>
      </div>

      <div className="card bg-dark shadow-lg">
        <div className="card-body">
          {tareas.length > 0 ? (
            <ul className="list-group list-group-flush">
              {tareas.map((tarea) => (
                <li key={tarea.id} className="list-group-item bg-transparent text-white d-flex justify-content-between align-items-center">
                  {tarea.titulo}
                  {/* Parte 3: Enlace a la ruta dinámica */}
                  <Link to={`/tarea/${tarea.id}`} className="btn btn-outline-primary btn-sm">
                    Ver Detalles
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-white-50">No hay tareas para mostrar.</p>
          )}
        </div>
      </div>
    </div>
  );
}