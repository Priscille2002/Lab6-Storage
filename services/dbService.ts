import * as SQLite from 'expo-sqlite';

const db = ((SQLite as any).openDatabase?.('notes_app.db')) ?? ((SQLite as any).openDatabaseSync?.('notes_app.db'));

function executeSql<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  return new Promise((resolve, reject) => {
    (db as any).transaction((tx: any) => {
      tx.executeSql(
        sql,
        params,
        (_: any, result: any) => {
          const rows = (result.rows as unknown as { _array: T[] })._array || [];
          resolve(rows);
        },
        (_: any, err: any) => { reject(err); return false; }
      );
    });
  });
}

export async function initDb(): Promise<void> {
  await executeSql(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
  );`);

  await executeSql(`CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    category_id INTEGER,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
  );`);

  await executeSql(`CREATE TABLE IF NOT EXISTS tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE
  );`);

  await executeSql(`CREATE TABLE IF NOT EXISTS note_tags (
    note_id INTEGER,
    tag_id INTEGER,
    PRIMARY KEY (note_id, tag_id)
  );`);
}

export async function getAllNotes() {
  return executeSql(`SELECT * FROM notes ORDER BY created_at DESC;`);
}

export async function addNote(title: string, content: string) {
  await executeSql(
    `INSERT INTO notes (title, content, updated_at) VALUES (?, ?, datetime('now'));`,
    [title, content]
  );
}

