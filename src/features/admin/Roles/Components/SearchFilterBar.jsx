import { Search, ArrowUpDown, Filter, Download } from "lucide-react";
import { SearchableSelect } from "../../../../shared/ui/searchable-select";

export function SearchFilterBar({ searchTerm, onSearchChange, sortBy, onSortChange, showFilters, onToggleFilters, onExport }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="search"
          placeholder="Buscar por nombre o descripción..."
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
          <option value="usuarios-asc">Menos usuarios</option>
          <option value="usuarios-desc">Más usuarios</option>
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
      <button
        onClick={onExport}
        className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
      >
        <Download className="w-5 h-5" />
        Exportar
      </button>
    </div>
  );
}
