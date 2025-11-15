import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('readinglist.db');

export const getDB = () => db;