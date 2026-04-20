export interface Estudiante {
  id: string;
  nombre: string;
  email: string;
  nota: number;
}

export interface Asignatura {
  codigo: string;
  nombre: string;
  creditos: number;
}

export type EstadoMatricula =
  | { tipo: "ACTIVA";     asignaturas: Asignatura[] }
  | { tipo: "SUSPENDIDA"; motivo: string }
  | { tipo: "FINALIZADA"; notaMedia: number };