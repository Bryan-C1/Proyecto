import { Power, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { estadoLabel, estadoClass, getUsuarioNombre, getMarcaNombre, getModeloNombre, getTipoVehiculoNombre } from "../services/vehiculosData";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function VehiculosTable({ vehiculos, onToggleEstado, onVer, onEditar, onEliminar }) {
  const [pendingVehiculo, setPendingVehiculo] = useState(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Placa</th>
            <th className="pb-3 font-medium">Usuario</th>
            <th className="pb-3 font-medium">Marca / Modelo</th>
            <th className="pb-3 font-medium">Año</th>
            <th className="pb-3 font-medium">Tipo de Vehículo</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {vehiculos.length === 0 ? (
            <tr>
              <td colSpan={7} className="py-10 text-center text-muted-foreground">No se encontraron vehículos</td>
            </tr>
          ) : (
            vehiculos.map((v) => (
              <tr key={v.id} onClick={() => onVer(v)} className="cursor-pointer hover:bg-accent/50 transition-colors">
                <td className="py-4 font-medium">{v.placa}</td>
                <td className="py-4 text-sm">{getUsuarioNombre(v.id_usuario)}</td>
                <td className="py-4 text-sm">{getMarcaNombre(v.id_marca)} / {getModeloNombre(v.id_modelo)}</td>
                <td className="py-4 text-sm">{v.año}</td>
                <td className="py-4 text-sm">{getTipoVehiculoNombre(v.id_tipo_vehiculo)}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${estadoClass[v.estado]}`}>
                    {estadoLabel[v.estado]}
                  </span>
                </td>
                <td className="py-4">
                  <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                    <button
                      onClick={() => setPendingVehiculo(v)}
                      className={`p-2 rounded-lg transition-colors ${v.estado === "inactivo" ? "hover:bg-success/10 text-success" : "hover:bg-destructive/10 text-destructive"}`}
                      title={v.estado === "inactivo" ? "Activar" : "Desactivar"}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button onClick={() => onVer(v)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Ver detalles">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEditar(v)} className="p-2 hover:bg-accent rounded-lg transition-colors" title="Editar">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => onEliminar(v.id)} className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors" title="Eliminar">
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
        item={pendingVehiculo}
        entityName={pendingVehiculo?.placa}
        isActive={pendingVehiculo?.estado !== "inactivo"}
        onCancel={() => setPendingVehiculo(null)}
        onConfirm={() => {
          onToggleEstado(pendingVehiculo.id);
          setPendingVehiculo(null);
        }}
      />
    </div>
  );
}
