import { Plus, Trash2 } from "lucide-react";
import { useVentas } from "../hooks/useVentas";
import { StatsRow } from "../components/StatsRow";
import { SearchFilterBar } from "../components/SearchFilterBar";
import { FilterPanel } from "../components/FilterPanel";
import { VentasTable } from "../components/VentasTable";
import { ModalWrapper } from "../components/ModalWrapper";
import { ModalFooter } from "../components/ModalFooter";
import { FormVenta } from "../components/FormVenta";
import { DetailField } from "../components/DetailField";
import { PaginationBar } from "../../components/PaginationBar";
import { estadoConfig, getMetodoPagoNombre } from "../services/ventasData";
import { getUsuarioNombre } from "../../vehiculos/services/vehiculosData";

export default function VentasPage() {
  const {
    ventas, searchTerm, filterEstado, setFilterEstado,
    filterMetodo, setFilterMetodo, showFilters, setShowFilters,
    showModal, showDetailModal, showEditModal, showDeleteModal, selected, formData, setFormData,
    filtered, stats, currentPage, setCurrentPage, totalPages, startIndex, endIndex, paginatedVentas,
    handleNuevo, handleGuardarNuevo, handleVerDetalles, handleEditar,
    handleGuardarEdicion, handleEliminar, handleConfirmarEliminar, closeAll, clearFilters,
    handleSearchChange, handleFilterEstadoChange, handleFilterMetodoChange,
  } = useVentas();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Gestión de Ventas</h1>
          <p className="text-muted-foreground mt-1">Registro y seguimiento de ventas del taller</p>
        </div>
        <button onClick={handleNuevo} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors">
          <Plus className="w-5 h-5" /> Nueva Venta
        </button>
      </div>

      <StatsRow stats={stats} />

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <SearchFilterBar searchTerm={searchTerm} onSearchChange={handleSearchChange} showFilters={showFilters} onToggleFilters={setShowFilters} />

        {showFilters && (
          <FilterPanel
            filterEstado={filterEstado}
            onFilterEstadoChange={handleFilterEstadoChange}
            filterMetodo={filterMetodo}
            onFilterMetodoChange={handleFilterMetodoChange}
            onClear={clearFilters}
          />
        )}

        <VentasTable ventas={paginatedVentas} onVerDetalles={handleVerDetalles} onEditar={handleEditar} onEliminar={handleEliminar} />

        <PaginationBar
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          total={filtered.length}
          onPageChange={setCurrentPage}
          itemName="ventas"
        />
      </div>

      {showModal && (
        <ModalWrapper title="Nueva Venta" onClose={closeAll} maxWidth="max-w-6xl" tall>
          <FormVenta formData={formData} setFormData={setFormData} />
          <ModalFooter onCancel={closeAll} onSave={handleGuardarNuevo} saveLabel="Guardar Venta" />
        </ModalWrapper>
      )}

      {showDetailModal && selected && (
        <ModalWrapper title="Detalles de la Venta" onClose={closeAll}>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="Usuario" value={getUsuarioNombre(selected.id_usuario)} />
            <DetailField label="Método de Pago" value={getMetodoPagoNombre(selected.id_metodo_pago)} />
            <DetailField label="Total" value={`$${Number(selected.total).toFixed(2)}`} />
            <DetailField label="Estado" value={estadoConfig[selected.estado].label} />
          </div>
          <div className="mt-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Repuestos Vendidos</p>
            {selected.items && selected.items.length > 0 ? (
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-accent/50">
                    <tr className="text-left">
                      <th className="px-3 py-2 font-medium">Repuesto</th>
                      <th className="px-3 py-2 font-medium">Cantidad</th>
                      <th className="px-3 py-2 font-medium">Precio Unit.</th>
                      <th className="px-3 py-2 font-medium text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {selected.items.map((it) => (
                      <tr key={it.id_repuesto}>
                        <td className="px-3 py-2">{it.nombre}</td>
                        <td className="px-3 py-2">{it.cantidad}</td>
                        <td className="px-3 py-2">${Number(it.precio_unitario).toFixed(2)}</td>
                        <td className="px-3 py-2 text-right">${(Number(it.precio_unitario) * Number(it.cantidad)).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t-2 border-border bg-accent/30">
                    <tr>
                      <td colSpan={3} className="px-3 py-2 text-right font-semibold">Total</td>
                      <td className="px-3 py-2 text-right font-semibold text-primary">${selected.items.reduce((sum, item) => sum + Number(item.subtotal || (Number(item.precio_unitario) * Number(item.cantidad)) || 0), 0).toFixed(2)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No se registraron repuestos para esta venta.</p>
            )}
          </div>
          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-border">
            <button onClick={closeAll} className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">Cerrar</button>
            <button onClick={() => handleEditar(selected)} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors">Editar Venta</button>
          </div>
        </ModalWrapper>
      )}

      {showEditModal && selected && (
        <ModalWrapper title="Editar Venta" onClose={closeAll} maxWidth="max-w-6xl" tall>
          <FormVenta formData={formData} setFormData={setFormData} />
          <ModalFooter onCancel={closeAll} onSave={handleGuardarEdicion} saveLabel="Guardar Cambios" />
        </ModalWrapper>
      )}

      {showDeleteModal && selected && (
        <ModalWrapper title="Eliminar Venta" onClose={closeAll}>
          <div className="flex items-center gap-4 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
            <Trash2 className="w-8 h-8 text-destructive shrink-0" />
            <div>
              <p className="font-medium">¿Estás seguro de eliminar esta venta?</p>
              <p className="text-sm text-muted-foreground mt-1">Se eliminará permanentemente esta venta.</p>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-border">
            <button onClick={closeAll} className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">Cancelar</button>
            <button onClick={handleConfirmarEliminar} className="px-6 py-2 bg-destructive text-white rounded-lg hover:opacity-90 transition-opacity">Sí, Eliminar</button>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
}
