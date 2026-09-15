export const citas = [
  { id: 1, id_servicio: 1, id_vehiculo: 1, id_usuario: 1, fecha_cita: "2026-05-31", hora_cita: "09:00", estado: "programada", observaciones: "", fecha_registro: "2026-05-28" },
  { id: 2, id_servicio: 2, id_vehiculo: 2, id_usuario: 2, fecha_cita: "2026-05-31", hora_cita: "10:30", estado: "programada", observaciones: "Revisar frenos delanteros", fecha_registro: "2026-05-28" },
  { id: 3, id_servicio: 3, id_vehiculo: 3, id_usuario: 3, fecha_cita: "2026-05-31", hora_cita: "14:00", estado: "en_proceso", observaciones: "", fecha_registro: "2026-05-29" },
  { id: 4, id_servicio: 4, id_vehiculo: 4, id_usuario: 4, fecha_cita: "2026-06-01", hora_cita: "09:00", estado: "programada", observaciones: "", fecha_registro: "2026-05-30" },
];

const CITAS_STORAGE_KEY = "serypart-citas";
export const CITAS_UPDATED_EVENT = "serypart-citas-updated";

export function getCitasGuardadas() {
  if (typeof window === "undefined") return citas;
  const guardadas = window.localStorage.getItem(CITAS_STORAGE_KEY);
  return guardadas ? JSON.parse(guardadas) : citas;
}

export function guardarCitas(nuevasCitas) {
  window.localStorage.setItem(CITAS_STORAGE_KEY, JSON.stringify(nuevasCitas));
  window.dispatchEvent(new Event(CITAS_UPDATED_EVENT));
}

export const servicios = [
  { id: 1, nombre: "Cambio de Aceite" },
  { id: 2, nombre: "Revisión de Frenos" },
  { id: 3, nombre: "Alineación" },
  { id: 4, nombre: "Mantenimiento" },
];

export const vehiculos = [
  { id: 1, id_usuario: 1, nombre: "ABC-123 Toyota Corolla", placa: "ABC-123", estado: "activo", saldo_a_deber: 0 },
  { id: 2, id_usuario: 2, nombre: "DEF-456 Honda Civic", placa: "DEF-456", estado: "en_servicio", saldo_a_deber: 0 },
  { id: 3, id_usuario: 3, nombre: "GHI-789 Chevrolet Spark", placa: "GHI-789", estado: "activo", saldo_a_deber: 0 },
  { id: 4, id_usuario: 4, nombre: "JKL-012 Ford Fiesta", placa: "JKL-012", estado: "activo", saldo_a_deber: 0 },
];

export const usuarios = [
  { id: 0, nombre: "Usuario Anónimo" },
  { id: 1, nombre: "Juan Pérez" },
  { id: 2, nombre: "María García" },
  { id: 3, nombre: "Carlos Rodríguez" },
  { id: 4, nombre: "Ana Martínez" },
];

export function getServicioNombre(id) {
  return servicios.find((s) => s.id === Number(id))?.nombre || "—";
}

export function getVehiculoNombre(id) {
  return vehiculos.find((v) => v.id === Number(id))?.nombre || "—";
}

export function getVehiculo(id) {
  return vehiculos.find((v) => v.id === Number(id));
}

export function getUsuarioNombre(id) {
  return usuarios.find((u) => u.id === Number(id))?.nombre || "—";
}

export const estadoLabel = {
  programada: "Programada",
  en_proceso: "En Proceso",
  completada: "Completada",
  cancelada: "Cancelada",
};

export const estadoClass = {
  programada: "bg-blue-500/10 text-blue-500",
  en_proceso: "bg-warning/10 text-warning",
  completada: "bg-success/10 text-success",
  cancelada: "bg-muted text-muted-foreground",
};
