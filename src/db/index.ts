import { Database } from "bun:sqlite";
import { migrate } from "./migrate";
import { seed } from "./seed";

let db: Database;

export function getDb(): Database {
  if (!db) {
    db = new Database("riskfy.db");
    db.exec("PRAGMA journal_mode = WAL");
    db.exec("PRAGMA foreign_keys = ON");
    migrate(db);
    seed(db);
  }
  return db;
}
