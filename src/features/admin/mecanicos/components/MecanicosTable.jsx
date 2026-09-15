import { Mail, Phone, Power, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { estadoConfig } from "../services/mecanicosData";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function MecanicosTable({ mecanicos, onToggleEstado, onVerDetalles, onEditar, onEliminar }) {
  const [pendingMecanico, setPendingMecanico] = useState(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Mecánico</th>
            <th className="pb-3 font-medium">Contacto</th>
            <th className="pb-3 font-medium">Especialidad</th>
            <th className="pb-3 font-medium">Turno</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {mecanicos.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-10 text-center text-muted-foreground">No se encontraron mecánicos</td>
            </tr>
          ) : (
            mecanicos.map((m) => (
              <tr key={m.id} onClick={() => onVerDetalles(m)} className="cursor-pointer hover:bg-accent/50 transition-colors">
                <td className="py-4">
                  <div>
                    <p className="font-medium">{m.nombre}</p>
                  </div>
                </td>
                <td className="py-4">
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span>{m.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{m.telefono}</span>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">{m.especialidad}</span>
                </td>
                <td className="py-4 text-sm">{m.turno}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${estadoConfig[m.estado].cls}`}>
                    {estadoConfig[m.estado].label}
                  </span>
                </td>
                <td className="py-4">
                  <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                    <button
                      onClick={() => setPendingMecanico(m)}
                      className={`p-2 rounded-lg transition-colors ${
                        m.estado === "activo"
                          ? "hover:bg-destructive/10 text-destructive"
                          : "hover:bg-success/10 text-success"
                      }`}
                      title={m.estado === "activo" ? "Desactivar" : "Activar"}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button onClick={() => onVerDetalles(m)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEditar(m)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEliminar(m)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar">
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
        item={pendingMecanico}
        entityName={pendingMecanico?.nombre}
        isActive={pendingMecanico?.estado === "activo"}
        onCancel={() => setPendingMecanico(null)}
        onConfirm={() => {
          onToggleEstado(pendingMecanico);
          setPendingMecanico(null);
        }}
      />
    </div>
  );
}
