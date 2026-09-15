import { Search, Filter, Download } from "lucide-react";
import { ViewToggle } from "./ViewToggle";

const FILTER_OPTIONS = ["todos", "activo", "en_servicio", "inactivo"];

export function SearchFilterBar({ searchTerm, onSearchChange, filterEstado, onFilterChange, showFilter, onToggleFilter, viewMode, onViewModeChange }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="search"
          placeholder="Buscar por placa, marca o modelo..."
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
          <div className="absolute top-full mt-2 right-0 bg-card border border-border rounded-lg shadow-lg p-3 z-10 min-w-[160px]">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => { onFilterChange(opt); onToggleFilter(false); }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors capitalize ${filterEstado === opt ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}
              >
                {opt === "todos" ? "Todos" : opt === "en_servicio" ? "En Servicio" : opt.charAt(0).toUpperCase() + opt.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>
      <ViewToggle viewMode={viewMode} onChange={onViewModeChange} />
      <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
        <Download className="w-5 h-5" />
        Exportar
      </button>
    </div>
  );
}
