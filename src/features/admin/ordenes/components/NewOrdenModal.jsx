import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { reportInvalidField } from "../../../../shared/utils/inputValidation";
import { SearchableSelect } from "../../../../shared/ui/searchable-select";
import { getServiciosDisponibles, guardarServicio } from "../../servicios/services/serviciosData";
import { initialRepuestos } from "../../repuestos/services/repuestosData";
import { getUsuarioNombre, getVehiculo, getVehiculoNombre, getServicioNombre } from "../../agendamiento/services/agendamientoData";
import { initialClientes } from "../../clientes/services/clientesData";

const emptyForm = { id_agendamiento: "", estado: "pendiente", total: 0, observacion: "", detalles: [] };
const emptyDetalle = { id_detalle_orden: "", id_servicio: "", id_repuesto: "", precio: 0, cantidad: 1 };

export function NewOrdenModal({ open, onClose, onSave, initialData, agendamientos, title = "Nueva Orden de Servicio" }) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [detalleActual, setDetalleActual] = useState(emptyDetalle);
  const [citaSeleccionada, setCitaSeleccionada] = useState(null);
  const [serviciosDisponibles, setServiciosDisponibles] = useState(getServiciosDisponibles);
  const [mostrarCrearServicio, setMostrarCrearServicio] = useState(false);
  const [servicioNuevo, setServicioNuevo] = useState({ nombre: "", descripcion: "", precio: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setForm(initialData || emptyForm);
      setDetalleActual(emptyDetalle);
      setCitaSeleccionada(null);
      setMostrarCrearServicio(false);
      setServicioNuevo({ nombre: "", descripcion: "", precio: "" });
    }
  }, [open, initialData]);

  const field = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSeleccionarCita = (event) => {
    const idCita = event.target.value;
    const cita = agendamientos.find((item) => String(item.id) === idCita);
    setForm((current) => ({ ...current, id_agendamiento: idCita }));
    setCitaSeleccionada(cita || null);
  };

  const handleAgregarDetalle = (tipo) => {
    const idSeleccionado = tipo === "servicio" ? detalleActual.id_servicio : detalleActual.id_repuesto;
    const servicio = tipo === "servicio" && serviciosDisponibles.find((item) => item.id === Number(idSeleccionado));
    const repuesto = tipo === "repuesto" && initialRepuestos.find((item) => item.id_repuesto === Number(idSeleccionado));
    const precio = tipo === "servicio" ? servicio?.precio : repuesto?.precio_unitario;
    if (!idSeleccionado || Number(precio) <= 0 || Number(detalleActual.cantidad) <= 0) return;

    const nextDetalle = {
      ...detalleActual,
      id_detalle_orden: detalleActual.id_detalle_orden || (Math.max(0, ...(form.detalles || []).map((detalle) => Number(detalle.id_detalle_orden))) + 1),
      id_servicio: tipo === "servicio" ? Number(detalleActual.id_servicio) : "",
      id_repuesto: tipo === "repuesto" ? Number(detalleActual.id_repuesto) : "",
      precio: Number(precio),
      cantidad: Number(detalleActual.cantidad),
    };

    setForm((current) => ({
      ...current,
      detalles: [...(current.detalles || []), nextDetalle],
    }));
    setDetalleActual(emptyDetalle);
  };

  const handleQuitarDetalle = (idDetalle) => {
    setForm((current) => ({
      ...current,
      detalles: (current.detalles || []).filter((detalle) => detalle.id_detalle_orden !== idDetalle),
    }));
  };

  const handleCrearServicio = () => {
    if (!servicioNuevo.nombre.trim() || Number(servicioNuevo.precio) <= 0) return;
    const nuevoServicio = {
      id: Date.now(),
      nombre: servicioNuevo.nombre.trim(),
      descripcion: servicioNuevo.descripcion.trim(),
      precio: Number(servicioNuevo.precio),
      duracion_estimada: "",
      estado: "activo",
      id_tipo_vehiculo: 1,
    };
    guardarServicio(nuevoServicio);
    setServiciosDisponibles((current) => [...current, nuevoServicio]);
    setDetalleActual((current) => ({ ...current, id_servicio: String(nuevoServicio.id), id_repuesto: "", cantidad: 1 }));
    setServicioNuevo({ nombre: "", descripcion: "", precio: "" });
    setMostrarCrearServicio(false);
  };

  if (!open) return null;

  const totalDetalles = (form.detalles || []).reduce((total, detalle) => total + Number(detalle.precio) * Number(detalle.cantidad), 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            ✕
          </button>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(15rem,0.34fr)_minmax(0,1fr)] gap-6">
            <div className="flex flex-col space-y-4">
              <h3 className="text-base font-semibold">Datos de la orden</h3>
              <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">¿Tiene cita?</label>
                <button type="button" onClick={() => navigate("/agendamiento")} className="text-sm text-primary hover:text-secondary transition-colors">
                  Agendar cita
                </button>
              </div>
              <div className="flex gap-2 max-w-md">
                <button type="button" onClick={() => setForm((current) => ({ ...current, tieneCita: true }))} className={`flex-1 rounded-lg border px-4 py-2 ${form.tieneCita ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-accent"}`}>Sí</button>
                <button type="button" onClick={() => setForm((current) => ({ ...current, tieneCita: false, id_agendamiento: "" }))} className={`flex-1 rounded-lg border px-4 py-2 ${form.tieneCita === false ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-accent"}`}>No</button>
              </div>
              {form.tieneCita && (
                <SearchableSelect value={form.id_agendamiento} onChange={handleSeleccionarCita} className="mt-2 w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Selecciona un agendamiento</option>
                  {agendamientos.map((cita) => (
                    <option key={cita.id} value={cita.id}>#{cita.id} · {getUsuarioNombre(cita.id_usuario)} · {getVehiculoNombre(cita.id_vehiculo)}</option>
                  ))}
                </SearchableSelect>
              )}
              </div>

              <div className="order-3">
                <label className="block text-sm font-medium mb-2">Estado</label>
                <SearchableSelect value={form.estado} onChange={field("estado")} searchable={false} className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="pendiente">Pendiente</option>
                  <option value="en_proceso">En proceso</option>
                  <option value="completada">Completada</option>
                  <option value="entregada">Entregada</option>
                </SearchableSelect>
              </div>

              <div className="order-4">
                <label className="block text-sm font-medium mb-2">Observación</label>
                <textarea value={form.observacion} onChange={field("observacion")} className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring resize-none" rows={3}></textarea>
              </div>

            </div>

          <div className="border border-border rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">Agregar conceptos</h3>
                <span className="text-xs text-muted-foreground">{form.detalles?.length || 0} elementos</span>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Servicio</label>
                <button type="button" onClick={() => setMostrarCrearServicio(true)} className="text-sm text-primary hover:text-secondary transition-colors">
                  Crear servicio
                </button>
              </div>
              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                <SearchableSelect value={detalleActual.id_servicio} onChange={(event) => setDetalleActual((current) => ({ ...current, id_servicio: event.target.value, id_repuesto: "" }))} className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Seleccionar servicio</option>
                  {serviciosDisponibles.map((servicio) => <option key={servicio.id} value={servicio.id}>{servicio.nombre}</option>)}
                </SearchableSelect>
                <input aria-label="Cantidad del servicio" type="number" min="1" step="1" placeholder="Cant." value={detalleActual.id_servicio ? detalleActual.cantidad : ""} onChange={(event) => setDetalleActual((current) => ({ ...current, cantidad: event.target.value === "" ? "" : Number(event.target.value) }))} className="w-24 px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
                <button type="button" onClick={() => handleAgregarDetalle("servicio")} disabled={!detalleActual.id_servicio} className="shrink-0 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Agregar
                </button>
              </div>
            </div>
            <div className="border-t border-border pt-4">
              <label className="block text-sm font-medium mb-2">Repuesto</label>
              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                <SearchableSelect value={detalleActual.id_repuesto} onChange={(event) => setDetalleActual((current) => ({ ...current, id_repuesto: event.target.value, id_servicio: "" }))} className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Seleccionar repuesto</option>
                  {initialRepuestos.map((repuesto) => <option key={repuesto.id_repuesto} value={repuesto.id_repuesto}>{repuesto.nombre}</option>)}
                </SearchableSelect>
                <input aria-label="Cantidad del repuesto" type="number" min="1" step="1" placeholder="Cant." value={detalleActual.id_repuesto ? detalleActual.cantidad : ""} onChange={(event) => setDetalleActual((current) => ({ ...current, cantidad: event.target.value === "" ? "" : Number(event.target.value) }))} className="w-24 px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
                <button type="button" onClick={() => handleAgregarDetalle("repuesto")} disabled={!detalleActual.id_repuesto} className="shrink-0 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Agregar
                </button>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <h3 className="text-base font-semibold">Elementos agregados</h3>
            </div>

            {form.detalles && form.detalles.length > 0 && (
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-accent/50">
                    <tr className="text-left">
                      <th className="px-3 py-2 font-medium">Nombre</th>
                      <th className="px-3 py-2 font-medium">Descripción</th>
                      <th className="px-3 py-2 font-medium">Precio</th>
                      <th className="px-3 py-2 font-medium">Cantidad</th>
                      <th className="px-3 py-2 font-medium text-right">Quitar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {form.detalles.map((detalle) => (
                      <tr key={`${detalle.id_detalle_orden}-${detalle.id_repuesto}`}>
                        <td className="px-3 py-2">{serviciosDisponibles.find((s) => s.id === detalle.id_servicio)?.nombre || initialRepuestos.find((r) => r.id_repuesto === detalle.id_repuesto)?.nombre || "—"}</td>
                        <td className="px-3 py-2">{serviciosDisponibles.find((s) => s.id === detalle.id_servicio)?.descripcion || initialRepuestos.find((r) => r.id_repuesto === detalle.id_repuesto)?.descripcion || "—"}</td>
                        <td className="px-3 py-2">${Number(detalle.precio).toFixed(2)}</td>
                        <td className="px-3 py-2">{detalle.cantidad}</td>
                        <td className="px-3 py-2 text-right">
                          <button type="button" onClick={() => handleQuitarDetalle(detalle.id_detalle_orden)} className="px-2 py-1 text-destructive hover:bg-destructive/10 rounded-md">Quitar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-accent/30 border-t-2 border-border">
                    <tr>
                      <td colSpan="4" className="px-3 py-3 text-right font-semibold">Total de la compra</td>
                      <td className="px-3 py-3 text-right font-semibold text-primary">${totalDetalles.toFixed(2)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
          </div>
        </div>
        <div className="p-6 border-t border-border flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
            Cancelar
          </button>
          <button onClick={() => reportInvalidField() && onSave({ ...form, total: totalDetalles })} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors">
            {initialData ? "Guardar Cambios" : "Crear Orden"}
          </button>
        </div>
      </div>

      {mostrarCrearServicio && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <div className="bg-card border border-border rounded-lg max-w-md w-full shadow-xl">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-semibold">Crear servicio</h2>
              <button type="button" onClick={() => setMostrarCrearServicio(false)} className="text-muted-foreground hover:text-foreground" aria-label="Cerrar crear servicio">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nombre del servicio *</label>
                <input type="text" value={servicioNuevo.nombre} onChange={(event) => setServicioNuevo((current) => ({ ...current, nombre: event.target.value }))} required className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Descripción</label>
                <textarea value={servicioNuevo.descripcion} onChange={(event) => setServicioNuevo((current) => ({ ...current, descripcion: event.target.value }))} rows={3} className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Precio *</label>
                <input type="number" min="0.01" step="0.01" value={servicioNuevo.precio} onChange={(event) => setServicioNuevo((current) => ({ ...current, precio: event.target.value }))} required className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
            </div>
            <div className="p-6 border-t border-border flex justify-end gap-3">
              <button type="button" onClick={() => setMostrarCrearServicio(false)} className="px-5 py-2 border border-border rounded-lg hover:bg-accent transition-colors">Cancelar</button>
              <button type="button" onClick={handleCrearServicio} disabled={!servicioNuevo.nombre.trim() || Number(servicioNuevo.precio) <= 0} className="px-5 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Guardar servicio</button>
            </div>
          </div>
        </div>
      )}

      {citaSeleccionada && (() => {
        const cliente = initialClientes.find((item) => item.id === Number(citaSeleccionada.id_usuario));
        const vehiculo = getVehiculo(citaSeleccionada.id_vehiculo);

        return (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-card shadow-xl">
              <div className="flex items-center justify-between border-b border-border p-6">
                <div>
                  <h2 className="text-xl font-semibold">Datos de la cita</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Información del cliente y la cita seleccionada</p>
                </div>
                <button onClick={() => setCitaSeleccionada(null)} className="text-muted-foreground hover:text-foreground" aria-label="Cerrar datos de la cita">
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-semibold">Cliente</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-muted-foreground">Nombre:</span> <strong>{getUsuarioNombre(citaSeleccionada.id_usuario)}</strong></div>
                    <div><span className="text-muted-foreground">Documento:</span> <strong>{cliente?.cedula || "-"}</strong></div>
                    <div><span className="text-muted-foreground">Teléfono:</span> <strong>{cliente?.telefono || "-"}</strong></div>
                    <div><span className="text-muted-foreground">Dirección:</span> <strong>{cliente?.direccion || "-"}</strong></div>
                  </div>
                </div>
                <div>
                  <h3 className="mb-3 font-semibold">Cita</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-muted-foreground">Número:</span> <strong>#{citaSeleccionada.id}</strong></div>
                    <div><span className="text-muted-foreground">Hora:</span> <strong>{citaSeleccionada.hora_cita}</strong></div>
                    <div><span className="text-muted-foreground">Estado:</span> <strong>{citaSeleccionada.estado}</strong></div>
                    <div><span className="text-muted-foreground">Servicio solicitado:</span> <strong>{getServicioNombre(citaSeleccionada.id_servicio)}</strong></div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="mb-3 font-semibold">Vehículo</h3>
                  <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                    <div><span className="text-muted-foreground">Vehículo:</span> <strong>{vehiculo?.nombre || getVehiculoNombre(citaSeleccionada.id_vehiculo)}</strong></div>
                    <div><span className="text-muted-foreground">Placa:</span> <strong>{vehiculo?.placa || "-"}</strong></div>
                    <div><span className="text-muted-foreground">Estado:</span> <strong>{vehiculo?.estado || "-"}</strong></div>
                    <div><span className="text-muted-foreground">Saldo a deber:</span> <strong>{vehiculo?.saldo_a_deber != null ? `$${Number(vehiculo.saldo_a_deber).toFixed(2)}` : "-"}</strong></div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="mb-2 font-semibold">Observaciones</h3>
                  <p className="rounded-lg border border-border bg-accent/30 p-3 text-sm text-muted-foreground">{citaSeleccionada.observaciones || "Sin observaciones"}</p>
                </div>
              </div>
              <div className="flex justify-end border-t border-border p-6">
                <button onClick={() => setCitaSeleccionada(null)} className="rounded-lg bg-primary px-6 py-2 text-primary-foreground transition-colors hover:bg-secondary">
                  Continuar con la orden
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
