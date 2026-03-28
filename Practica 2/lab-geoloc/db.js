import Database from 'better-sqlite3';

const db = new Database('historial.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS busquedas (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    tipo      TEXT NOT NULL,           -- 'geocode' o 'ruta'
    parametros TEXT NOT NULL,          -- JSON con los params usados
    resultado  TEXT NOT NULL,          -- JSON con la respuesta
    creado_en  DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export const guardar = (tipo, parametros, resultado) => {
  db.prepare(
    `INSERT INTO busquedas (tipo, parametros, resultado)
     VALUES (?, ?, ?)`
  ).run(tipo, JSON.stringify(parametros), JSON.stringify(resultado));
};

export const obtenerHistorial = (limite = 20) =>
  db.prepare(
    `SELECT * FROM busquedas ORDER BY creado_en DESC LIMIT ?`
  ).all(limite);

export default db;