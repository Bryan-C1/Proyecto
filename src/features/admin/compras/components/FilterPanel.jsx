import { categorias } from "../services/comprasData";

const ESTADOS = ["todos", "recibida", "en_transito", "pendiente", "cancelada"];

export function FilterPanel({ filterEstado, onFilterEstadoChange, filterCategoria, onFilterCategoriaChange, onClear }) {
  return (
    <div className="mb-4 p-4 bg-accent/30 border border-border rounded-lg flex flex-wrap gap-6 items-start">
      <div>
        <p className="text-sm font-medium mb-2">Estado</p>
        <div className="flex flex-wrap gap-2">
          {ESTADOS.map((opt) => (
            <button key={opt} onClick={() => onFilterEstadoChange(opt)} className={`px-3 py-1 rounded-full text-sm transition-colors ${filterEstado === opt ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}>
              {opt === "todos" ? "Todos" : opt === "recibida" ? "Recibidas" : opt === "en_transito" ? "En Tránsito" : opt === "pendiente" ? "Pendientes" : "Canceladas"}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium mb-2">Categoría</p>
        <div className="flex flex-wrap gap-2">
          {["todas", ...categorias].map((cat) => (
            <button key={cat} onClick={() => onFilterCategoriaChange(cat)} className={`px-3 py-1 rounded-full text-sm transition-colors ${filterCategoria === cat ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}>
              {cat === "todas" ? "Todas" : cat}
            </button>
          ))}
        </div>
      </div>
      <button onClick={onClear} className="text-sm text-primary hover:underline self-end ml-auto">Limpiar filtros</button>
    </div>
  );
}
