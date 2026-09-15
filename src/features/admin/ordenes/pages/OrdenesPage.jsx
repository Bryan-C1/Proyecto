import { Plus, Trash2 } from "lucide-react";
import { useOrdenes } from "../hooks/useOrdenes";
import { StatsRow } from "../components/StatsRow";
import { SearchFilterBar } from "../components/SearchFilterBar";
import { OrdenesTable } from "../components/OrdenesTable";
import { OrdenDetailModal } from "../components/OrdenDetailModal";
import { NewOrdenModal } from "../components/NewOrdenModal";

export default function OrdenesPage() {
  const {
    searchTerm, setSearchTerm, showModal, setShowModal, showEditModal, showDeleteModal,
    selectedOrden, setSelectedOrden, filteredOrdenes, agendamientos,
    handleEditar, handleEliminar, handleCambiarEstado, handleGuardar, handleConfirmarEliminar,
    closeAll,
  } = useOrdenes();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Órdenes de Servicio</h1>
          <p className="text-muted-foreground mt-1">Gestiona las órdenes de trabajo del taller</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nueva Orden
        </button>
      </div>

      <StatsRow />

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <SearchFilterBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <OrdenesTable
          ordenes={filteredOrdenes}
          onVerDetalles={setSelectedOrden}
          onEditar={handleEditar}
          onEliminar={handleEliminar}
          onCambiarEstado={handleCambiarEstado}
        />
      </div>

      {!showEditModal && !showDeleteModal && (
        <OrdenDetailModal orden={selectedOrden} onClose={() => setSelectedOrden(null)} onEditar={handleEditar} />
      )}

      <NewOrdenModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSave={(form) => handleGuardar(form)}
        agendamientos={agendamientos}
      />

      <NewOrdenModal
        open={showEditModal}
        onClose={closeAll}
        onSave={(form) => handleGuardar(form, selectedOrden?.id_orden_servicio)}
        initialData={selectedOrden}
        agendamientos={agendamientos}
        title="Editar Orden de Servicio"
      />

      {showDeleteModal && selectedOrden && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg max-w-md w-full p-6">
            <div className="flex items-center gap-4 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
              <Trash2 className="w-8 h-8 text-destructive shrink-0" />
              <div>
                <h2 className="font-semibold">¿Eliminar esta orden?</h2>
                <p className="text-sm text-muted-foreground mt-1">Esta acción no se puede deshacer.</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={closeAll} className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">Cancelar</button>
              <button onClick={handleConfirmarEliminar} className="px-6 py-2 bg-destructive text-white rounded-lg hover:opacity-90 transition-opacity">Sí, Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
