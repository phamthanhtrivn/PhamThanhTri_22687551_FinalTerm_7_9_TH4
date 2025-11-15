import * as SQLite from "expo-sqlite";
import { Book } from "./types/Types";

const db = SQLite.openDatabaseSync("readinglist.db");

export const getDB = () => db;

export const initDB = async () => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT,
      status TEXT DEFAULT 'planning',
      created_at INTEGER
    );
  `);
};

export const getAllBooks = async (): Promise<Book[]> => {
  return await db.getAllAsync<Book>(
    "SELECT * FROM books ORDER BY created_at DESC"
  );
};

export const insertBook = async (
  title: string,
  author?: string,
  status: Book["status"] = "planning"
) => {
  const created_at = Date.now();
  await db.runAsync(
    "INSERT INTO books (title, author, status, created_at) VALUES (?, ?, ?, ?)",
    [title, author ?? null, status, created_at]
  );
};

export const updateBookStatus = async (id: number, status: Book["status"]) => {
  await db.runAsync("UPDATE books SET status=? WHERE id=?", [status, id]);
};

export const updateBook = async (
  id: number,
  title: string,
  author?: string,
  status?: Book["status"]
) => {
  await db.runAsync("UPDATE books SET title=?, author=?, status=? WHERE id=?", [
    title,
    author ?? null,
    status ?? "planning",
    id,
  ]);
};

export const seedBooks = async () => {
  const rows = await getAllBooks();
  if (rows.length === 0) {
    await insertBook("Clean Code", "Robert C. Martin");
    await insertBook("Atomic Habits", "James Clear");
    await insertBook("The Pragmatic Programmer", "Andrew Hunt");
  }
};

export const deleteBook = async (id:number) => {
  await db.runAsync('DELETE FROM books WHERE id=?', [id]);
};
