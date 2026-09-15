import { useState } from "react";
import { initialClientes, emptyForm } from "../services/clientesData";

const itemsPerPage = 10;

export function useClientes() {
  const [clientes, setClientes] = useState(initialClientes);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("nombre-asc");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedCliente, setSelectedCliente] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredClientes = clientes.filter((c) => {
    const matchSearch =
      c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.cedula.toLowerCase().includes(searchTerm.toLowerCase());
    const matchEstado = filterEstado === "todos" || c.estado === filterEstado;
    return matchSearch && matchEstado;
  });

  const sortedClientes = [...filteredClientes].sort((a, b) => {
    switch (sortBy) {
      case "nombre-asc":
        return a.nombre.localeCompare(b.nombre);
      case "nombre-desc":
        return b.nombre.localeCompare(a.nombre);
      case "vehiculos-asc":
        return a.vehiculos - b.vehiculos;
      case "vehiculos-desc":
        return b.vehiculos - a.vehiculos;
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedClientes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedClientes = sortedClientes.slice(startIndex, endIndex);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (value) => {
    setFilterEstado(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    handleFilterChange("todos");
    handleSearchChange("");
    setSortBy("nombre-asc");
  };

  const stats = {
    total: clientes.length,
    activos: clientes.filter((c) => c.estado === "activo").length,
    inactivos: clientes.filter((c) => c.estado === "inactivo").length,
    vehiculos: clientes.reduce((acc, c) => acc + c.vehiculos, 0),
  };

  const handleNuevo = () => {
    setFormData(emptyForm);
    setShowModal(true);
  };

  const handleGuardarNuevo = () => {
    if (!formData.nombre.trim() || !formData.apellido.trim()) return;
    const newId = Math.max(...clientes.map((c) => c.id)) + 1;
    setClientes([...clientes, { ...formData, id: newId }]);
    setShowModal(false);
  };

  const handleVerDetalles = (cliente) => {
    setSelectedCliente(cliente);
    setShowDetailModal(true);
  };

  const handleEditar = (cliente) => {
    setSelectedCliente(cliente);
    setFormData({ nombre: cliente.nombre, email: cliente.email, telefono: cliente.telefono, direccion: cliente.direccion, cedula: cliente.cedula, vehiculos: cliente.vehiculos, ultimaVisita: cliente.ultimaVisita, estado: cliente.estado });
    setShowDetailModal(false);
    setShowEditModal(true);
  };

  const handleGuardarEdicion = () => {
    if (!selectedCliente || !formData.nombre.trim()) return;
    setClientes(clientes.map((c) => c.id === selectedCliente.id ? { ...formData, id: c.id } : c));
    setShowEditModal(false);
  };

  const handleEliminar = (cliente) => {
    setSelectedCliente(cliente);
    setShowDeleteModal(true);
  };

  const handleConfirmarEliminar = () => {
    if (!selectedCliente) return;
    setClientes(clientes.filter((c) => c.id !== selectedCliente.id));
    setShowDeleteModal(false);
  };

  const handleToggleEstado = (cliente) => {
    setClientes(clientes.map((c) =>
      c.id === cliente.id
        ? { ...c, estado: c.estado === "activo" ? "inactivo" : "activo" }
        : c
    ));
  };

  const closeAll = () => {
    setShowModal(false);
    setShowDetailModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);
    setSelectedCliente(null);
  };

  return {
    searchTerm, filterEstado, showFilters, setShowFilters, sortBy,
    currentPage, setCurrentPage, totalPages, startIndex, endIndex,
    sortedClientes, paginatedClientes, stats,
    showModal, showDetailModal, showEditModal, showDeleteModal,
    selectedCliente, formData, setFormData,
    handleSearchChange, handleFilterChange, handleSortChange, clearFilters,
    handleNuevo, handleGuardarNuevo, handleVerDetalles, handleEditar,
    handleGuardarEdicion, handleEliminar, handleConfirmarEliminar,
    handleToggleEstado, closeAll,
  };
}
