// src/hooks/useBooks.ts
import { useState, useCallback } from 'react';
import { getAllBooks, insertBook, updateBook, updateBookStatus, deleteBook, importBooksFromAPI } from '../db';
import { Book } from '../types/Types';

export const useBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async ()=> {
    setLoading(true);
    const data = await getAllBooks();
    setBooks(data);
    setLoading(false);
  }, []);

  const add = useCallback(async (title:string, author?:string) => {
    await insertBook(title, author);
    await load();
  }, [load]);

  const edit = useCallback(async (id:number, title:string, author?:string, status?:Book['status'])=>{
    await updateBook(id, title, author, status);
    await load();
  }, [load]);

  const cycleStatus = useCallback(async (id:number, current:Book['status'])=>{
    const next = current === 'planning' ? 'reading' : current === 'reading' ? 'done' : 'planning';
    await updateBookStatus(id, next);
    await load();
  }, [load]);

  const remove = useCallback(async (id:number)=>{
    await deleteBook(id);
    await load();
  }, [load]);

  const importAPI = useCallback(async (url:string)=>{
    setLoading(true);
    await importBooksFromAPI(url);
    await load();
    setLoading(false);
  }, [load]);

  return { books, loading, load, add, edit, cycleStatus, remove, importAPI };
};
