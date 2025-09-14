import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function TareaDetallePage() {
  // Parte 3: Uso del hook useParams para obtener el parámetro de la URL
  const { id } = useParams();

  return (
    <div className="container text-center mt-5">
      <div className="card bg-dark text-white p-5 rounded-3 shadow-lg">
        <h1 className="display-5">Detalles de la Tarea</h1>
        <p className="lead mt-3">
          El ID de la tarea seleccionada es: <span className="badge bg-primary fs-4">{id}</span>
        </p>
        <hr className="my-4" />
        <p>En una aplicación real, usarías este ID para buscar y mostrar toda la información de la tarea.</p>
        <Link className="btn btn-secondary mt-3" to="/tareas">
          Volver a la Lista
        </Link>
      </div>
    </div>
  );
}