import { Clock, DollarSign, Power, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { getTipoVehiculoNombre } from "../services/serviciosData";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function ServiciosTable({ servicios, onToggleEstado, onVer, onEditar, onEliminar }) {
  const [pendingServicio, setPendingServicio] = useState(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Servicio</th>
            <th className="pb-3 font-medium">Tipo de Vehículo</th>
            <th className="pb-3 font-medium">Duración Estimada</th>
            <th className="pb-3 font-medium">Precio</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {servicios.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-10 text-center text-muted-foreground">No se encontraron servicios</td>
            </tr>
          ) : (
            servicios.map((s) => (
              <tr key={s.id} onClick={() => onVer(s)} className="cursor-pointer hover:bg-accent/50 transition-colors">
                <td className="py-4">
                  <div>
                    <p className="font-medium">{s.nombre}</p>
                    <p className="text-sm text-muted-foreground line-clamp-1">{s.descripcion}</p>
                  </div>
                </td>
                <td className="py-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium text-xs">
                    {getTipoVehiculoNombre(s.id_tipo_vehiculo)}
                  </span>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{s.duracion_estimada}</span>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-1 font-semibold text-primary">
                    <DollarSign className="w-4 h-4" />
                    <span>{s.precio}</span>
                  </div>
                </td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${s.estado === "activo" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                    {s.estado === "activo" ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td className="py-4">
                  <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                    <button
                      onClick={() => setPendingServicio(s)}
                      className={`p-2 rounded-lg transition-colors ${s.estado === "activo" ? "hover:bg-destructive/10 text-destructive" : "hover:bg-success/10 text-success"}`}
                      title={s.estado === "activo" ? "Desactivar" : "Activar"}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button onClick={() => onVer(s)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEditar(s)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEliminar(s.id)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar">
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
        item={pendingServicio}
        entityName={pendingServicio?.nombre}
        isActive={pendingServicio?.estado === "activo"}
        onCancel={() => setPendingServicio(null)}
        onConfirm={() => {
          onToggleEstado(pendingServicio.id);
          setPendingServicio(null);
        }}
      />
    </div>
  );
}
