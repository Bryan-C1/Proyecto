import { Search, ArrowUpDown, Filter, Download } from "lucide-react";
import { especialidades } from "../services/mecanicosData";
import { SearchableSelect } from "../../../../shared/ui/searchable-select";

const ESTADOS = ["todos", "activo", "inactivo", "vacaciones"];

export function SearchSortFilterBar({
  searchTerm, onSearchChange, sortBy, onSortChange,
  showFilters, onToggleFilters, filterEstado, onFilterEstadoChange,
  filterEspecialidad, onFilterEspecialidadChange, onClearFilters,
}) {
  return (
    <>
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="search"
            placeholder="Buscar por nombre, email, cédula o especialidad..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="relative">
          <SearchableSelect
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            searchable={false}
            className="appearance-none pl-10 pr-10 py-2 bg-primary text-primary-foreground border border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            <option value="nombre-asc">Nombre A-Z</option>
            <option value="nombre-desc">Nombre Z-A</option>
          </SearchableSelect>
          <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white pointer-events-none" />
        </div>
        <button
          onClick={() => onToggleFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${showFilters ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-accent"}`}
        >
          <Filter className="w-5 h-5" />
          Filtros
        </button>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
          <Download className="w-5 h-5" />
          Exportar
        </button>
      </div>

      {showFilters && (
        <div className="mb-4 p-4 bg-accent/30 border border-border rounded-lg flex flex-wrap gap-6 items-start">
          <div>
            <p className="text-sm font-medium mb-2">Estado</p>
            <div className="flex flex-wrap gap-2">
              {ESTADOS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => onFilterEstadoChange(opt)}
                  className={`px-3 py-1 rounded-full text-sm capitalize transition-colors ${filterEstado === opt ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}
                >
                  {opt === "todos" ? "Todos" : opt === "activo" ? "Activos" : opt === "inactivo" ? "Inactivos" : "Vacaciones"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Especialidad</p>
            <div className="flex flex-wrap gap-2">
              {["todas", ...especialidades].map((esp) => (
                <button
                  key={esp}
                  onClick={() => onFilterEspecialidadChange(esp)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${filterEspecialidad === esp ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}
                >
                  {esp === "todas" ? "Todas" : esp}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={onClearFilters}
            className="text-sm text-primary hover:underline self-end ml-auto"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </>
  );
}
