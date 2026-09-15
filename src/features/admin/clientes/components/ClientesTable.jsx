import { MapPin, Phone, Power, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function ClientesTable({ clientes, onToggleEstado, onVerDetalles, onVerVehiculos, onEditar, onEliminar }) {
  const [pendingCliente, setPendingCliente] = useState(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Cliente</th>
            <th className="pb-3 font-medium">Contacto</th>
            <th className="pb-3 font-medium">Vehículos</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {clientes.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-10 text-center text-muted-foreground">No se encontraron clientes</td>
            </tr>
          ) : (
            clientes.map((cliente) => (
              <tr key={cliente.id} onClick={() => onVerDetalles(cliente)} className="cursor-pointer hover:bg-accent/50 transition-colors">
                <td className="py-4">
                  <div>
                    <p className="font-medium">{cliente.nombre}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{cliente.direccion}</span>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <div className="space-y-1 text-sm">
                    <span>{cliente.email}</span>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{cliente.telefono}</span>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <button
                    type="button"
                    onClick={(event) => { event.stopPropagation(); onVerVehiculos(cliente); }}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm hover:bg-primary/20 transition-colors"
                    title="Ver vehículos del cliente"
                  >
                    {cliente.vehiculos} vehículo{cliente.vehiculos !== 1 ? "s" : ""}
                  </button>
                </td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${cliente.estado === "activo" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                    {cliente.estado === "activo" ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td className="py-4">
                  <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                    <button
                      onClick={() => setPendingCliente(cliente)}
                      className={`p-2 rounded-lg transition-colors ${cliente.estado === "activo" ? "hover:bg-destructive/10 text-destructive" : "hover:bg-success/10 text-success"}`}
                      title={cliente.estado === "activo" ? "Desactivar" : "Activar"}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button onClick={() => onVerDetalles(cliente)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEditar(cliente)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEliminar(cliente)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <StatusConfirmModal
        item={pendingCliente}
        entityName={pendingCliente?.nombre}
        isActive={pendingCliente?.estado === "activo"}
        onCancel={() => setPendingCliente(null)}
        onConfirm={() => {
          onToggleEstado(pendingCliente);
          setPendingCliente(null);
        }}
      />
    </div>
  );
}
