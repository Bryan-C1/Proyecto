import { useState } from "react";
import { ordenes } from "../services/ordenesData";
import { citas } from "../../agendamiento/services/agendamientoData";

export function useOrdenes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [ordenesData, setOrdenesData] = useState(ordenes);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedOrden, setSelectedOrden] = useState(null);

  const filteredOrdenes = ordenesData.filter((orden) =>
    String(orden.id_orden_servicio).includes(searchTerm) ||
    String(orden.id_agendamiento).includes(searchTerm) ||
    orden.estado.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const closeDetails = () => setSelectedOrden(null);
  const handleEditar = (orden) => {
    setSelectedOrden(orden);
    setShowEditModal(true);
  };
  const handleEliminar = (orden) => {
    setSelectedOrden(orden);
    setShowDeleteModal(true);
  };
  const handleCambiarEstado = (orden, estado) => {
    setOrdenesData((current) => current.map((item) => (
      item.id_orden_servicio === orden.id_orden_servicio ? { ...item, estado } : item
    )));
  };
  const handleGuardar = (form, editingId = null) => {
    const datosOrden = {
      ...form,
      estado: form.estado || "pendiente",
      id_agendamiento: form.id_agendamiento ? Number(form.id_agendamiento) : null,
      total: Number(form.total) || 0,
      detalles: Array.isArray(form.detalles)
        ? form.detalles.map((detalle) => ({
            ...detalle,
            id_detalle_orden: Number(detalle.id_detalle_orden) || 1,
            id_orden_servicio: Number(detalle.id_orden_servicio) || 0,
            id_servicio: Number(detalle.id_servicio) || 0,
            id_repuesto: Number(detalle.id_repuesto) || 0,
            precio: Number(detalle.precio) || 0,
            cantidad: Number(detalle.cantidad) || 0,
          }))
        : [],
    };
    if (editingId) {
      setOrdenesData((current) => current.map((orden) => (
        orden.id_orden_servicio === editingId ? { ...orden, ...datosOrden } : orden
      )));
      setShowEditModal(false);
    } else {
      setOrdenesData((current) => [...current, {
        ...datosOrden,
        id_orden_servicio: Math.max(...current.map((orden) => orden.id_orden_servicio), 0) + 1,
      }]);
      setShowModal(false);
    }
    setSelectedOrden(null);
  };
  const handleConfirmarEliminar = () => {
    if (!selectedOrden) return;
    setOrdenesData((current) => current.filter((orden) => orden.id_orden_servicio !== selectedOrden.id_orden_servicio));
    setShowDeleteModal(false);
    setSelectedOrden(null);
  };
  const closeAll = () => {
    setShowModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);
    setSelectedOrden(null);
  };

  return {
    searchTerm, setSearchTerm, showModal, setShowModal, showEditModal, showDeleteModal,
    selectedOrden, setSelectedOrden, filteredOrdenes, agendamientos: citas,
    handleEditar, handleEliminar, handleCambiarEstado, handleGuardar, handleConfirmarEliminar,
    closeDetails, closeAll,
  };
}
