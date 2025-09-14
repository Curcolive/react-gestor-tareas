import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
    return (
        <div className="container text-center mt-5">
            <div className="jumbotron bg-dark text-white p-5 rounded-3 shadow-lg">
                <h1 className="display-4">¡Bienvenido a tu Gestor de Tareas!</h1>
                <p className="lead mt-3">
            Esta es una aplicación simple para practicar los conceptos fundamentales de React.
                </p>
                <hr className="my-4" />
                <p>
            Comienza por ver la lista de tareas o crea una nueva para empezar a organizarte.
                </p>
                <Link className="btn btn-primary btn-lg mt-3" to="/tareas" role="button">
                Ver mis Tareas
                </Link>
            </div>
        </div>
    );
}