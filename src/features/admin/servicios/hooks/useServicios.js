import { useState } from "react";
import { getServiciosDisponibles, emptyForm, servicioImagenes } from "../services/serviciosData";

export function useServicios() {
  const [servicios, setServicios] = useState(getServiciosDisponibles);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [showFilter, setShowFilter] = useState(false);
  const [viewMode, setViewMode] = useState("table");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = viewMode === "cards" ? 6 : 10;

  const [modal, setModal] = useState("none");
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);

  const filteredServicios = servicios.filter((s) => {
    const matchSearch =
      s.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchEstado = filterEstado === "todos" || s.estado === filterEstado;
    return matchSearch && matchEstado;
  });

  const totalPages = Math.max(Math.ceil(filteredServicios.length / itemsPerPage), 1);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedServicios = filteredServicios.slice(startIndex, endIndex);

  const stats = {
    total: servicios.length,
    precioPromedio: servicios.length ? servicios.reduce((acc, s) => acc + s.precio, 0) / servicios.length : 0,
    activos: servicios.filter((s) => s.estado === "activo").length,
  };

  function openCrear() {
    setForm(emptyForm);
    setModal("crear");
  }

  function openEditar(s) {
    setSelected(s);
    setForm({ nombre: s.nombre, descripcion: s.descripcion, precio: s.precio, duracion_estimada: s.duracion_estimada, estado: s.estado, id_tipo_vehiculo: s.id_tipo_vehiculo, imagen: s.imagen || servicioImagenes[s.id] || "" });
    setModal("editar");
  }

  function openVer(s) {
    setSelected(s);
    setModal("ver");
  }

  function closeModal() {
    setModal("none");
    setSelected(null);
  }

  function handleToggleEstado(id) {
    setServicios((prev) => prev.map((s) =>
      s.id === id ? { ...s, estado: s.estado === "activo" ? "inactivo" : "activo" } : s
    ));
  }

  function handleGuardar() {
    if (!form.nombre || !form.precio) return;
    if (modal === "crear") {
      setServicios((prev) => [{ ...form, id: Date.now() }, ...prev]);
    } else if (modal === "editar" && selected) {
      setServicios((prev) => prev.map((s) => (s.id === selected.id ? { ...form, id: s.id } : s)));
    }
    closeModal();
  }

  function handleEliminar(id) {
    setServicios((prev) => prev.filter((s) => s.id !== id));
    setDeleteId(null);
  }

  function clearFilters() {
    setFilterEstado("todos");
    setShowFilter(false);
    setCurrentPage(1);
  }

  function handleSearchChange(value) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  function handleFilterEstadoChange(value) {
    setFilterEstado(value);
    setCurrentPage(1);
  }

  function handleViewModeChange(nextMode) {
    setViewMode(nextMode);
    setCurrentPage(1);
  }

  return {
    searchTerm, setSearchTerm, filterEstado, setFilterEstado,
    showFilter, setShowFilter, viewMode, setViewMode, modal, selected, form, setForm, deleteId, setDeleteId,
    filteredServicios, stats, currentPage, setCurrentPage, totalPages, startIndex, endIndex, paginatedServicios,
    openCrear, openEditar, openVer, closeModal, handleToggleEstado, handleGuardar, handleEliminar, clearFilters,
    handleSearchChange, handleFilterEstadoChange, handleViewModeChange,
  };
}
