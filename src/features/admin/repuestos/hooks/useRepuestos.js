import { useState } from "react";
import {
  initialRepuestos,
  emptyForm,
  marcasRepuesto,
} from "../services/repuestosData";

const itemsPerPage = 8;

export function useRepuestos() {
  const [repuestos, setRepuestos] = useState(initialRepuestos);
  const [marcas, setMarcas] = useState(marcasRepuesto);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [showFilter, setShowFilter] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showMarcaModal, setShowMarcaModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRepuesto, setSelectedRepuesto] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredRepuestos = repuestos.filter(repuesto => {
    const matchSearch =
      repuesto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repuesto.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchEstado =
      filterEstado === "todos" || repuesto.estado === filterEstado;
    return matchSearch && matchEstado;
  });

  const totalPages = Math.max(
    Math.ceil(filteredRepuestos.length / itemsPerPage),
    1,
  );
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedRepuestos = filteredRepuestos.slice(startIndex, endIndex);

  const lowStockCount = repuestos.filter(
    r => r.estado === "bajo_stock" || r.estado === "agotado",
  ).length;

  const calcularEstado = (stock, minStock) => {
    if (stock === 0) return "agotado";
    if (stock <= minStock) return "bajo_stock";
    return "disponible";
  };

  const handleNuevo = () => {
    setFormData(emptyForm);
    setShowModal(true);
  };

  const handleGuardarNuevo = () => {
    if (!formData.nombre.trim()) return;
    const newId = Math.max(...repuestos.map(r => r.id_repuesto)) + 1;
    const estado = calcularEstado(formData.stock, formData.stock_minimo);
    setRepuestos([...repuestos, { ...formData, id_repuesto: newId, estado }]);
    setShowModal(false);
  };

  const handleVerDetalles = repuesto => {
    setSelectedRepuesto(repuesto);
    setShowDetailModal(true);
  };

  const handleEditar = repuesto => {
    setSelectedRepuesto(repuesto);
    setFormData({
      nombre: repuesto.nombre,
      descripcion: repuesto.descripcion,
      id_marca_repuesto: repuesto.id_marca_repuesto,
      precio_unitario: repuesto.precio_unitario,
      stock: repuesto.stock,
      stock_minimo: repuesto.stock_minimo,
      estado: repuesto.estado,
    });
    setShowDetailModal(false);
    setShowEditModal(true);
  };

  const handleCambiarEstado = (repuesto, estado) => {
    setRepuestos(
      repuestos.map(item =>
        item.id_repuesto === repuesto.id_repuesto ? { ...item, estado } : item,
      ),
    );
  };

  const handleGuardarEdicion = () => {
    if (!selectedRepuesto || !formData.nombre.trim()) return;
    setRepuestos(
      repuestos.map(r =>
        r.id_repuesto === selectedRepuesto.id_repuesto
          ? { ...formData, id_repuesto: r.id_repuesto }
          : r,
      ),
    );
    setShowEditModal(false);
  };

  const handleEliminar = repuesto => {
    setSelectedRepuesto(repuesto);
    setShowDeleteModal(true);
  };

  const handleConfirmarEliminar = () => {
    if (!selectedRepuesto) return;
    setRepuestos(
      repuestos.filter(r => r.id_repuesto !== selectedRepuesto.id_repuesto),
    );
    setShowDeleteModal(false);
  };

  const closeAll = () => {
    setShowModal(false);
    setShowDeleteModal(false);
    setShowEditModal(false);
    setShowDetailModal(false);
    setSelectedRepuesto(null);
  };

  const getMarcaNombre = id =>
    marcas.find(m => m.id === Number(id))?.nombre || "—";

  const handleAgregarMarca = nombre => {
    if (!nombre.trim()) return;
    const newId = marcas.length ? Math.max(...marcas.map(m => m.id)) + 1 : 1;
    setMarcas([...marcas, { id: newId, nombre: nombre.trim() }]);
    setShowMarcaModal(false);
  };

  const handleSearchChange = value => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterChange = value => {
    setFilterEstado(value);
    setCurrentPage(1);
  };

  return {
    repuestos,
    marcas,
    getMarcaNombre,
    searchTerm,
    setSearchTerm,
    filteredRepuestos,
    lowStockCount,
    filterEstado,
    showFilter,
    setShowFilter,
    showModal,
    showMarcaModal,
    setShowMarcaModal,
    showDeleteModal,
    showEditModal,
    showDetailModal,
    selectedRepuesto,
    formData,
    setFormData,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    endIndex,
    paginatedRepuestos,
    handleNuevo,
    handleGuardarNuevo,
    handleVerDetalles,
    handleEditar,
    handleCambiarEstado,
    handleGuardarEdicion,
    handleEliminar,
    handleConfirmarEliminar,
    handleAgregarMarca,
    closeAll,
    handleSearchChange,
    handleFilterChange,
  };
}
