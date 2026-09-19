import { AlertTriangle, CalendarCheck, Wrench } from "lucide-react";

export const notifications = [
  {
    id: 1,
    title: "Nueva cita agendada",
    message: "Carlos Ramírez agendó una cita para hoy a las 10:00.",
    time: "Hace 10 min",
    category: "Taller",
    path: "/agendamiento",
    icon: CalendarCheck,
  },
  {
    id: 2,
    title: "Repuesto con stock bajo",
    message: "Las pastillas de freno tienen pocas unidades disponibles.",
    time: "Hace 1 hora",
    category: "Inventario",
    path: "/repuestos",
    icon: AlertTriangle,
  },
  {
    id: 3,
    title: "Orden actualizada",
    message: "La orden de servicio #102 pasó a estado completada.",
    time: "Ayer",
    category: "Taller",
    path: "/ordenes",
    icon: Wrench,
  },
];
