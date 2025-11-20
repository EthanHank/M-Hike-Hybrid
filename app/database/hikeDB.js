import * as SQLite from "expo-sqlite";

// This file handles the SQLite database setup and provides helper functions for queries.

// Opens the "mHike.db" database asynchronously.
const dbPromise = SQLite.openDatabaseAsync("mHike.db");

// Initializes the database, creating the 'hikes' table if it doesn't exist.
export const initDB = async () => {
  const db = await dbPromise;
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS hikes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      date TEXT NOT NULL,
      parking TEXT NOT NULL,
      length TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      description TEXT,
      weather TEXT,
      terrain TEXT
    );
  `);
};

// Helper to execute a SQL query that returns data (SELECT).
export const executeSqlAsync = async (sql, params = []) => {
  const db = await dbPromise;
  return await db.getAllAsync(sql, params);
};

// Helper to execute a SQL query that modifies data (INSERT, UPDATE, DELETE).
export const runSqlAsync = async (sql, params = []) => {
  const db = await dbPromise;
  return await db.runAsync(sql, params);
};

// Exports the database promise for global use.
export default dbPromise;
