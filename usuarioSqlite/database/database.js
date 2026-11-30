import { TabActions } from "expo-router/build/react-navigation/index.js";
import * as SQLite from "expo-sqlite";

const NOMBRE_BD = 'usuario.db';
let dbInstance = null;
let tablaCreada = false;

export const getDatabase = async () => {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync(NOMBRE_BD);
  }
  return dbInstance;
};

export const createTable = async () => {
  const db = await getDatabase();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuario (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INT NOT NULL
    );
  `);
  tablaCreada = true;
};

export const initDatabase = async () => {
  const db = await getDatabase();
  if (!tablaCreada) {
    await createTable();
  }
  return db;
};

