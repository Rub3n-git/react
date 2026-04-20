import { differenceInDays, format,addDays } from "date-fns";

export function calcularDiasRestantes(fechaFin: Date): number {
    return differenceInDays(fechaFin, new Date());
}

export function formatearFecha(fecha: Date): string {
    return format(fecha, "dd/MM/yyyy");
}

export function calcularFechaEntrega(
    fechaInicio: Date,
    diasExtra: number
): Date {
    return addDays(fechaInicio, diasExtra);
}