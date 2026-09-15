import { Search, Filter } from "lucide-react";
import { ViewToggle } from "./ViewToggle";

export function SearchFilterBar({
  searchTerm, onSearchChange, filterEstado, onFilterEstadoChange,
  showFilter, onToggleFilter, onClearFilters, viewMode, onViewModeChange,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="search"
          placeholder="Buscar servicios..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      <div className="relative">
        <button
          onClick={() => onToggleFilter(!showFilter)}
          className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
        >
          <Filter className="w-5 h-5" />
          Filtros {filterEstado !== "todos" && <span className="w-2 h-2 bg-primary rounded-full" />}
        </button>
        {showFilter && (
          <div className="absolute top-full mt-2 right-0 bg-card border border-border rounded-lg shadow-lg p-4 z-10 min-w-[220px] space-y-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">Estado</p>
              <div className="space-y-1">
                {["todos", "activo", "inactivo"].map((est) => (
                  <button
                    key={est}
                    onClick={() => onFilterEstadoChange(est)}
                    className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors capitalize ${filterEstado === est ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}
                  >
                    {est === "todos" ? "Todos" : est.charAt(0).toUpperCase() + est.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={onClearFilters}
              className="w-full text-xs text-muted-foreground hover:text-foreground pt-2 border-t border-border"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
      <ViewToggle viewMode={viewMode} onChange={onViewModeChange} />
    </div>
  );
}
