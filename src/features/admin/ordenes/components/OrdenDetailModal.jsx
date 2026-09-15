import { initialServicios } from "../../servicios/services/serviciosData";
import { initialRepuestos } from "../../repuestos/services/repuestosData";
import { citas, getUsuarioNombre, getVehiculoNombre } from "../../agendamiento/services/agendamientoData";
import { initialClientes } from "../../clientes/services/clientesData";

export function OrdenDetailModal({ orden, onClose, onEditar }) {
  if (!orden) return null;
  const cita = citas.find((item) => item.id === orden.id_agendamiento);
  const cliente = cita && initialClientes.find((item) => item.id === cita.id_usuario);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card">
          <h2 className="text-xl font-semibold">Detalle de la orden</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            ✕
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-4">Información de la Orden</h3>
              <div className="space-y-2 text-sm">
                <div><span className="text-muted-foreground">Cliente:</span> <span className="font-medium">{cita ? getUsuarioNombre(cita.id_usuario) : "Sin cita"}</span></div>
                {cliente?.telefono && <div><span className="text-muted-foreground">Teléfono:</span> <span className="font-medium">{cliente.telefono}</span></div>}
                <div><span className="text-muted-foreground">Vehículo:</span> <span className="font-medium">{cita ? getVehiculoNombre(cita.id_vehiculo) : "-"}</span></div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Estado y Observación</h3>
              <div className="space-y-2 text-sm">
                <div><span className="text-muted-foreground">Estado:</span> <span className={`font-medium ${
                  orden.estado === "completada" ? "text-success" : "text-warning"
                }`}>{orden.estado}</span></div>
                <div><span className="text-muted-foreground">Observación:</span> <span className="font-medium">{orden.observacion || "-"}</span></div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Detalle de la Orden</h3>
            {(orden.detalles && orden.detalles.length > 0) ? (
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-accent/50">
                    <tr>
                      <th className="text-left p-3 font-medium">Tipo</th>
                      <th className="text-left p-3 font-medium">Detalle</th>
                      <th className="text-right p-3 font-medium">Precio</th>
                      <th className="text-right p-3 font-medium">Cantidad</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {orden.detalles.map((detalle) => (
                      <tr key={`${detalle.id_detalle_orden}-${detalle.id_repuesto}`}>
                        <td className="p-3">{detalle.id_servicio ? "Servicio" : "Repuesto"}</td>
                        <td className="p-3">{initialServicios.find((s) => s.id === detalle.id_servicio)?.nombre || initialRepuestos.find((r) => r.id_repuesto === detalle.id_repuesto)?.nombre || "—"}</td>
                        <td className="p-3 text-right">${Number(detalle.precio).toFixed(2)}</td>
                        <td className="p-3 text-right">{detalle.cantidad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="border border-border rounded-lg p-4 text-sm text-muted-foreground">No hay detalles registrados para esta orden.</div>
            )}
          </div>

          <div>
            <h3 className="font-semibold mb-4">Total de la Orden</h3>
            <div className="border border-border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-accent/50">
                  <tr>
                    <th className="text-left p-3 text-sm font-medium">Concepto</th>
                    <th className="text-right p-3 text-sm font-medium">Precio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="p-3">Orden de servicio</td>
                    <td className="p-3 text-right">${Number(orden.total).toFixed(2)}</td>
                  </tr>
                </tbody>
                <tfoot className="bg-accent/30 border-t-2 border-border">
                  <tr>
                    <td className="p-3 font-semibold">Total</td>
                    <td className="p-3 text-right font-semibold text-lg text-primary">${Number(orden.total).toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors">
              Imprimir Orden
            </button>
            <button onClick={() => onEditar(orden)} className="flex-1 px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
              Editar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
