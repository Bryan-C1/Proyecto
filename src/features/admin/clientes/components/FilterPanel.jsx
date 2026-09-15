const OPTIONS = ["todos", "activo", "inactivo"];

export function FilterPanel({ filterEstado, onFilterChange, onClear }) {
  return (
    <div className="mb-4 p-4 bg-accent/30 border border-border rounded-lg flex flex-wrap gap-4 items-center">
      <div>
        <label className="text-sm font-medium mr-2">Estado:</label>
        <div className="inline-flex gap-2">
          {OPTIONS.map((opt) => (
            <button
              key={opt}
              onClick={() => onFilterChange(opt)}
              className={`px-3 py-1 rounded-full text-sm transition-colors capitalize ${filterEstado === opt ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}
            >
              {opt === "todos" ? "Todos" : opt === "activo" ? "Activos" : "Inactivos"}
            </button>
          ))}
        </div>
      </div>
      <button onClick={onClear} className="text-sm text-primary hover:underline ml-auto">
        Limpiar filtros
      </button>
    </div>
  );
}
