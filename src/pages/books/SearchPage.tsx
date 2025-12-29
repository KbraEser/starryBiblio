import { useEffect, useState } from "react";
import { googleBooksApi, type Book } from "../../services/googleBooksApi";
import "./SearchPage.css";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Book[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    if (searchQuery.trim().length === 0) {
      setSuggestions([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      try {
        const result = await googleBooksApi.getSuggestions(searchQuery);
        setSuggestions(result);
      } catch (error) {
        console.error("Suggestions loading failed:", error);
        setSuggestions([]);
      }
    }, 100); // 300ms bekle

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSuggestionClick = (book: Book) => {
    setSearchQuery(book.volumeInfo.title);
    setSuggestions([]);
    navigate(`/books/${book.id}`);
  };

  return (
    <div className="search-page">
      <h1>Arama</h1>

      <input
        type="text"
        placeholder="Arama yapınız"
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
        }}
      />
      {searchQuery.length > 0 && suggestions.length > 0 && (
        <ul>
          {suggestions.map((book, i) => (
            <li key={book.id || i} onClick={() => handleSuggestionClick(book)}>
              {book.volumeInfo.title}
            </li>
          ))}
        </ul>
      )}
      <button type="submit">Ara</button>
    </div>
  );
};

export default SearchPage;
