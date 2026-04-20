import { useState } from "react";
import type { Estudiante } from "../domain/types";
import { TarjetaEstudiante } from "./TarjetaEstudiante";

// Datos de prueba
const estudiantesIniciales: Estudiante[] = [
  { id: "USR-001", nombre: "Ana García",  email: "ana@uni.es",  nota: 9.2 },
  { id: "USR-002", nombre: "Luis Martín", email: "luis@uni.es", nota: 7.5 },
  { id: "USR-003", nombre: "María López", email: "maria@uni.es", nota: 8.8 },
];

export function ListaEstudiantes() {
  // Estado tipado explícitamente
  const [seleccionado, setSeleccionado] = useState<string | null>(null);

  // Partial<Estudiante> para edición parcial
  const [edicion, setEdicion] = useState<Partial<Estudiante>>({});

  const manejarSeleccion = (id: string) => {
    setSeleccionado(id);
    const encontrado = estudiantesIniciales.find(e => e.id === id);
    if (encontrado) {
      setEdicion(encontrado); // carga los datos actuales para editar
    }
  };

  return (
    <div>
      <h2>Lista de Estudiantes</h2>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {estudiantesIniciales.map(estudiante => (
          <TarjetaEstudiante
            key={estudiante.id}
            estudiante={estudiante}
            onSeleccionar={manejarSeleccion}
          />
        ))}
      </div>

      {seleccionado && (
        <div style={{
          marginTop: "16px",
          padding: "16px",
          backgroundColor: "#eef2ff",
          borderRadius: "8px"
        }}>
          <h3>Editando: {edicion.nombre}</h3>
          <p>
            Email actual: {edicion.email ?? "sin email"}
          </p>
          <p>
            Nota actual: {edicion.nota ?? "sin nota"}
          </p>
        </div>
      )}
    </div>
  );
}