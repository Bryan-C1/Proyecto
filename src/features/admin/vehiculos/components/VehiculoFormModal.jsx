import { X } from "lucide-react";
import { onlyPlate, reportInvalidField } from "../../../../shared/utils/inputValidation";
import { usuarios, marcas, modelos, tiposVehiculo } from "../services/vehiculosData";
import { SearchableSelect } from "../../../../shared/ui/searchable-select";

export function VehiculoFormModal({ modal, form, setForm, onClose, onGuardar }) {
  if (modal !== "crear" && modal !== "editar") return null;

  const handlePlacaChange = (event) => {
    const placa = onlyPlate(event.target.value);
    event.target.setCustomValidity(
      !placa
        ? "La placa es obligatoria."
        : /^[A-Z]{3}-[0-9]{3}$/.test(placa)
          ? ""
          : "La placa debe tener 3 letras, un guion y 3 números (ejemplo: ABC-123)."
    );
    setForm((current) => ({ ...current, placa }));
  };

  const handleInvalidField = (event) => {
    const field = event.target;
    if (field.validity.valueMissing) {
      field.setCustomValidity("Este campo es obligatorio.");
    } else if (field.validity.patternMismatch) {
      field.setCustomValidity("La placa debe tener 3 letras, un guion y 3 números (ejemplo: ABC-123).");
    }
  };

  const clearInvalidMessage = (event) => event.target.setCustomValidity("");

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onInvalid={handleInvalidField} onInput={clearInvalidMessage}>
        <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card">
          <h2 className="text-xl font-semibold">{modal === "crear" ? "Nuevo Vehículo" : "Editar Vehículo"}</h2>
          <button onClick={onClose} className="p-1 hover:bg-accent rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Placa *</label>
              <input
                type="text"
                placeholder="ABC-123"
                value={form.placa}
                onChange={handlePlacaChange}
                pattern="[A-Z]{3}-[0-9]{3}"
                title="La placa debe tener 3 letras, un guion y 3 números (ejemplo: ABC-123)"
                onInvalid={(e) => e.currentTarget.setCustomValidity(
                  !e.currentTarget.value
                    ? "La placa es obligatoria."
                    : "La placa debe tener 3 letras, un guion y 3 números (ejemplo: ABC-123)."
                )}
                required
                className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Usuario *</label>
              <SearchableSelect
                value={form.id_usuario}
                onChange={(e) => setForm((f) => ({ ...f, id_usuario: Number(e.target.value) }))}
                required
                className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {usuarios.map((usuario) => <option key={usuario.id} value={usuario.id}>{usuario.nombre}</option>)}
              </SearchableSelect>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Marca *</label>
              <SearchableSelect
                value={form.id_marca}
                onChange={(e) => setForm((f) => ({ ...f, id_marca: Number(e.target.value) }))}
                required
                className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {marcas.map((marca) => <option key={marca.id} value={marca.id}>{marca.nombre}</option>)}
              </SearchableSelect>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Modelo *</label>
              <SearchableSelect
                value={form.id_modelo}
                onChange={(e) => setForm((f) => ({ ...f, id_modelo: Number(e.target.value) }))}
                required
                className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {modelos.map((modelo) => <option key={modelo.id} value={modelo.id}>{modelo.nombre}</option>)}
              </SearchableSelect>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Año</label>
              <input
                type="number"
                min="1900"
                max="2100"
                step="1"
                inputMode="numeric"
                value={form.año}
                onChange={(e) => setForm((f) => ({ ...f, año: Number(e.target.value) }))}
                className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Color</label>
              <input
                type="text"
                placeholder="Blanco"
                value={form.color}
                onChange={(e) => setForm((f) => ({ ...f, color: e.target.value }))}
                className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Tipo de Vehículo</label>
              <SearchableSelect value={form.id_tipo_vehiculo} onChange={(e) => setForm((f) => ({ ...f, id_tipo_vehiculo: Number(e.target.value) }))} className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                {tiposVehiculo.map((tipo) => <option key={tipo.id} value={tipo.id}>{tipo.nombre}</option>)}
              </SearchableSelect>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Estado</label>
              <SearchableSelect
                value={form.estado}
                onChange={(e) => setForm((f) => ({ ...f, estado: e.target.value }))}
                searchable={false}
                className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="activo">Activo</option>
                <option value="en_servicio">En Servicio</option>
                <option value="inactivo">Inactivo</option>
              </SearchableSelect>
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-border flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
            Cancelar
          </button>
          <button
            onClick={() => reportInvalidField() && onGuardar()}
            disabled={!form.placa || !form.id_usuario || !form.id_marca || !form.id_modelo}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {modal === "crear" ? "Guardar Vehículo" : "Actualizar Vehículo"}
          </button>
        </div>
      </div>
    </div>
  );
}
