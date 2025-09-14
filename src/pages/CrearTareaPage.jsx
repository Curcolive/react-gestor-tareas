import React from 'react';
import { useForm } from 'react-hook-form';

export default function CrearTareaPage() {
  // Parte 2: Implementación de react-hook-form
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  // Esta función se ejecuta solo si el formulario es válido
  const onSubmit = (data) => {
    console.log('Nueva tarea creada:', data);
    alert(`Tarea "${data.titulo}" creada exitosamente. Revisa la consola.`);
    reset(); // Limpia el formulario después de un envío exitoso
  };

  return (
    <div className="container mt-5">
      <h1 className="text-white mb-4">Crear Nueva Tarea</h1>
      <div className="card bg-dark shadow-lg">
        <div className="card-body">
          {/* Vinculamos la función onSubmit usando handleSubmit */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label htmlFor="titulo" className="form-label text-white">Título de la Tarea</label>
              <input
                type="text"
                className={`form-control bg-secondary text-white border-secondary ${errors.titulo ? 'is-invalid' : ''}`}
                id="titulo"
                placeholder="Ej: Terminar el informe semanal"
                // Parte 2: Registro del campo y validación
                {...register("titulo", { 
                    required: "El título es obligatorio.",
                    minLength: {
                        value: 3,
                        message: "El título debe tener al menos 3 caracteres."
                    }
                })}
              />
              {/* Parte 2: Muestra de mensaje de error */}
              {errors.titulo && (
                <div className="invalid-feedback">
                  {errors.titulo.message}
                </div>
              )}
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Guardar Tarea
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
