import Database from "better-sqlite3";

const db = new Database("freaky-fashion.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        brand TEXT NOT NULL,
        image TEXT NOT NULL, 
        sku TEXT UNIQUE NOT NULL,
        price INTEGER NOT NULL CHECK(price > 0),
        slug TEXT UNIQUE NOT NULL,
        publication_date TEXT
    )
`);

export default db;
