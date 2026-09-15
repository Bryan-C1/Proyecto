import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useClientes } from "../hooks/useClientes";
import { initialVehiculos, getMarcaNombre, getModeloNombre, getTipoVehiculoNombre, estadoLabel, estadoClass } from "../../vehiculos/services/vehiculosData";
import { StatsRow } from "../components/StatsRow";
import { SearchFilterBar } from "../components/SearchFilterBar";
import { FilterPanel } from "../components/FilterPanel";
import { ClientesTable } from "../components/ClientesTable";
import { PaginationBar } from "../components/PaginationBar";
import { ModalWrapper } from "../components/ModalWrapper";
import { ModalFooter } from "../components/ModalFooter";
import { FormCliente } from "../components/FormCliente";
import { DetailField } from "../components/DetailField";

export default function ClientesPage() {
  const navigate = useNavigate();
  const [vehiculosCliente, setVehiculosCliente] = useState(null);
  const {
    searchTerm, filterEstado, showFilters, setShowFilters, sortBy,
    currentPage, setCurrentPage, totalPages, startIndex, endIndex,
    sortedClientes, paginatedClientes, stats,
    showModal, showDetailModal, showEditModal, showDeleteModal,
    selectedCliente, formData, setFormData,
    handleSearchChange, handleFilterChange, handleSortChange, clearFilters,
    handleNuevo, handleGuardarNuevo, handleVerDetalles, handleEditar,
    handleGuardarEdicion, handleEliminar, handleConfirmarEliminar,
    handleToggleEstado, closeAll,
  } = useClientes();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Gestión de Clientes</h1>
          <p className="text-muted-foreground mt-1">Administra la información de tus clientes</p>
        </div>
        <button
          onClick={handleNuevo}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nuevo Cliente
        </button>
      </div>

      <StatsRow stats={stats} />

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <SearchFilterBar
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          showFilters={showFilters}
          onToggleFilters={setShowFilters}
        />

        {showFilters && (
          <FilterPanel filterEstado={filterEstado} onFilterChange={handleFilterChange} onClear={clearFilters} />
        )}

        <ClientesTable
          clientes={paginatedClientes}
          onToggleEstado={handleToggleEstado}
          onVerDetalles={handleVerDetalles}
          onVerVehiculos={setVehiculosCliente}
          onEditar={handleEditar}
          onEliminar={handleEliminar}
        />

        <PaginationBar
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          total={sortedClientes.length}
          onPageChange={setCurrentPage}
        />
      </div>

      {showModal && (
        <ModalWrapper title="Nuevo Cliente" onClose={closeAll}>
          <FormCliente formData={formData} setFormData={setFormData} />
          <ModalFooter onCancel={closeAll} onSave={handleGuardarNuevo} saveLabel="Guardar Cliente" />
        </ModalWrapper>
      )}

      {showDetailModal && selectedCliente && (
        <ModalWrapper title="Detalles del Cliente" onClose={closeAll}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <DetailField label="Nombre" value={selectedCliente.nombre} />
              <DetailField label="Cédula/RIF" value={selectedCliente.cedula} />
              <DetailField label="Teléfono" value={selectedCliente.telefono} />
              <DetailField label="Dirección" value={selectedCliente.direccion} />
              <DetailField label="Última Visita" value={selectedCliente.ultimaVisita} />
              <DetailField label="Vehículos" value={`${selectedCliente.vehiculos} vehículo${selectedCliente.vehiculos !== 1 ? "s" : ""}`} />
              <DetailField label="Estado" value={selectedCliente.estado === "activo" ? "Activo" : "Inactivo"} />
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-border">
            <button onClick={closeAll} className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
              Cerrar
            </button>
            <button onClick={() => { handleEditar(selectedCliente); }} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors">
              Editar Cliente
            </button>
            <button
              onClick={() => setVehiculosCliente(selectedCliente)}
              className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
            >
              Ver Vehículos
            </button>
            <button
              onClick={() => { closeAll(); navigate(`/agendamiento?usuario=${selectedCliente.id}`); }}
              className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
            >
              Ver Servicios
            </button>
          </div>
        </ModalWrapper>
      )}

      {showEditModal && selectedCliente && (
        <ModalWrapper title="Editar Cliente" onClose={closeAll}>
          <FormCliente formData={formData} setFormData={setFormData} />
          <ModalFooter onCancel={closeAll} onSave={handleGuardarEdicion} saveLabel="Guardar Cambios" />
        </ModalWrapper>
      )}

      {showDeleteModal && selectedCliente && (
        <ModalWrapper title="Eliminar Cliente" onClose={closeAll}>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
              <Trash2 className="w-8 h-8 text-destructive shrink-0" />
              <div>
                <p className="font-medium">¿Estás seguro de eliminar este cliente?</p>
                <p className="text-sm text-muted-foreground mt-1">Esta acción no se puede deshacer. Se eliminará permanentemente a <strong>{selectedCliente.nombre}</strong> y toda su información.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-border">
            <button onClick={closeAll} className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
              Cancelar
            </button>
            <button onClick={handleConfirmarEliminar} className="px-6 py-2 bg-destructive text-white rounded-lg hover:opacity-90 transition-opacity">
              Sí, Eliminar
            </button>
          </div>
        </ModalWrapper>
      )}

      {vehiculosCliente && (
        <ModalWrapper
          title={`Vehículos de ${vehiculosCliente.nombre}`}
          onClose={() => setVehiculosCliente(null)}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr className="text-left">
                  <th className="pb-3 font-medium">Placa</th>
                  <th className="pb-3 font-medium">Marca / Modelo</th>
                  <th className="pb-3 font-medium">Año</th>
                  <th className="pb-3 font-medium">Color</th>
                  <th className="pb-3 font-medium">Tipo</th>
                  <th className="pb-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {initialVehiculos.filter((vehiculo) => vehiculo.id_usuario === vehiculosCliente.id).length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted-foreground">
                      Este cliente no tiene vehículos registrados.
                    </td>
                  </tr>
                ) : (
                  initialVehiculos
                    .filter((vehiculo) => vehiculo.id_usuario === vehiculosCliente.id)
                    .map((vehiculo) => (
                      <tr key={vehiculo.id}>
                        <td className="py-3 font-medium">{vehiculo.placa}</td>
                        <td className="py-3">
                          {getMarcaNombre(vehiculo.id_marca)} / {getModeloNombre(vehiculo.id_modelo)}
                        </td>
                        <td className="py-3">{vehiculo.año}</td>
                        <td className="py-3">{vehiculo.color}</td>
                        <td className="py-3">{getTipoVehiculoNombre(vehiculo.id_tipo_vehiculo)}</td>
                        <td className="py-3">
                          <span className={`rounded-full px-2 py-1 text-xs ${estadoClass[vehiculo.estado]}`}>
                            {estadoLabel[vehiculo.estado]}
                          </span>
                        </td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
}
