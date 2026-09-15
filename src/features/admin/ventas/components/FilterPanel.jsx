import { metodosPago } from "../services/ventasData";

const ESTADOS = ["todos", "pagada", "pendiente", "credito", "cancelada"];

export function FilterPanel({ filterEstado, onFilterEstadoChange, filterMetodo, onFilterMetodoChange, onClear }) {
  return (
    <div className="mb-4 p-4 bg-accent/30 border border-border rounded-lg flex flex-wrap gap-6 items-start">
      <div>
        <p className="text-sm font-medium mb-2">Estado</p>
        <div className="flex flex-wrap gap-2">
          {ESTADOS.map((opt) => (
            <button key={opt} onClick={() => onFilterEstadoChange(opt)} className={`px-3 py-1 rounded-full text-sm transition-colors ${filterEstado === opt ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}>
              {opt === "todos" ? "Todos" : opt === "pagada" ? "Pagadas" : opt === "pendiente" ? "Pendientes" : opt === "credito" ? "A Crédito" : "Canceladas"}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium mb-2">Método de Pago</p>
        <div className="flex flex-wrap gap-2">
          {["todos", ...metodosPago.map((m) => m.id)].map((m) => (
            <button key={m} onClick={() => onFilterMetodoChange(m)} className={`px-3 py-1 rounded-full text-sm transition-colors ${filterMetodo === m ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"}`}>
              {m === "todos" ? "Todos" : metodosPago.find((metodo) => metodo.id === m)?.nombre}
            </button>
          ))}
        </div>
      </div>
      <button onClick={onClear} className="text-sm text-primary hover:underline self-end ml-auto">Limpiar filtros</button>
    </div>
  );
}
