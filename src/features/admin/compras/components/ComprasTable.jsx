import { Eye, Edit, Trash2 } from "lucide-react";
import { estadoConfig } from "../services/comprasData";
import { getProveedorNombre } from "../../proveedores/services/proveedoresData";

export function ComprasTable({ compras, onVerDetalles, onEditar, onEliminar }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Proveedor</th>
            <th className="pb-3 font-medium">Total</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {compras.length === 0 ? (
            <tr><td colSpan={4} className="py-10 text-center text-muted-foreground">No se encontraron compras</td></tr>
          ) : compras.map((c) => (
            <tr key={c.id_compra} onClick={() => onVerDetalles(c)} className="cursor-pointer hover:bg-accent/50 transition-colors">
              <td className="py-4">{c.id_proveedor ? getProveedorNombre(c.id_proveedor) : "—"}</td>
              <td className="py-4 font-semibold">${Number(c.total).toFixed(2)}</td>
              <td className="py-4"><span className={`px-3 py-1 rounded-full text-sm ${estadoConfig[c.estado].cls}`}>{estadoConfig[c.estado].label}</span></td>
              <td className="py-4">
                <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                  <button onClick={() => onVerDetalles(c)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles"><Eye className="w-4 h-4" /></button>
                  <button onClick={() => onEditar(c)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => onEliminar(c)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
