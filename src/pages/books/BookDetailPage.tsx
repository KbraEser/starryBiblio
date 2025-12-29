import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useGoogleBooks } from "../../hooks/useGoogleBooks";
import type { Book } from "../../services/googleBooksApi";

const BookDetailPage = () => {
  const { id } = useParams();
  const { getBookById } = useGoogleBooks();
  const [book, setBook] = useState<Book | null>(null);
  useEffect(() => {
    if (id) {
      getBookById(id)
        .then((book) => {
          setBook(book);
        })
        .catch((error) => {
          console.error("Book detail loading failed:", error);
        });
    }
  }, [id]);

  return (
    <div className="book-detail-page">
      <h1>{book?.volumeInfo?.title}</h1>
      <img
        src={book?.volumeInfo?.imageLinks?.small}
        alt={book?.volumeInfo?.title}
      />
    </div>
  );
};

export default BookDetailPage;
