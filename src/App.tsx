import { DataTable } from "./components/DataTable";
import { ListaEstudiantes } from "./components/ListaEstudiantes";
import type { Estudiante } from "./domain/types";
import { calcularDiasRestantes, formatearFecha, calcularFechaEntrega } from "./utils/fechas";

const estudiantes: Estudiante[] = [
  { id: "USR-001", nombre: "Ana García",  email: "ana@uni.es",  nota: 9.2 },
  { id: "USR-002", nombre: "Luis Martín", email: "luis@uni.es", nota: 7.5 },
  { id: "USR-003", nombre: "María López", email: "maria@uni.es", nota: 8.8 },
];

// Fecha de entrega del proyecto — usa date-fns
const fechaEntrega = calcularFechaEntrega(new Date(), 30);
const diasRestantes = calcularDiasRestantes(fechaEntrega);
const fechaFormateada = formatearFecha(fechaEntrega);

function App() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif", maxWidth: "900px" }}>
      <h1>Sistema Universitario</h1>

      {/* Información de fechas con date-fns */}
      <div style={{
        padding: "12px",
        backgroundColor: "#f0f4ff",
        borderRadius: "8px",
        marginBottom: "24px"
      }}>
        <p>Fecha de entrega: <strong>{fechaFormateada}</strong></p>
        <p>Días restantes: <strong>{diasRestantes}</strong></p>
      </div>

      {/* DataTable genérico con Estudiante */}
      <h2>Tabla de Estudiantes</h2>
      <DataTable
        datos={estudiantes}
        columnas={[
          { titulo: "ID",     clave: "id"     },
          { titulo: "Nombre", clave: "nombre" },
          { titulo: "Email",  clave: "email"  },
          { titulo: "Nota",   clave: "nota"   },
        ]}
      />

      {/* Lista de tarjetas del Paso 16 */}
      <div style={{ marginTop: "32px" }}>
        <ListaEstudiantes />
      </div>
    </div>
  );
}

export default App;