const ESTADOS = ["todos", "activo", "pendiente", "inactivo"];

export function FilterPanel({ filterEstado, onFilterEstadoChange, onClear }) {
  return (
    <div className="mb-4 p-4 bg-accent/30 border border-border rounded-lg flex flex-wrap gap-6 items-start">
      <div>
        <p className="text-sm font-medium mb-2">Estado</p>
        <div className="flex flex-wrap gap-2">
          {ESTADOS.map((opt) => (
            <button key={opt} onClick={() => onFilterEstadoChange(opt)} className={`px-3 py-1 rounded-full text-sm capitalize transition-colors ${filterEstado === opt ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}>
              {opt === "todos" ? "Todos" : opt === "activo" ? "Activos" : opt === "pendiente" ? "Pendientes" : "Inactivos"}
            </button>
          ))}
        </div>
      </div>
      <button onClick={onClear} className="text-sm text-primary hover:underline self-end ml-auto">Limpiar filtros</button>
    </div>
  );
}
