import { useState } from "react";
import type { Estudiante } from "../domain/types";

// Definición de columna — clave debe ser una propiedad de T
interface Columna<T> {
  titulo: string;
  clave: keyof T; // keyof garantiza que solo puedes usar claves que existen en T
}

interface DataTableProps<T extends object> {
  datos: T[];
  columnas: Columna<T>[];
}

export function DataTable<T extends object>({
  datos,
  columnas
}: DataTableProps<T>) {
  // Partial<T> — el usuario puede estar editando solo algunos campos
  const [filaEnEdicion, setFilaEnEdicion] = useState<Partial<T> | null>(null);
  const [indiceEdicion, setIndiceEdicion] = useState<number | null>(null);

  const iniciarEdicion = (fila: T, indice: number) => {
    setFilaEnEdicion({ ...fila });
    setIndiceEdicion(indice);
  };

  const cancelarEdicion = () => {
    setFilaEnEdicion(null);
    setIndiceEdicion(null);
  };

  return (
    <div>
      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "16px"
      }}>
        <thead>
          <tr style={{ backgroundColor: "#0f3460", color: "white" }}>
            {columnas.map(col => (
              <th key={String(col.clave)}
                style={{ padding: "10px", textAlign: "left" }}>
                {col.titulo}
              </th>
            ))}
            <th style={{ padding: "10px" }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila, indice) => (
            <tr key={indice}
              style={{
                backgroundColor: indice % 2 === 0 ? "#f0f4ff" : "white",
                borderBottom: "1px solid #ddd"
              }}>
              {columnas.map(col => (
                <td key={String(col.clave)}
                  style={{ padding: "10px" }}>
                  {String(fila[col.clave])}
                </td>
              ))}
              <td style={{ padding: "10px" }}>
                <button onClick={() => iniciarEdicion(fila, indice)}>
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Panel de edición — usa Partial<T> */}
      {filaEnEdicion !== null && (
        <div style={{
          marginTop: "16px",
          padding: "16px",
          backgroundColor: "#eef2ff",
          borderRadius: "8px"
        }}>
          <h3>Editando fila {indiceEdicion !== null ? indiceEdicion + 1 : ""}</h3>
          <p>Campos disponibles para editar:</p>
          {columnas.map(col => (
            <div key={String(col.clave)} style={{ marginBottom: "8px" }}>
              <label>
                <strong>{col.titulo}: </strong>
                <input
                  defaultValue={String(filaEnEdicion[col.clave] ?? "")}
                  onChange={e => setFilaEnEdicion(prev => ({
                    ...prev,
                    [col.clave]: e.target.value
                  }))}
                  style={{ marginLeft: "8px", padding: "4px" }}
                />
              </label>
            </div>
          ))}
          <button onClick={cancelarEdicion} style={{ marginTop: "8px" }}>
            Cancelar
          </button>
        </div>
      )}
    </div>
  );
}