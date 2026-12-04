import * as SQLite from "expo-sqlite";

const DB_NAME = "banco_tiempo_apak.db";

export async function initDatabase() {
  const db = await SQLite.openDatabaseAsync(DB_NAME);

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    -- Tabla de roles de usuario
    CREATE TABLE IF NOT EXISTS rol (
        id_rol      INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre      TEXT NOT NULL UNIQUE,
        descripcion TEXT
    );

    -- Catálogo de niveles de habilidad para normalizar texto libre
    CREATE TABLE IF NOT EXISTS nivel_habilidad (
        id_nivel INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre   TEXT NOT NULL UNIQUE
    );

    -- Catálogo de categorías de servicios
    CREATE TABLE IF NOT EXISTS categoria (
        id_categoria INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre       TEXT NOT NULL UNIQUE,
        descripcion  TEXT
    );

    -- Almacena la información de perfil de los estudiantes y administradores
    CREATE TABLE IF NOT EXISTS usuario (
        id_usuario           INTEGER PRIMARY KEY AUTOINCREMENT,
        id_rol               INTEGER NOT NULL,
        nombre               TEXT NOT NULL,
        edad                 INTEGER NOT NULL CHECK (edad >= 0),
        carrera              TEXT NOT NULL,
        correo               TEXT NOT NULL UNIQUE,
        password_hash        TEXT NOT NULL,
        descripcion_sobre_mi TEXT,
        credito              INTEGER NOT NULL DEFAULT 1 CHECK (credito BETWEEN 0 AND 1),
        fecha_registro       TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (id_rol) REFERENCES rol(id_rol)
    );

    -- Solicitudes de recuperación de contraseña con token seguro hasheado
    CREATE TABLE IF NOT EXISTS recuperacion_contrasena (
        id_recuperacion INTEGER PRIMARY KEY AUTOINCREMENT,
        id_usuario      INTEGER NOT NULL,
        token_hash      TEXT NOT NULL UNIQUE,
        vencimiento     TEXT NOT NULL,
        fecha_uso       TEXT,
        FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE
    );

    -- Definición general de habilidades disponibles en la plataforma
    CREATE TABLE IF NOT EXISTS habilidad (
        id_habilidad INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre       TEXT NOT NULL UNIQUE,
        descripcion  TEXT
    );

    -- Relación Muchos a Muchos: Un usuario tiene varias habilidades con un nivel
    CREATE TABLE IF NOT EXISTS usuario_habilidad (
        id_usuario   INTEGER NOT NULL,
        id_habilidad INTEGER NOT NULL,
        id_nivel     INTEGER NOT NULL,
        PRIMARY KEY (id_usuario, id_habilidad),
        FOREIGN KEY (id_usuario)   REFERENCES usuario(id_usuario) ON DELETE CASCADE,
        FOREIGN KEY (id_habilidad) REFERENCES habilidad(id_habilidad) ON DELETE CASCADE,
        FOREIGN KEY (id_nivel)     REFERENCES nivel_habilidad(id_nivel)
    );

    -- Servicios publicados por los usuarios exclusivamente en línea de una hora de duración
    CREATE TABLE IF NOT EXISTS servicio (
        id_servicio          INTEGER PRIMARY KEY AUTOINCREMENT,
        id_usuario           INTEGER NOT NULL,
        id_categoria         INTEGER NOT NULL,
        titulo               TEXT NOT NULL,
        descripcion          TEXT NOT NULL,
        fecha_disponibilidad TEXT NOT NULL,
        hora_disponibilidad  TEXT NOT NULL,
        duracion_horas       INTEGER NOT NULL DEFAULT 1 CHECK (duracion_horas = 1),
        modalidad            TEXT NOT NULL DEFAULT 'En línea',
        estado               TEXT NOT NULL DEFAULT 'Activo' CHECK (estado IN ('Activo', 'Suspendido')),
        FOREIGN KEY (id_usuario)   REFERENCES usuario(id_usuario) ON DELETE CASCADE,
        FOREIGN KEY (id_categoria) REFERENCES categoria(id_categoria)
    );

    -- Relación Muchos a Muchos para servicios favoritos de los usuarios
    CREATE TABLE IF NOT EXISTS favorito (
        id_usuario     INTEGER NOT NULL,
        id_servicio    INTEGER NOT NULL,
        fecha_creacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id_usuario, id_servicio),
        FOREIGN KEY (id_usuario)  REFERENCES usuario(id_usuario) ON DELETE CASCADE,
        FOREIGN KEY (id_servicio) REFERENCES servicio(id_servicio) ON DELETE CASCADE
    );

    -- Solicitudes de intercambio 1 a 1 entre usuario solicitante y servicios implicados
    CREATE TABLE IF NOT EXISTS solicitud (
        id_solicitud           INTEGER PRIMARY KEY AUTOINCREMENT,
        id_usuario_solicitante INTEGER NOT NULL,
        id_servicio_deseado    INTEGER NOT NULL,
        id_servicio_ofrecido   INTEGER NOT NULL,
        estado                 TEXT NOT NULL DEFAULT 'Pendiente' CHECK (estado IN ('Pendiente', 'Aceptada', 'Rechazada', 'Cancelada')),
        fecha_creacion         TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (id_usuario_solicitante) REFERENCES usuario(id_usuario),
        FOREIGN KEY (id_servicio_deseado)    REFERENCES servicio(id_servicio),
        FOREIGN KEY (id_servicio_ofrecido)   REFERENCES servicio(id_servicio)
    );

    -- Intercambio formalizado a partir de una solicitud aceptada
    CREATE TABLE IF NOT EXISTS intercambio (
        id_intercambio INTEGER PRIMARY KEY AUTOINCREMENT,
        id_solicitud   INTEGER NOT NULL UNIQUE,
        estado         TEXT NOT NULL DEFAULT 'Pendiente' CHECK (estado IN ('Pendiente', 'Completado', 'Cancelado')),
        fecha_inicio   TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        fecha_fin      TEXT,
        FOREIGN KEY (id_solicitud) REFERENCES solicitud(id_solicitud)
    );

    -- Registro de movimientos de créditos entradas y salidas asociadas a intercambios
    CREATE TABLE IF NOT EXISTS movimiento_credito (
        id_movimiento  INTEGER PRIMARY KEY AUTOINCREMENT,
        id_usuario     INTEGER NOT NULL,
        id_intercambio INTEGER,
        tipo           TEXT NOT NULL CHECK (tipo IN ('Entrada', 'Salida')),
        cantidad       INTEGER NOT NULL DEFAULT 1 CHECK (cantidad = 1),
        estado         TEXT NOT NULL DEFAULT 'Completado',
        fecha          TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (id_usuario)     REFERENCES usuario(id_usuario),
        FOREIGN KEY (id_intercambio) REFERENCES intercambio(id_intercambio)
    );

    -- Calificaciones y reseñas asociadas a un intercambio completado
    CREATE TABLE IF NOT EXISTS resena (
        id_resena           INTEGER PRIMARY KEY AUTOINCREMENT,
        id_intercambio      INTEGER NOT NULL,
        id_usuario_autor    INTEGER NOT NULL,
        id_usuario_receptor INTEGER NOT NULL,
        puntuacion          INTEGER NOT NULL CHECK (puntuacion BETWEEN 1 AND 5),
        comentario          TEXT,
        fecha               TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (id_intercambio, id_usuario_autor),
        FOREIGN KEY (id_intercambio)      REFERENCES intercambio(id_intercambio),
        FOREIGN KEY (id_usuario_autor)    REFERENCES usuario(id_usuario),
        FOREIGN KEY (id_usuario_receptor) REFERENCES usuario(id_usuario)
    );

    -- Reportes de servicios publicados
    CREATE TABLE IF NOT EXISTS reporte (
        id_reporte         INTEGER PRIMARY KEY AUTOINCREMENT,
        id_servicio        INTEGER NOT NULL,
        id_usuario_reporta INTEGER NOT NULL,
        id_usuario_admin   INTEGER,
        descripcion        TEXT NOT NULL,
        estado             TEXT NOT NULL DEFAULT 'Pendiente' CHECK (estado IN ('Pendiente', 'Revisado', 'Eliminado')),
        fecha_creacion     TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        fecha_revision     TEXT,
        FOREIGN KEY (id_servicio)        REFERENCES servicio(id_servicio) ON DELETE CASCADE,
        FOREIGN KEY (id_usuario_reporta) REFERENCES usuario(id_usuario),
        FOREIGN KEY (id_usuario_admin)   REFERENCES usuario(id_usuario)
    );
  `);

  return db;
}