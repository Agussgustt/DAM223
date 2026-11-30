import { initDatabase } from '../database/database';

export const insertUsuario = async (nombre, edad) => {
  try {
    const baseDatos = await initDatabase();
    const resultado = await baseDatos.runAsync(
      'INSERT INTO usuario (nombre, edad) VALUES (?, ?);',
      [nombre, edad]
    );
    return resultado;
  } catch (error) {
    console.error('Error en insertUsuario:', error);
    throw error;
  }
};

export const getUsuario = async () => {
  try {
    const baseDatos = await initDatabase();
    const result = await baseDatos.getAllAsync(
      'SELECT id, nombre, edad FROM usuario ORDER BY id DESC;'
    );
    return result;
  } catch (error) {
    console.error('Error en getUsuario:', error);
    throw error;
  }
};

export const updateUsuario = async (id, nombre, edad) => {
  try {
    const baseDatos = await initDatabase();
    const resultado = await baseDatos.runAsync(
      'UPDATE usuario SET nombre = ?, edad = ? WHERE id = ?;',
      [nombre, edad, Number(id)]
    );
    return resultado;
  } catch (error) {
    console.error('Error en updateUsuario:', error);
    throw error;
  }
};

export const deleteUsuario = async (id) => {
  try {
    const baseDatos = await initDatabase();
    const resultado = await baseDatos.runAsync(
      'DELETE FROM usuario WHERE id = ?;',
      [Number(id)]
    );
    return resultado;
  } catch (error) {
    console.error('Error en deleteUsuario:', error);
    throw error;
  }
};