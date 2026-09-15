import { useState } from "react";
import { initialVentas, emptyForm } from "../services/ventasData";
import { getCitasGuardadas, guardarCitas } from "../../agendamiento/services/agendamientoData";

const itemsPerPage = 8;

export function useVentas() {
  const [ventas, setVentas] = useState(initialVentas);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [filterMetodo, setFilterMetodo] = useState("todos");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filtered = ventas.filter((v) => {
    const matchSearch =
      String(v.id_venta).includes(searchTerm) ||
      String(v.id_usuario).includes(searchTerm) ||
      String(v.id_orden_servicio).includes(searchTerm);
    const matchEstado = filterEstado === "todos" || v.estado === filterEstado;
    const matchMetodo = filterMetodo === "todos" || v.id_metodo_pago === Number(filterMetodo);
    return matchSearch && matchEstado && matchMetodo;
  });

  const totalPages = Math.max(Math.ceil(filtered.length / itemsPerPage), 1);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedVentas = filtered.slice(startIndex, endIndex);

  const totalIngresado = ventas.filter((v) => v.estado === "pagada").reduce((a, v) => a + v.total, 0);
  const stats = {
    total: ventas.length,
    pagadas: ventas.filter((v) => v.estado === "pagada").length,
    pendientes: ventas.filter((v) => v.estado === "pendiente" || v.estado === "credito").length,
    ingresos: totalIngresado,
  };

  const handleNuevo = () => {
    const fechaActual = new Date().toISOString().split("T")[0];
    setFormData({ ...emptyForm, fecha_venta: fechaActual });
    setShowModal(true);
  };
  const handleGuardarNuevo = () => {
    const newId = Math.max(...ventas.map((v) => v.id_venta)) + 1;
    const total = (formData.items || []).reduce((sum, item) => sum + Number(item.subtotal || 0), 0);
    let idCita = formData.id_cita || "";
    if (formData.tieneCita === false && formData.cita_id_vehiculo && formData.cita_fecha && formData.cita_hora) {
      const citasActuales = getCitasGuardadas();
      idCita = citasActuales.length ? Math.max(...citasActuales.map((cita) => Number(cita.id) || 0)) + 1 : 1;
      const servicios = (formData.items || [])
        .filter((item) => item.id_servicio)
        .map((item) => ({ id: item.id_servicio, nombre: item.nombre }));
      guardarCitas([
        ...citasActuales,
        {
          id: idCita,
          id_servicio: servicios[0]?.id || "",
          servicios,
          id_vehiculo: Number(formData.cita_id_vehiculo),
          id_usuario: Number(formData.id_usuario),
          fecha_cita: formData.cita_fecha,
          hora_cita: formData.cita_hora,
          estado: "programada",
          observaciones: formData.cita_observaciones || "",
          fecha_registro: new Date().toISOString().split("T")[0],
        },
      ]);
    }
    setVentas([...ventas, { ...formData, id_venta: newId, id_cita: idCita, total }]);
    setShowModal(false);
  };
  const handleVerDetalles = (v) => { setSelected(v); setShowDetailModal(true); };
  const handleEditar = (v) => {
    setSelected(v);
    setFormData({ ...v });
    setShowDetailModal(false);
    setShowEditModal(true);
  };
  const handleGuardarEdicion = () => {
    if (!selected) return;
    const total = (formData.items || []).reduce((sum, item) => sum + Number(item.subtotal || 0), 0);
    setVentas(ventas.map((v) => (v.id_venta === selected.id_venta ? { ...formData, id_venta: v.id_venta, total } : v)));
    setShowEditModal(false);
  };
  const handleEliminar = (v) => { setSelected(v); setShowDeleteModal(true); };
  const handleConfirmarEliminar = () => {
    if (!selected) return;
    setVentas(ventas.filter((v) => v.id_venta !== selected.id_venta));
    setShowDeleteModal(false);
  };
  const closeAll = () => { setShowModal(false); setShowDetailModal(false); setShowEditModal(false); setShowDeleteModal(false); setSelected(null); };
  const clearFilters = () => {
    setFilterEstado("todos");
    setFilterMetodo("todos");
    setSearchTerm("");
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterEstadoChange = (value) => {
    setFilterEstado(value);
    setCurrentPage(1);
  };

  const handleFilterMetodoChange = (value) => {
    setFilterMetodo(value);
    setCurrentPage(1);
  };

  return {
    ventas, searchTerm, setSearchTerm, filterEstado, setFilterEstado,
    filterMetodo, setFilterMetodo, showFilters, setShowFilters,
    showModal, showDetailModal, showEditModal, showDeleteModal, selected, formData, setFormData,
    filtered, stats, currentPage, setCurrentPage, totalPages, startIndex, endIndex, paginatedVentas,
    handleNuevo, handleGuardarNuevo, handleVerDetalles, handleEditar,
    handleGuardarEdicion, handleEliminar, handleConfirmarEliminar, closeAll, clearFilters,
    handleSearchChange, handleFilterEstadoChange, handleFilterMetodoChange,
  };
}
