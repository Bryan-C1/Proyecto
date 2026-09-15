import { Car, Power, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { estadoLabel, estadoClass, getUsuarioNombre, getMarcaNombre, getModeloNombre, getTipoVehiculoNombre } from "../services/vehiculosData";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function VehiculoCardGrid({ vehiculos, onToggleEstado, onVer, onEditar, onEliminar }) {
  const [pendingVehiculo, setPendingVehiculo] = useState(null);

  if (vehiculos.length === 0) {
    return <div className="text-center py-12 text-muted-foreground">No se encontraron vehículos.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {vehiculos.map((v) => (
        <div key={v.id} onClick={() => onVer(v)} className="cursor-pointer bg-accent/30 border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-lg">{v.placa}</p>
                <p className="text-sm text-muted-foreground">{getUsuarioNombre(v.id_usuario)}</p>
              </div>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs ${estadoClass[v.estado]}`}>
              {estadoLabel[v.estado]}
            </span>
          </div>

          <div className="space-y-2 mb-4">
            {[
              { label: "Marca", value: getMarcaNombre(v.id_marca) },
              { label: "Modelo", value: getModeloNombre(v.id_modelo) },
              { label: "Año", value: v.año },
              { label: "Color", value: v.color },
              { label: "Tipo de Vehículo", value: getTipoVehiculoNombre(v.id_tipo_vehiculo) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{label}:</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-3 border-t border-border" onClick={(event) => event.stopPropagation()}>
            <button
              onClick={() => onVer(v)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-background hover:bg-accent rounded-lg transition-colors text-sm"
            >
              <Eye className="w-4 h-4" />
              Ver
            </button>
            <button
              onClick={() => onEditar(v)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-background hover:bg-accent rounded-lg transition-colors text-sm"
            >
              <Edit className="w-4 h-4" />
              Editar
            </button>
            <button
              onClick={() => setPendingVehiculo(v)}
              className={`px-3 py-2 bg-background rounded-lg transition-colors ${v.estado === "inactivo" ? "hover:bg-success/10 text-success" : "hover:bg-destructive/10 text-destructive"}`}
              title={v.estado === "inactivo" ? "Activar" : "Desactivar"}
            >
              <Power className="w-4 h-4" />
            </button>
            <button
              onClick={() => onEliminar(v.id)}
              className="px-3 py-2 bg-background hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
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
