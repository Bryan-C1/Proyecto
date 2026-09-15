import { useState } from "react";
import { initialMecanicos, emptyForm } from "../services/mecanicosData";

const itemsPerPage = 10;

export function useMecanicos() {
  const [mecanicos, setMecanicos] = useState(initialMecanicos);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [filterEspecialidad, setFilterEspecialidad] = useState("todas");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("nombre-asc");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedMecanico, setSelectedMecanico] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filtered = mecanicos.filter((m) => {
    const matchSearch =
      m.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.cedula.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.especialidad.toLowerCase().includes(searchTerm.toLowerCase());
    const matchEstado = filterEstado === "todos" || m.estado === filterEstado;
    const matchEsp = filterEspecialidad === "todas" || m.especialidad === filterEspecialidad;
    return matchSearch && matchEstado && matchEsp;
  });

  const sortedMecanicos = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "nombre-asc":
        return a.nombre.localeCompare(b.nombre);
      case "nombre-desc":
        return b.nombre.localeCompare(a.nombre);
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedMecanicos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedMecanicos = sortedMecanicos.slice(startIndex, endIndex);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterEstadoChange = (value) => {
    setFilterEstado(value);
    setCurrentPage(1);
  };

  const handleFilterEspecialidadChange = (value) => {
    setFilterEspecialidad(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    handleFilterEstadoChange("todos");
    handleFilterEspecialidadChange("todas");
    handleSearchChange("");
    setSortBy("nombre-asc");
  };

  const stats = {
    total: mecanicos.length,
    activos: mecanicos.filter((m) => m.estado === "activo").length,
    inactivos: mecanicos.filter((m) => m.estado === "inactivo" || m.estado === "vacaciones").length,
    ordenesActivas: mecanicos.reduce((acc, m) => acc + m.ordenesActivas, 0),
  };

  const handleNuevo = () => { setFormData(emptyForm); setShowModal(true); };

  const handleGuardarNuevo = () => {
    if (!formData.nombre.trim()) return;
    const newId = Math.max(...mecanicos.map((m) => m.id)) + 1;
    setMecanicos([...mecanicos, { ...formData, id: newId }]);
    setShowModal(false);
  };

  const handleVerDetalles = (m) => { setSelectedMecanico(m); setShowDetailModal(true); };

  const handleEditar = (m) => {
    setSelectedMecanico(m);
    setFormData({ ...m, apellido: m.apellido ?? "", tipoDocumento: m.tipoDocumento ?? "CC", numeroDocumento: m.numeroDocumento ?? m.cedula ?? "", notas: m.notas ?? "" });
    setShowDetailModal(false);
    setShowEditModal(true);
  };

  const handleGuardarEdicion = () => {
    if (!selectedMecanico || !formData.nombre.trim()) return;
    setMecanicos(mecanicos.map((m) => (m.id === selectedMecanico.id ? { ...formData, id: m.id } : m)));
    setShowEditModal(false);
  };

  const handleEliminar = (m) => { setSelectedMecanico(m); setShowDeleteModal(true); };

  const handleConfirmarEliminar = () => {
    if (!selectedMecanico) return;
    setMecanicos(mecanicos.filter((m) => m.id !== selectedMecanico.id));
    setShowDeleteModal(false);
  };

  const handleToggleEstado = (m) => {
    setMecanicos(mecanicos.map((mec) =>
      mec.id === m.id
        ? { ...mec, estado: mec.estado === "activo" ? "inactivo" : "activo" }
        : mec
    ));
  };

  const closeAll = () => {
    setShowModal(false); setShowDetailModal(false);
    setShowEditModal(false); setShowDeleteModal(false);
    setSelectedMecanico(null);
  };

  return {
    searchTerm, filterEstado, filterEspecialidad, showFilters, setShowFilters, sortBy,
    currentPage, setCurrentPage, totalPages, startIndex, endIndex,
    sortedMecanicos, paginatedMecanicos, stats,
    showModal, showDetailModal, showEditModal, showDeleteModal,
    selectedMecanico, formData, setFormData,
    handleSearchChange, handleFilterEstadoChange, handleFilterEspecialidadChange, handleSortChange, clearFilters,
    handleNuevo, handleGuardarNuevo, handleVerDetalles, handleEditar,
    handleGuardarEdicion, handleEliminar, handleConfirmarEliminar,
    handleToggleEstado, closeAll,
  };
}
