import { Power, Eye, Edit, Trash2, ShieldOff } from "lucide-react";
import { useState } from "react";
import { contarPermisosActivos } from "../Services/rolesData";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function RolesTable({ roles, onToggleEstado, onVerDetalles, onEditar, onEliminar }) {
  const [pendingRole, setPendingRole] = useState(null);

  if (roles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-16 text-center border border-dashed border-border rounded-lg">
        <ShieldOff className="w-8 h-8 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">No hay roles registrados</p>
        <p className="text-xs text-muted-foreground">Crea el primer rol para empezar a asignar permisos.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Rol</th>
            <th className="pb-3 font-medium">Descripción</th>
            <th className="pb-3 font-medium">Permisos</th>
            <th className="pb-3 font-medium">Usuarios</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {roles.map((role) => (
            <tr key={role.id} onClick={() => onVerDetalles(role)} className="cursor-pointer hover:bg-accent/50 transition-colors">
              <td className="py-4 font-medium">{role.nombre}</td>
              <td className="py-4 text-sm text-muted-foreground max-w-xs truncate">{role.descripcion}</td>
              <td className="py-4">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {contarPermisosActivos(role.permisos)} permisos
                </span>
              </td>
              <td className="py-4 text-sm">{role.usuariosAsignados}</td>
              <td className="py-4">
                <span className={`px-3 py-1 rounded-full text-sm ${role.estado === "activo" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                  {role.estado === "activo" ? "Activo" : "Inactivo"}
                </span>
              </td>
              <td className="py-4">
                <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                  <button
                    onClick={() => setPendingRole(role)}
                    className={`p-2 rounded-lg transition-colors ${role.estado === "activo" ? "hover:bg-destructive/10 text-destructive" : "hover:bg-success/10 text-success"}`}
                    title={role.estado === "activo" ? "Desactivar" : "Activar"}
                  >
                    <Power className="w-4 h-4" />
                  </button>
                  <button onClick={() => onVerDetalles(role)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button onClick={() => onEditar(role)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => onEliminar(role)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <StatusConfirmModal
        item={pendingRole}
        entityName={pendingRole?.nombre}
        isActive={pendingRole?.estado === "activo"}
        onCancel={() => setPendingRole(null)}
        onConfirm={() => {
          onToggleEstado(pendingRole);
          setPendingRole(null);
        }}
      />
    </div>
  );
}
