import { useState } from "react";
import { citas as initialCitas, getCitasGuardadas, guardarCitas } from "../services/agendamientoData";

export function useAgendamiento() {
  const [citas, setCitas] = useState(() => getCitasGuardadas() || initialCitas);
  const [showModal, setShowModal] = useState(false);
  const [selectedCita, setSelectedCita] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 31));

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const monthLabel = currentDate.toLocaleDateString("es-ES", { month: "long", year: "numeric" });

  const citasHoy = citas.filter((c) => c.fecha_cita === "2026-05-31");

  const formatDate = (year, month, day) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const cambiarMes = (incremento) => {
    setCurrentDate((date) => new Date(date.getFullYear(), date.getMonth() + incremento, 1));
  };

  const volverAlDiaActual = () => {
    setCurrentDate(new Date(2026, 4, 31));
  };

  const abrirNuevaCita = (day) => {
    setSelectedCita(null);
    setSelectedDate(day ? formatDate(currentDate.getFullYear(), currentDate.getMonth(), day) : "");
    setShowModal(true);
  };

  const abrirEdicion = (cita) => {
    setSelectedCita(cita);
    setSelectedDate("");
    setShowModal(true);
  };

  const cerrarModal = () => {
    setShowModal(false);
    setSelectedCita(null);
    setSelectedDate("");
  };

  const eliminarCita = (cita) => {
    setCitas((prev) => {
      const nuevasCitas = prev.filter((item) => item.id !== cita.id);
      guardarCitas(nuevasCitas);
      return nuevasCitas;
    });
  };

  const handleGuardarCita = (form, serviciosSeleccionados) => {
    setCitas((prev) => {
      const datosCita = {
        ...form,
        id_servicio: serviciosSeleccionados[0]?.id ?? "",
        servicios: serviciosSeleccionados,
      };
      const nuevasCitas = selectedCita
        ? prev.map((cita) => (cita.id === selectedCita.id ? { ...cita, ...datosCita } : cita))
        : [...prev, { id: prev.length ? Math.max(...prev.map((c) => c.id)) + 1 : 1, ...datosCita }];
      guardarCitas(nuevasCitas);
      return nuevasCitas;
    });
    cerrarModal();
  };

  return {
    showModal,
    selectedCita,
    selectedDate,
    days,
    blanks,
    citas,
    citasHoy,
    monthLabel,
    currentDate,
    cambiarMes,
    volverAlDiaActual,
    abrirNuevaCita,
    abrirEdicion,
    cerrarModal,
    eliminarCita,
    handleGuardarCita,
  };
}
