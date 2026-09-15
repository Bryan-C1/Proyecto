import { useState } from "react";
import { Plus } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";
import { useAgendamiento } from "../hooks/useAgendamiento";
import { MonthCalendarCard } from "../components/MonthCalendarCard";
import { CitaDetailModal } from "../components/CitaDetailModal";
import { TodayAppointmentsList } from "../components/TodayAppointmentsList";
import { UpcomingAppointmentsTable } from "../components/UpcomingAppointmentsTable";
import { NewCitaModal } from "../components/NewCitaModal";

export default function AgendamientoPage() {
  const [citaDetalle, setCitaDetalle] = useState(null);
  const [citaPendienteEdicion, setCitaPendienteEdicion] = useState(null);
  const [fechaCitasVisible, setFechaCitasVisible] = useState("2026-05-31");
  const {
    showModal, selectedCita, selectedDate, days, blanks, citas, citasHoy, monthLabel, currentDate,
    cambiarMes, volverAlDiaActual, abrirNuevaCita, abrirEdicion, cerrarModal, eliminarCita, handleGuardarCita,
  } = useAgendamiento();
  const [searchParams] = useSearchParams();
  const vehiculoId = searchParams.get("vehiculo");
  const usuarioId = searchParams.get("usuario");
  const filtrarCitas = (lista) => lista.filter((cita) => (
    (!vehiculoId || String(cita.id_vehiculo) === vehiculoId) &&
    (!usuarioId || String(cita.id_usuario) === usuarioId)
  ));
  const citasFiltradas = vehiculoId || usuarioId ? filtrarCitas(citas) : citas;
  const citasHoyFiltradas = citasFiltradas.filter((cita) => cita.fecha_cita === fechaCitasVisible);
  const vistaFiltrada = vehiculoId || usuarioId;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">{vistaFiltrada ? "Servicios solicitados" : "Agendamiento"}</h1>
          <p className="text-muted-foreground mt-1">{vistaFiltrada ? `Citas y servicios solicitados por ${vehiculoId ? "este vehículo" : "este cliente"}` : "Gestiona las citas y agenda del taller"}</p>
        </div>
        <button
          onClick={() => abrirNuevaCita()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nueva Cita
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <MonthCalendarCard
          days={days}
          blanks={blanks}
          currentDate={currentDate}
          monthLabel={monthLabel}
          citas={citasFiltradas}
          onPreviousMonth={() => cambiarMes(-1)}
          onNextMonth={() => cambiarMes(1)}
          onTodayClick={volverAlDiaActual}
          onDayClick={abrirNuevaCita}
          onDayWithCitas={setFechaCitasVisible}
          onCitaClick={setCitaDetalle}
        />
        <TodayAppointmentsList citas={citasFiltradas} fecha={fechaCitasVisible} onCitaClick={setCitaDetalle} />
      </div>

      <UpcomingAppointmentsTable citas={citasFiltradas} onCitaClick={setCitaDetalle} />

      <NewCitaModal
        open={showModal}
        onClose={cerrarModal}
        onSave={handleGuardarCita}
        initialData={selectedCita}
        initialDate={selectedDate}
      />

      <CitaDetailModal
        cita={citaDetalle}
        onClose={() => setCitaDetalle(null)}
        onEditar={() => {
          setCitaPendienteEdicion(citaDetalle);
          setCitaDetalle(null);
        }}
        onEliminar={() => {
          setCitaPendienteEdicion({ ...citaDetalle, accion: "eliminar" });
          setCitaDetalle(null);
        }}
      />

      <StatusConfirmModal
        item={citaPendienteEdicion}
        entityName={citaPendienteEdicion ? `la cita del ${citaPendienteEdicion.fecha_cita} a las ${citaPendienteEdicion.hora_cita}` : ""}
        isActive={citaPendienteEdicion?.accion === "eliminar"}
        title={citaPendienteEdicion?.accion === "eliminar" ? "Eliminar cita" : "Editar cita"}
        actionText={citaPendienteEdicion?.accion === "eliminar" ? "eliminar" : "editar"}
        actionLabel={citaPendienteEdicion?.accion === "eliminar" ? "Eliminar cita" : "Editar cita"}
        onCancel={() => setCitaPendienteEdicion(null)}
        onConfirm={() => {
          if (citaPendienteEdicion.accion === "eliminar") eliminarCita(citaPendienteEdicion);
          else abrirEdicion(citaPendienteEdicion);
          setCitaPendienteEdicion(null);
        }}
      />
    </div>
  );
}
