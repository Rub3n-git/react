import { useState } from "react";
import type { Estudiante } from "../domain/types";

interface TarjetaEstudianteProps {
  estudiante: Estudiante;
  onSeleccionar: (id: string) => void;
}

export function TarjetaEstudiante({
  estudiante,
  onSeleccionar
}: TarjetaEstudianteProps) {
  const [destacado, setDestacado] = useState(false); // inferido: boolean

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "16px",
      margin: "8px",
      borderRadius: "8px",
      fontWeight: destacado ? "bold" : "normal",
      backgroundColor: destacado ? "#f0f4ff" : "white"
    }}>
      <h3>{estudiante.nombre}</h3>
      <p>Email: {estudiante.email}</p>
      <p>Nota: {estudiante.nota}</p>
      <button onClick={() => setDestacado(!destacado)}>
        {destacado ? "Quitar destacado" : "Destacar"}
      </button>
      <button
        onClick={() => onSeleccionar(estudiante.id)}
        style={{ marginLeft: "8px" }}
      >
        Seleccionar
      </button>
    </div>
  );
}