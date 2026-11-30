import { insertUsuario, getUsuario, updateUsuario, deleteUsuario } from "../repositories/usuariosRepository";

function validarDatos(nombre, edad) {
  const nombreLimpio = typeof nombre === 'string' ? nombre.trim() : '';
  if (!nombreLimpio) {
    throw new Error('El nombre del usuario es obligatorio.');
  }

  const edadNumero = Number(edad);
  if (
    edad === '' ||
    edad === null ||
    edad === undefined ||
    Number.isNaN(edadNumero) ||
    !Number.isInteger(edadNumero) ||
    edadNumero <= 0
  ) {
    throw new Error('Ingresa una edad entera válida mayor a 0.');
  }

  return {
    nombre: nombreLimpio,
    edad: edadNumero,
  };
}

function validarId(id) {
  const idNumero = Number(id);
  if (
    id === '' ||
    id === null ||
    id === undefined ||
    Number.isNaN(idNumero) ||
    idNumero <= 0
  ) {
    throw new Error('El identificador del usuario no es válido.');
  }
  return idNumero;
}

export async function obtenerUsuarios() {
  try {
    return await getUsuario();
  } catch (error) {
    console.error('Error en obtenerUsuarios:', error);
    throw error;
  }
}

export async function crearUsuario({ nombre, edad }) {
  try {
    const datosValidados = validarDatos(nombre, edad);
    const resultado = await insertUsuario(
      datosValidados.nombre,
      datosValidados.edad
    );

    return {
      id: resultado?.lastInsertRowId,
      ...datosValidados,
    };
  } catch (error) {
    console.error('Error en crearUsuario:', error);
    throw error;
  }
}

export async function actualizarUsuario(id, { nombre, edad }) {
  try {
    const idValidado = validarId(id);
    const datosValidados = validarDatos(nombre, edad);
    const resultado = await updateUsuario(
      idValidado,
      datosValidados.nombre,
      datosValidados.edad
    );

    if (!resultado || resultado.changes === 0) {
      throw new Error('No se encontró el usuario para actualizar.');
    }

    return {
      id: idValidado,
      ...datosValidados,
    };
  } catch (error) {
    console.error('Error en actualizarUsuario:', error);
    throw error;
  }
}

export async function eliminarUsuario(id) {
  try {
    const idValidado = validarId(id);
    const resultado = await deleteUsuario(idValidado);

    if (!resultado || resultado.changes === 0) {
      throw new Error('No se encontró el usuario para eliminar.');
    }

    return true;
  } catch (error) {
    console.error('Error en eliminarUsuario:', error);
    throw error;
  }
}