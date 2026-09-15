export const ordenes = [
  { id_orden_servicio: 1, id_agendamiento: 1, estado: "en_proceso", total: 65, observacion: "Revisión general", detalles: [{ id_detalle_orden: 1, id_orden_servicio: 1, id_servicio: 1, id_repuesto: 1, precio: 45, cantidad: 1 }] },
  { id_orden_servicio: 2, id_agendamiento: 2, estado: "completada", total: 150, observacion: "Cambio de frenos realizado", detalles: [{ id_detalle_orden: 1, id_orden_servicio: 2, id_servicio: 3, id_repuesto: 2, precio: 150, cantidad: 1 }] },
  { id_orden_servicio: 3, id_agendamiento: 3, estado: "entregada", total: 80, observacion: "Vehículo entregado", detalles: [{ id_detalle_orden: 1, id_orden_servicio: 3, id_servicio: 5, id_repuesto: 3, precio: 80, cantidad: 1 }] },
  { id_orden_servicio: 4, id_agendamiento: 4, estado: "pendiente", total: 120, observacion: "Pendiente de atención", detalles: [{ id_detalle_orden: 1, id_orden_servicio: 4, id_servicio: 2, id_repuesto: 4, precio: 120, cantidad: 1 }] },
];

export const estadoLabel = {
  pendiente: "Pendiente",
  en_proceso: "En Proceso",
  completada: "Completada",
  entregada: "Entregada",
};

export const estadoClass = {
  pendiente: "bg-blue-600 !text-white",
  en_proceso: "bg-amber-500 !text-black",
  completada: "bg-green-600 !text-white",
  entregada: "bg-slate-500 !text-white",
};

export const statsCards = [
  { label: "Pendientes", value: "8", color: "bg-blue-500" },
  { label: "En Proceso", value: "12", color: "bg-warning" },
  { label: "Completadas", value: "45", color: "bg-success" },
  { label: "Entregadas", value: "156", color: "bg-muted" },
];
