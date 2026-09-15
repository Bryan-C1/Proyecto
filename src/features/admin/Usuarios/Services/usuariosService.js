let usuarios = [
  {
    id_usuario: 1,
    nombre: "Carlos",
    apellido: "Ramírez",
    tipo_documento: "CC",
    numero_documento: "1020304050",
    email: "carlos.ramirez@tallerpro.com",
    contraseña: "demo123",
    telefono: "+57 300 123 4567",
    estado: "activo",
    id_rol: 1,
  },
  {
    id_usuario: 2,
    nombre: "Mariana",
    apellido: "Gómez",
    tipo_documento: "CC",
    numero_documento: "1098765432",
    email: "mariana.gomez@tallerpro.com",
    contraseña: "demo123",
    telefono: "+57 310 234 5678",
    estado: "activo",
    id_rol: 3,
  },
  {
    id_usuario: 3,
    nombre: "Andrés",
    apellido: "Torres",
    tipo_documento: "CC",
    numero_documento: "80123456",
    email: "andres.torres@tallerpro.com",
    contraseña: "demo123",
    telefono: "+57 315 345 6789",
    estado: "activo",
    id_rol: 2,
  },
  {
    id_usuario: 4,
    nombre: "Laura",
    apellido: "Martínez",
    tipo_documento: "CC",
    numero_documento: "52123456",
    email: "laura.martinez@tallerpro.com",
    contraseña: "demo123",
    telefono: "+57 320 456 7890",
    estado: "inactivo",
    id_rol: 4,
  },
];
let nextId = 5;

export async function getUsuarios() {
  return usuarios;
}

export async function createUsuario(data) {
  const usuario = { id_usuario: nextId++, ...data };
  usuarios = [...usuarios, usuario];
  return usuario;
}

export async function updateUsuario(id, data) {
  usuarios = usuarios.map((usuario) => (usuario.id_usuario === id ? { ...usuario, ...data } : usuario));
  return usuarios.find((usuario) => usuario.id_usuario === id);
}

export async function deleteUsuario(id) {
  usuarios = usuarios.filter((usuario) => usuario.id_usuario !== id);
}
