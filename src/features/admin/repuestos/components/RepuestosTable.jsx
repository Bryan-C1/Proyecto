import { Package, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { StatusConfirmModal } from "../../components/StatusConfirmModal";
import { SearchableSelect } from "../../../../shared/ui/searchable-select";

export function RepuestosTable({
  repuestos,
  getMarcaNombre,
  onVerDetalles,
  onEditar,
  onEliminar,
  onCambiarEstado,
}) {
  const [pendingChange, setPendingChange] = useState(null);
  const estadoLabel = {
    disponible: "Disponible",
    bajo_stock: "Stock Bajo",
    agotado: "Agotado",
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="border-b border-border">
          <tr className="text-left">
            <th className="pb-3 font-medium">Repuesto</th>
            <th className="pb-3 font-medium">Descripción</th>
            <th className="pb-3 font-medium">Marca</th>
            <th className="pb-3 font-medium">Stock</th>
            <th className="pb-3 font-medium">Precio Unitario</th>
            <th className="pb-3 font-medium">Estado</th>
            <th className="pb-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {repuestos.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="py-10 text-center text-muted-foreground">
                No se encontraron repuestos
              </td>
            </tr>
          ) : (
            repuestos.map(repuesto => (
              <tr
                key={repuesto.id_repuesto}
                onClick={() => onVerDetalles(repuesto)}
                className="cursor-pointer hover:bg-accent/50 transition-colors">
                <td className="py-4" onClick={(event) => event.stopPropagation()}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium">{repuesto.nombre}</span>
                  </div>
                </td>
                <td className="py-4 text-sm">{repuesto.descripcion}</td>
                <td className="py-4 text-sm">
                  {getMarcaNombre(repuesto.id_marca_repuesto)}
                </td>
                <td className="py-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-semibold ${
                          repuesto.stock === 0
                            ? "text-destructive"
                            : repuesto.stock <= repuesto.stock_minimo
                              ? "text-warning"
                              : "text-success"
                        }`}>
                        {repuesto.stock}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        unidades
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Mín: {repuesto.stock_minimo}
                    </div>
                  </div>
                </td>
                <td className="py-4 font-semibold">
                  ${Number(repuesto.precio_unitario).toFixed(2)}
                </td>
                <td className="py-4">
                  <SearchableSelect
                    value={repuesto.estado}
                    onChange={event =>
                      setPendingChange({ repuesto, estado: event.target.value })
                    }
                    searchable={false}
                    aria-label={`Estado de ${repuesto.nombre}`}
                    className={`px-3 py-1 rounded-full text-sm font-semibold border-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer ${
                      repuesto.estado === "disponible"
                        ? "bg-success !text-white"
                        : repuesto.estado === "bajo_stock"
                          ? "bg-warning !text-black"
                          : "bg-destructive !text-white"
                    }`}>
                    <option value="disponible">Disponible</option>
                    <option value="bajo_stock">Stock Bajo</option>
                    <option value="agotado">Agotado</option>
                  </SearchableSelect>
                </td>
                <td className="py-4">
                  <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
                    <button
                      onClick={() => onVerDetalles(repuesto)}
                      className="p-2 hover:bg-accent rounded-lg transition-colors"
                      title="Ver detalles">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEditar(repuesto)}
                      className="p-2 hover:bg-accent rounded-lg transition-colors"
                      title="Editar">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEliminar(repuesto)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                      title="Eliminar">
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
        item={pendingChange}
        entityName={
          pendingChange
            ? `${pendingChange.repuesto.nombre} a ${estadoLabel[pendingChange.estado]}`
            : ""
        }
        isActive={false}
        actionText="cambiar el estado de"
        actionLabel="Confirmar"
        onCancel={() => setPendingChange(null)}
        onConfirm={() => {
          onCambiarEstado(pendingChange.repuesto, pendingChange.estado);
          setPendingChange(null);
        }}
      />
    </div>
  );
}
