import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { initialVehiculos, emptyForm } from "../services/vehiculosData";

export function useVehiculos() {
  const [searchParams] = useSearchParams();
  const clienteId = searchParams.get("cliente");
  const [vehiculos, setVehiculos] = useState(initialVehiculos);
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

  const filteredVehiculos = vehiculos.filter((v) => {
    const matchSearch =
      v.placa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(v.id_marca).includes(searchTerm) ||
      String(v.id_modelo).includes(searchTerm);
    const matchEstado = filterEstado === "todos" || v.estado === filterEstado;
    const matchCliente = !clienteId || String(v.id_usuario) === clienteId;
    return matchSearch && matchEstado && matchCliente;
  });

  const totalPages = Math.max(Math.ceil(filteredVehiculos.length / itemsPerPage), 1);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedVehiculos = filteredVehiculos.slice(startIndex, endIndex);

  const stats = {
    total: vehiculos.length,
    enServicio: vehiculos.filter((v) => v.estado === "en_servicio").length,
    activos: vehiculos.filter((v) => v.estado === "activo").length,
    inactivos: vehiculos.filter((v) => v.estado === "inactivo").length,
  };

  function openCrear() {
    setForm(emptyForm);
    setModal("crear");
  }

  function openEditar(v) {
    setSelected(v);
    setForm({ ...v });
    setModal("editar");
  }

  function openVer(v) {
    setSelected(v);
    setModal("ver");
  }

  function closeModal() {
    setModal("none");
    setSelected(null);
  }

  function handleGuardar() {
    if (!/^[A-Z]{3}-[0-9]{3}$/.test(form.placa) || !form.id_usuario || !form.id_marca || !form.id_modelo) return;
    if (modal === "crear") {
      const nuevo = { ...form, id: Date.now() };
      setVehiculos((prev) => [nuevo, ...prev]);
    } else if (modal === "editar" && selected) {
      setVehiculos((prev) => prev.map((v) => (v.id === selected.id ? { ...form, id: v.id } : v)));
    }
    closeModal();
  }

  function handleEliminar(id) {
    setVehiculos((prev) => prev.filter((v) => v.id !== id));
    setDeleteId(null);
  }

  function handleToggleEstado(id) {
    setVehiculos((prev) => prev.map((v) =>
      v.id === id ? { ...v, estado: v.estado === "inactivo" ? "activo" : "inactivo" } : v
    ));
  }

  function handleSearchChange(value) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  function handleFilterChange(value) {
    setFilterEstado(value);
    setCurrentPage(1);
  }

  function handleViewModeChange(nextMode) {
    setViewMode(nextMode);
    setCurrentPage(1);
  }

  return {
    searchTerm, setSearchTerm, filterEstado, setFilterEstado, showFilter, setShowFilter, viewMode, setViewMode,
    clienteId,
    modal, selected, form, setForm, deleteId, setDeleteId,
    filteredVehiculos, stats, currentPage, setCurrentPage, totalPages, startIndex, endIndex, paginatedVehiculos,
    openCrear, openEditar, openVer, closeModal, handleGuardar, handleEliminar, handleToggleEstado,
    handleSearchChange, handleFilterChange, handleViewModeChange,
  };
}
