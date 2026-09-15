import { Mail, Phone, Power, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { estadoConfig } from "../services/proveedoresData";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function ProveedoresTable({ proveedores, onToggleEstado, onVerDetalles, onEditar, onEliminar }) {
  const [pendingProveedor, setPendingProveedor] = useState(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Empresa</th>
            <th className="pb-3 font-medium">Cliente</th>
            <th className="pb-3 font-medium">NIT</th>
            <th className="pb-3 font-medium">Contacto</th>
            <th className="pb-3 font-medium">Dirección</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {proveedores.length === 0 ? (
            <tr><td colSpan={7} className="py-10 text-center text-muted-foreground">No se encontraron proveedores</td></tr>
          ) : proveedores.map((p) => (
            <tr key={p.id_proveedor} onClick={() => onVerDetalles(p)} className="cursor-pointer hover:bg-accent/50 transition-colors">
              <td className="py-4">
                <p className="font-medium">{p.nombre_empresa}</p>
                <p className="text-sm text-muted-foreground">NIT: {p.nit}</p>
              </td>
              <td className="py-4">
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-muted-foreground" /><span>{p.email}</span></div>
                  <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground" /><span>{p.telefono}</span></div>
                </div>
              </td>
              <td className="py-4 text-sm">{p.nombre_cliente}</td>
              <td className="py-4 text-sm">{p.nit}</td>
              <td className="py-4 text-sm">{p.direccion}</td>
              <td className="py-4"><span className={`px-3 py-1 rounded-full text-sm ${estadoConfig[p.estado].cls}`}>{estadoConfig[p.estado].label}</span></td>
              <td className="py-4">
                <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                  <button
                    onClick={() => setPendingProveedor(p)}
                    className={`p-2 rounded-lg transition-colors ${p.estado === "activo" ? "hover:bg-destructive/10 text-destructive" : "hover:bg-success/10 text-success"}`}
                    title={p.estado === "activo" ? "Desactivar" : "Activar"}
                  >
                    <Power className="w-4 h-4" />
                  </button>
                  <button onClick={() => onVerDetalles(p)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles"><Eye className="w-4 h-4" /></button>
                  <button onClick={() => onEditar(p)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => onEliminar(p)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <StatusConfirmModal
        item={pendingProveedor}
        entityName={pendingProveedor?.nombre_empresa}
        isActive={pendingProveedor?.estado === "activo"}
        onCancel={() => setPendingProveedor(null)}
        onConfirm={() => {
          onToggleEstado(pendingProveedor);
          setPendingProveedor(null);
        }}
      />
    </div>
  );
}
