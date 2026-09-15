export const initialMecanicos = [
  { id: 1, nombre: "Pedro Álvarez", email: "pedro@serypart.com", telefono: "+58 412-1112233", cedula: "V-10203040", especialidad: "Motor", turno: "Completo", calificacion: 4.8, ordenesActivas: 3, estado: "activo", notas: "Especialista certificado en motores Toyota y Honda." },
  { id: 2, nombre: "Luis Fernández", email: "luis@serypart.com", telefono: "+58 424-4445566", cedula: "V-20304050", especialidad: "Electricidad", turno: "Mañana", calificacion: 4.5, ordenesActivas: 2, estado: "activo", notas: "" },
  { id: 3, nombre: "Ramón Torres", email: "ramon@serypart.com", telefono: "+58 414-7778899", cedula: "V-30405060", especialidad: "Frenos", turno: "Tarde", calificacion: 4.9, ordenesActivas: 1, estado: "activo", notas: "Jefe de taller con mayor antigüedad." },
  { id: 4, nombre: "Miguel Castillo", email: "miguel@serypart.com", telefono: "+58 426-0001122", cedula: "V-40506070", especialidad: "Suspensión", turno: "Completo", calificacion: 4.2, ordenesActivas: 0, estado: "vacaciones", notas: "" },
  { id: 5, nombre: "Andrés Morales", email: "andres@serypart.com", telefono: "+58 412-3334455", cedula: "V-50607080", especialidad: "Carrocería", turno: "Mañana", calificacion: 4.6, ordenesActivas: 0, estado: "inactivo", notas: "En proceso de recontratación." },
];

export const especialidades = ["Motor", "Transmisión", "Frenos", "Electricidad", "Suspensión", "Carrocería", "General"];
export const turnos = ["Mañana", "Tarde", "Completo"];

export const emptyForm = {
  nombre: "", apellido: "", tipoDocumento: "CC", numeroDocumento: "", email: "", telefono: "", estado: "activo", cedula: "", especialidad: "General", turno: "Completo",
  calificacion: 5.0, ordenesActivas: 0, notas: "",
};

export const estadoConfig = {
  activo: { label: "Activo", cls: "bg-success/10 text-success" },
  inactivo: { label: "Inactivo", cls: "bg-muted text-muted-foreground" },
  vacaciones: { label: "Vacaciones", cls: "bg-warning/10 text-warning" },
};
