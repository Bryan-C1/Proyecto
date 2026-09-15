import { Eye, Edit, Trash2 } from "lucide-react";
import { estadoLabel, estadoClass } from "../services/ordenesData";
import { citas, getUsuarioNombre, getVehiculoNombre } from "../../agendamiento/services/agendamientoData";
import { initialClientes } from "../../clientes/services/clientesData";
import { SearchableSelect } from "../../../../shared/ui/searchable-select";

export function OrdenesTable({ ordenes, onVerDetalles, onEditar, onEliminar, onCambiarEstado }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Cliente</th>
            <th className="pb-3 font-medium">Vehículo</th>
            <th className="pb-3 font-medium">Total</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {ordenes.length === 0 ? (
            <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">No se encontraron órdenes</td></tr>
          ) : ordenes.map((orden) => (
            <tr key={orden.id_orden_servicio} onClick={() => onVerDetalles(orden)} className="cursor-pointer hover:bg-accent/50 transition-colors">
              <td className="py-4" onClick={(event) => event.stopPropagation()}>
                {(() => {
                  const cita = citas.find((item) => item.id === orden.id_agendamiento);
                  const cliente = cita && initialClientes.find((item) => item.id === cita.id_usuario);
                  return (
                    <div>
                      <p className="font-medium">{cita ? getUsuarioNombre(cita.id_usuario) : "Sin cita"}</p>
                      {cliente?.telefono && <p className="text-sm text-muted-foreground">{cliente.telefono}</p>}
                    </div>
                  );
                })()}
              </td>
              <td className="py-4 text-sm">
                {citas.find((cita) => cita.id === orden.id_agendamiento) ? getVehiculoNombre(citas.find((cita) => cita.id === orden.id_agendamiento).id_vehiculo) : "-"}
              </td>
              <td className="py-4 font-semibold">${Number(orden.total).toFixed(2)}</td>
              <td className="py-4">
                <SearchableSelect
                  value={orden.estado}
                  onChange={(event) => onCambiarEstado(orden, event.target.value)}
                  searchable={false}
                  className={`rounded-full border-0 px-3 py-1 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ring ${estadoClass[orden.estado]}`}
                  aria-label={`Cambiar estado de la orden ${orden.id_orden_servicio}`}
                >
                  <option value="pendiente">{estadoLabel.pendiente}</option>
                  <option value="en_proceso">{estadoLabel.en_proceso}</option>
                  <option value="completada">{estadoLabel.completada}</option>
                  <option value="entregada">{estadoLabel.entregada}</option>
                </SearchableSelect>
              </td>
              <td className="py-4">
                <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                  <button
                    onClick={() => onVerDetalles(orden)}
                    className="p-2 hover:bg-accent rounded-lg transition-colors"
                    title="Ver detalles"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button onClick={() => onEditar(orden)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => onEliminar(orden)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
