import { Eye, Edit, Trash2 } from "lucide-react";
import { estadoConfig, getMetodoPagoNombre } from "../services/ventasData";
import { getUsuarioNombre } from "../../vehiculos/services/vehiculosData";

export function VentasTable({ ventas, onVerDetalles, onEditar, onEliminar }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Usuario</th>
            <th className="pb-3 font-medium">Orden de Servicio</th>
            <th className="pb-3 font-medium">Método</th>
            <th className="pb-3 font-medium">Total</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {ventas.length === 0 ? (
            <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No se encontraron ventas</td></tr>
          ) : ventas.map((v) => (
            <tr key={v.id_venta} onClick={() => onVerDetalles(v)} className="cursor-pointer hover:bg-accent/50 transition-colors">
              <td className="py-4">{getUsuarioNombre(v.id_usuario)}</td>
              <td className="py-4">{v.id_orden_servicio}</td>
              <td className="py-4"><span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">{getMetodoPagoNombre(v.id_metodo_pago)}</span></td>
              <td className="py-4 font-semibold">${Number(v.total).toFixed(2)}</td>
              <td className="py-4"><span className={`px-3 py-1 rounded-full text-sm ${estadoConfig[v.estado].cls}`}>{estadoConfig[v.estado].label}</span></td>
              <td className="py-4">
                <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                  <button onClick={() => onVerDetalles(v)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles"><Eye className="w-4 h-4" /></button>
                  <button onClick={() => onEditar(v)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => onEliminar(v)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
