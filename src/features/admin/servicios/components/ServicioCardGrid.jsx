import { Wrench, Clock, DollarSign, Power, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "../../../../shared/figma/ImageWithFallback";
import { servicioIcono, servicioImagenes, getTipoVehiculoNombre } from "../services/serviciosData";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";

export function ServicioCardGrid({ servicios, onToggleEstado, onVer, onEditar, onEliminar }) {
  const [pendingServicio, setPendingServicio] = useState(null);

  if (servicios.length === 0) {
    return <div className="text-center py-12 text-muted-foreground">No se encontraron servicios.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {servicios.map((s) => {
        const IconoServicio = servicioIcono || Wrench;
        return (
          <div key={s.id} onClick={() => onVer(s)} className="cursor-pointer bg-accent/30 border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-40 overflow-hidden bg-primary/10">
              <ImageWithFallback
                src={s.imagen || servicioImagenes[s.id]}
                alt={s.nombre}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute left-5 bottom-4 w-11 h-11 rounded-lg bg-white/90 flex items-center justify-center">
                <IconoServicio className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg mb-1 truncate">{s.nombre}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{s.descripcion}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium text-xs">
                  {getTipoVehiculoNombre(s.id_tipo_vehiculo)}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  s.estado === "activo"
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground"
                }`}>
                  {s.estado === "activo" ? "Activo" : "Inactivo"}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{s.duracion_estimada}</span>
                </div>
                <div className="flex items-center gap-1 text-lg font-semibold text-primary">
                  <DollarSign className="w-5 h-5" />
                  <span>{s.precio}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2" onClick={(event) => event.stopPropagation()}>
              <button
                onClick={() => setPendingServicio(s)}
                className={`p-2 rounded-lg transition-colors ${
                  s.estado === "activo"
                    ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                    : "bg-success/10 text-success hover:bg-success/20"
                }`}
                title={s.estado === "activo" ? "Desactivar" : "Activar"}
              >
                <Power className="w-4 h-4" />
              </button>
              <button
                onClick={() => onVer(s)}
                className="p-2 bg-background hover:bg-accent rounded-lg transition-colors"
                title="Ver detalles"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => onEditar(s)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-background hover:bg-accent rounded-lg transition-colors text-sm"
              >
                <Edit className="w-4 h-4" />
                Editar
              </button>
              <button
                onClick={() => onEliminar(s.id)}
                className="p-2 bg-background hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                title="Eliminar"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            </div>
          </div>
        );
      })}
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
