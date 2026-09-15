import { estadoLabel, estadoClass, getServicioNombre, getVehiculoNombre, getUsuarioNombre } from "../services/agendamientoData";

export function UpcomingAppointmentsTable({ citas, onCitaClick }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h3 className="font-semibold mb-4">Próximas Citas</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border">
            <tr className="text-left">
              <th className="pb-3 font-medium">Fecha/Hora</th>
              <th className="pb-3 font-medium">Cliente</th>
              <th className="pb-3 font-medium">Vehículo</th>
              <th className="pb-3 font-medium">Servicio</th>
              <th className="pb-3 font-medium">Observaciones</th>
              <th className="pb-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {citas.map((cita) => (
              <tr key={cita.id} onClick={() => onCitaClick?.(cita)} className="cursor-pointer hover:bg-accent/50 transition-colors">
                <td className="py-3">
                  <div>
                    <p className="font-medium">{cita.fecha_cita}</p>
                    <p className="text-sm text-muted-foreground">{cita.hora_cita}</p>
                  </div>
                </td>
                <td className="py-3">{getUsuarioNombre(cita.id_usuario)}</td>
                <td className="py-3 text-sm">{getVehiculoNombre(cita.id_vehiculo)}</td>
                <td className="py-3">
                  <div className="space-y-1">
                    {(cita.servicios?.length ? cita.servicios : [{ id: cita.id_servicio }]).map((servicio) => (
                      <div key={servicio.id}>{servicio.nombre || getServicioNombre(servicio.id)}</div>
                    ))}
                  </div>
                </td>
                <td className="py-3 text-sm">{cita.observaciones || "-"}</td>
                <td className="py-3">
                  <span className={`px-3 py-1 rounded-full text-sm ${estadoClass[cita.estado]}`}>
                    {estadoLabel[cita.estado]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
