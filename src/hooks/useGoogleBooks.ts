import { useState, useCallback } from "react";
import { googleBooksApi } from "../services/googleBooksApi";
import type { BookSearchParams } from "../services/googleBooksApi";

export const useGoogleBooks = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchBooks = useCallback(async (params: BookSearchParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await googleBooksApi.searchBooks(params);
      return result;
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Kitaplar yüklenirken bir hata oluştu";
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getBookById = useCallback(async (bookId: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await googleBooksApi.getBookById(bookId);
      return result;
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Kitap yüklenirken bir hata oluştu";
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getPopularBooks = useCallback(async (maxResults: number = 20) => {
    setLoading(true);
    setError(null);
    try {
      const result = await googleBooksApi.getPopularBooks(maxResults);
      return result;
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Popüler kitaplar yüklenirken bir hata oluştu";
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getBooksByCategory = useCallback(
    async (category: string, maxResults: number = 20) => {
      setLoading(true);
      setError(null);
      try {
        const result = await googleBooksApi.getBooksByCategory(
          category,
          maxResults
        );
        return result;
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Kitaplar yüklenirken bir hata oluştu";
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    loading,
    error,
    searchBooks,
    getBookById,
    getPopularBooks,
    getBooksByCategory,
  };
};
