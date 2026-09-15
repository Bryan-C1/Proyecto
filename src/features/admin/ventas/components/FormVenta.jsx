import { useState } from "react";
import { Trash2 } from "lucide-react";
import { metodosPago } from "../services/ventasData";
import { initialRepuestos } from "../../repuestos/services/repuestosData";
import { getCitasGuardadas, getServicioNombre, getUsuarioNombre, getVehiculoNombre, usuarios, vehiculos } from "../../agendamiento/services/agendamientoData";
import { getServiciosDisponibles } from "../../servicios/services/serviciosData";
import { SearchableSelect } from "../../../../shared/ui/searchable-select";

const inputCls = "w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring";

export function FormVenta({ formData, setFormData }) {
  const [repuestoActual, setRepuestoActual] = useState("");
  const [cantidadActual, setCantidadActual] = useState(1);
  const [servicioActual, setServicioActual] = useState("");

  const field = (key) => (e) =>
    setFormData((prev) => ({
      ...prev,
      [key]: ["id_detalle_venta", "id_venta", "id_usuario", "id_metodo_pago", "total"].includes(key)
        ? Number(e.target.value)
        : e.target.value,
    }));

  const items = formData.items || [];
  const totalItems = items.reduce((total, item) => total + Number(item.subtotal || 0), 0);
  const citasDisponibles = getCitasGuardadas();
  const serviciosDisponibles = getServiciosDisponibles();
  const tieneCita = formData.tieneCita !== false;

  const handleCitaChange = (event) => {
    const idCita = event.target.value;
    const cita = citasDisponibles.find((item) => String(item.id) === String(idCita));
    if (!cita) {
      setFormData((prev) => ({ ...prev, id_cita: "", items: [] }));
      return;
    }

    const serviciosDeCita = cita.servicios?.length
      ? cita.servicios
      : cita.id_servicio
        ? [{ id: cita.id_servicio }]
        : [];
    const itemsDeCita = serviciosDeCita.map((servicio, index) => {
      const servicioCompleto = serviciosDisponibles.find((item) => item.id === Number(servicio.id));
      const precioUnitario = Number(servicioCompleto?.precio || 0);
      return {
        id_detalle_venta: Date.now() + index,
        id_venta: Number(formData.id_venta || 1),
        id_servicio: Number(servicio.id),
        nombre: servicioCompleto?.nombre || getServicioNombre(servicio.id),
        cantidad: 1,
        precio_unitario: precioUnitario,
        subtotal: precioUnitario,
        tipo: "servicio",
      };

      const handleTieneCitaChange = (tieneCita) => {
        setFormData((prev) => ({
          ...prev,
          tieneCita,
          id_cita: tieneCita ? prev.id_cita : "",
          cita_estado: tieneCita ? prev.cita_estado : "programada",
        }));
      };
    });

    setFormData((prev) => ({
      ...prev,
      id_cita: Number(cita.id),
      id_usuario: Number(cita.id_usuario),
      items: itemsDeCita,
    }));
  };

  const handleAgregarItem = () => {
    if (!repuestoActual || cantidadActual <= 0) return;
    const repuesto = initialRepuestos.find((r) => String(r.id_repuesto) === String(repuestoActual));
    if (!repuesto) return;
    if (items.some((it) => it.id_repuesto === repuesto.id_repuesto)) return;

    const cantidad = Number(cantidadActual);
    const precioUnitario = Number(repuesto.precio_unitario);
    const subtotal = cantidad * precioUnitario;

    setFormData((prev) => ({
      ...prev,
      items: [
        ...(prev.items || []),
        {
          id_detalle_venta: Date.now(),
          id_venta: Number(prev.id_venta || 1),
          id_repuesto: repuesto.id_repuesto,
          nombre: repuesto.nombre,
          cantidad,
          precio_unitario: precioUnitario,
          subtotal,
        },
      ],
    }));
    setRepuestoActual("");
    setCantidadActual(1);
  };

  const handleAgregarServicio = () => {
    if (!servicioActual || cantidadActual <= 0) return;
    const servicio = serviciosDisponibles.find((item) => String(item.id) === String(servicioActual));
    if (!servicio || items.some((item) => item.id_servicio === servicio.id)) return;

    const cantidad = Number(cantidadActual);
    const precioUnitario = Number(servicio.precio || 0);
    setFormData((prev) => ({
      ...prev,
      items: [
        ...(prev.items || []),
        {
          id_detalle_venta: Date.now(),
          id_venta: Number(prev.id_venta || 1),
          id_servicio: servicio.id,
          nombre: servicio.nombre,
          cantidad,
          precio_unitario: precioUnitario,
          subtotal: cantidad * precioUnitario,
          tipo: "servicio",
        },
      ],
    }));
    setServicioActual("");
    setCantidadActual(1);
  };

  const handleQuitarItem = (item) => {
    setFormData((prev) => ({
      ...prev,
      items: (prev.items || []).filter((current) =>
        item.tipo === "servicio"
          ? current.id_servicio !== item.id_servicio
          : current.id_repuesto !== item.id_repuesto
      ),
    }));
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(15rem,0.7fr)_minmax(0,1.5fr)]">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">¿Tiene cita?</label>
          <div className="flex gap-2">
            <button type="button" onClick={() => handleTieneCitaChange(true)} aria-pressed={tieneCita} className={`flex-1 rounded-lg border px-4 py-2 ${tieneCita ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-accent"}`}>Sí</button>
            <button type="button" onClick={() => handleTieneCitaChange(false)} aria-pressed={!tieneCita} className={`flex-1 rounded-lg border px-4 py-2 ${!tieneCita ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-accent"}`}>No</button>
          </div>
        </div>
        {tieneCita && (
          <div>
            <label className="block text-sm font-medium mb-2">Cita *</label>
            <SearchableSelect value={formData.id_cita ?? ""} onChange={handleCitaChange} required className={inputCls}>
              <option value="">Seleccionar cita</option>
              {citasDisponibles.map((cita) => (
                <option key={cita.id} value={cita.id}>
                  Cita #{cita.id} · {getUsuarioNombre(cita.id_usuario)} · {getVehiculoNombre(cita.id_vehiculo)} · {cita.fecha_cita}
                </option>
              ))}
            </SearchableSelect>
          </div>
        )}
        <div><label className="block text-sm font-medium mb-2">Cliente *</label>
          <SearchableSelect value={formData.id_usuario} onChange={field("id_usuario")} required className={inputCls}>
            <option value="">Seleccionar usuario</option>
            {usuarios.map((usuario) => <option key={usuario.id} value={usuario.id}>{usuario.nombre}</option>)}
          </SearchableSelect>
        </div>
        {!tieneCita && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">Vehículo *</label>
              <SearchableSelect value={formData.cita_id_vehiculo ?? ""} onChange={(event) => setFormData((prev) => ({ ...prev, cita_id_vehiculo: event.target.value }))} required className={inputCls}>
                <option value="">Seleccionar vehículo</option>
                {vehiculos.filter((vehiculo) => String(vehiculo.id_usuario) === String(formData.id_usuario)).map((vehiculo) => (
                  <option key={vehiculo.id} value={vehiculo.id}>{vehiculo.nombre}</option>
                ))}
              </SearchableSelect>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Fecha de la cita *</label>
              <input type="date" value={formData.cita_fecha ?? ""} onChange={(event) => setFormData((prev) => ({ ...prev, cita_fecha: event.target.value }))} required className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hora de la cita *</label>
              <input type="time" value={formData.cita_hora ?? ""} onChange={(event) => setFormData((prev) => ({ ...prev, cita_hora: event.target.value }))} required className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Observaciones</label>
              <textarea value={formData.cita_observaciones ?? ""} onChange={(event) => setFormData((prev) => ({ ...prev, cita_observaciones: event.target.value }))} rows={3} className={`${inputCls} resize-none`} />
            </div>
          </>
        )}
        <div><label className="block text-sm font-medium mb-2">Método de Pago</label>
          <SearchableSelect value={formData.id_metodo_pago} onChange={field("id_metodo_pago")} className={inputCls}>
            {metodosPago.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
          </SearchableSelect>
        </div>
        <div><label className="block text-sm font-medium mb-2">Estado</label>
          <SearchableSelect value={formData.estado} onChange={field("estado")} searchable={false} className={inputCls}>
            <option value="pendiente">Pendiente</option>
            <option value="pagada">Pagada</option>
            <option value="credito">A Crédito</option>
            <option value="cancelada">Cancelada</option>
          </SearchableSelect>
        </div>
      </div>

      <div className="min-w-0 rounded-lg border border-border p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-base font-semibold">Agregar conceptos</h3>
          <span className="text-xs text-muted-foreground">{items.length} concepto{items.length !== 1 ? "s" : ""}</span>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Servicio</label>
          <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
            <SearchableSelect
              value={servicioActual}
              onChange={(e) => setServicioActual(e.target.value)}
              className={`${inputCls} min-w-0`}
            >
              <option value="">Seleccionar servicio</option>
              {serviciosDisponibles
                .filter((servicio) => !items.some((item) => item.id_servicio === servicio.id))
                .map((servicio) => <option key={servicio.id} value={servicio.id}>{servicio.nombre}</option>)}
            </SearchableSelect>
            <input
              type="number"
              min={1}
              step="1"
              value={cantidadActual}
              onChange={(e) => setCantidadActual(e.target.value)}
              className={`${inputCls} w-24`}
              placeholder="Cant."
              aria-label="Cantidad de servicios"
            />
            <button
              type="button"
              onClick={handleAgregarServicio}
              disabled={!servicioActual}
              className="shrink-0 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Agregar
            </button>
          </div>
        </div>
        <div className="mb-4 border-t border-border pt-4">
          <label className="block text-sm font-medium mb-2">Repuesto</label>
        <div className="mb-4 grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
          <SearchableSelect value={repuestoActual} onChange={(e) => setRepuestoActual(e.target.value)} className={`${inputCls} min-w-0`}>
            <option value="">Seleccionar repuesto</option>
            {initialRepuestos
              .filter((r) => !items.some((it) => it.id_repuesto === r.id_repuesto))
              .map((r) => <option key={r.id_repuesto} value={r.id_repuesto}>{r.nombre}</option>)}
          </SearchableSelect>
          <input
            type="number"
            min={1}
            step="1"
            value={cantidadActual}
            onChange={(e) => setCantidadActual(e.target.value)}
            className={`${inputCls} w-24`}
            placeholder="Cant."
            aria-label="Cantidad de repuestos"
          />
          <button
            type="button"
            onClick={handleAgregarItem}
            disabled={!repuestoActual}
            className="shrink-0 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Agregar
          </button>
        </div>
        </div>

        {items.length > 0 && (
          <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-accent/50">
                <tr className="text-left">
                  <th className="px-3 py-2 font-medium">Concepto</th>
                  <th className="px-3 py-2 font-medium">Cantidad</th>
                  <th className="px-3 py-2 font-medium">Precio Unit.</th>
                  <th className="px-3 py-2 font-medium text-right">Subtotal</th>
                  <th className="px-3 py-2 font-medium text-right">Quitar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((it) => (
                  <tr key={`${it.id_detalle_venta}-${it.id_repuesto}`}>
                    <td className="px-3 py-2">{it.nombre}</td>
                    <td className="px-3 py-2">{it.cantidad}</td>
                    <td className="px-3 py-2">${Number(it.precio_unitario).toFixed(2)}</td>
                    <td className="px-3 py-2 text-right">${Number(it.subtotal || 0).toFixed(2)}</td>
                    <td className="px-3 py-2 text-right">
                      <button type="button" onClick={() => handleQuitarItem(it)} className="p-1 hover:bg-destructive/10 text-destructive rounded-md transition-colors" aria-label={`Quitar ${it.nombre}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t-2 border-border bg-accent/30">
                <tr>
                  <td colSpan={3} className="px-3 py-2 text-right font-semibold">Total</td>
                  <td className="px-3 py-2 text-right font-semibold text-primary">${totalItems.toFixed(2)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
