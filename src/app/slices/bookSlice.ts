import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  googleBooksApi,
  type BookResponse,
  type BookSearchParams,
  type Book,
} from "../../services/googleBooksApi";

interface BookState {
  books: Book[];
  searchResults: Book[];
  totalItems: number;
  searchQuery: string;
  selectedBook: Book | null;
  myBooks: Book[];
  popularBooks: Book[];
  categoryBooks: Record<string, Book[]>;
  isLoading: boolean;
  isSearching: boolean;
  isFetchingBooks: boolean;
  error: string | null;
}

const initialState: BookState = {
  books: [],
  searchResults: [],
  totalItems: 0,
  searchQuery: "",
  selectedBook: null,
  myBooks: [],
  popularBooks: [],
  categoryBooks: {},
  isLoading: false,
  isSearching: false,
  isFetchingBooks: false,
  error: null,
};

export const searchBooks = createAsyncThunk<
  BookResponse,
  BookSearchParams,
  {
    rejectValue: string;
  }
>("books/searchBooks", async (params, { rejectWithValue }) => {
  try {
    const response = await googleBooksApi.searchBooks(params);
    return response;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Kitap arama başarısız oldu"
    );
  }
});

export const getBookById = createAsyncThunk<
  Book,
  string,
  { rejectValue: string }
>("books/getBookById", async (volumeId, { rejectWithValue }) => {
  try {
    const book = await googleBooksApi.getBookById(volumeId);
    return book;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Kitap detayları alınamadı"
    );
  }
});

export const getPopularBooks = createAsyncThunk<
  BookResponse,
  number | undefined,
  { rejectValue: string }
>("books/getPopularBooks", async (maxResults, { rejectWithValue }) => {
  try {
    const response = await googleBooksApi.getPopularBooks(maxResults);
    return response;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Popüler kitaplar alınamadı"
    );
  }
});

export const getBooksByCategory = createAsyncThunk<
  BookResponse,
  { category: string; maxResults?: number },
  { rejectValue: string }
>(
  "books/getBooksByCategory",
  async ({ category, maxResults }, { rejectWithValue }) => {
    try {
      const response = await googleBooksApi.getBooksByCategory(
        category,
        maxResults
      );
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Kategori kitapları alınamadı"
      );
    }
  }
);

export const getBooksByAuthor = createAsyncThunk<
  BookResponse,
  { author: string; maxResults?: number },
  { rejectValue: string }
>(
  "books/getBooksByAuthor",
  async ({ author, maxResults }, { rejectWithValue }) => {
    try {
      const response = await googleBooksApi.getBooksByAuthor(
        author,
        maxResults
      );
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Yazar kitapları alınamadı"
      );
    }
  }
);

export const getBooksByTitle = createAsyncThunk<
  BookResponse,
  { title: string; maxResults?: number },
  { rejectValue: string }
>(
  "books/getBooksByTitle",
  async ({ title, maxResults }, { rejectWithValue }) => {
    try {
      const response = await googleBooksApi.getBooksByTitle(title, maxResults);
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Başlık kitapları alınamadı"
      );
    }
  }
);

export const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    // Clear search results
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.totalItems = 0;
      state.searchQuery = "";
      state.error = null;
    },

    clearSelectedBook: (state) => {
      state.selectedBook = null;
    },

    addToMyBooks: (state, action: PayloadAction<Book>) => {
      const exists = state.myBooks.some(
        (book) => book.id === action.payload.id
      );
      if (!exists) {
        state.myBooks.push(action.payload);
      }
    },

    removeFromMyBooks: (state, action: PayloadAction<string>) => {
      state.myBooks = state.myBooks.filter(
        (book) => book.id !== action.payload
      );
    },

    updateBook: (state, action: PayloadAction<Book>) => {
      const { id, ...updates } = action.payload;
      const index = state.books.findIndex((book) => book.id === id);
      if (index !== -1) {
        state.books[index] = { ...state.books[index], ...updates };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Search Books
      .addCase(searchBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.searchResults = action.payload.items || [];
        state.totalItems = action.payload.totalItems;
        state.searchQuery = action.meta.arg.q;
      })
      .addCase(searchBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Kitap arama başarısız oldu";
        state.searchResults = [];
        state.totalItems = 0;
      });
    // Get Book By Id
    builder
      .addCase(getBookById.pending, (state) => {
        state.isFetchingBooks = true;
        state.error = null;
      })
      .addCase(getBookById.fulfilled, (state, action) => {
        state.isFetchingBooks = false;
        state.selectedBook = action.payload;
      })
      .addCase(getBookById.rejected, (state, action) => {
        state.isFetchingBooks = false;
        state.error = action.payload || "Kitap detayları alınamadı";
        state.selectedBook = null;
      });
    // Get Popular Books
    builder
      .addCase(getPopularBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getPopularBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.popularBooks = action.payload.items || [];
      })
      .addCase(getPopularBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Popüler kitaplar alınamadı";
      });
    // Get Books By Category
    builder
      .addCase(getBooksByCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getBooksByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        const category = action.meta.arg.category;
        state.categoryBooks[category] = action.payload.items || [];
      })
      .addCase(getBooksByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Kategori kitapları alınamadı";
      });
    // Get Books By Author
    builder
      .addCase(getBooksByAuthor.pending, (state) => {
        state.isSearching = true;
        state.error = null;
      })
      .addCase(getBooksByAuthor.fulfilled, (state, action) => {
        state.isSearching = false;
        state.searchResults = action.payload.items || [];
        state.totalItems = action.payload.totalItems;
      })
      .addCase(getBooksByAuthor.rejected, (state, action) => {
        state.isSearching = false;
        state.error = action.payload || "Yazar kitapları alınamadı";
      });
    // Get Books By Title
    builder
      .addCase(getBooksByTitle.pending, (state) => {
        state.isSearching = true;
        state.error = null;
      })
      .addCase(getBooksByTitle.fulfilled, (state, action) => {
        state.isSearching = false;
        state.searchResults = action.payload.items || [];
        state.totalItems = action.payload.totalItems;
      })
      .addCase(getBooksByTitle.rejected, (state, action) => {
        state.isSearching = false;
        state.error = action.payload || "Başlık kitapları alınamadı";
      });
  },
});

export const {
  clearSearchResults,
  clearSelectedBook,
  addToMyBooks,
  removeFromMyBooks,
  updateBook,
} = bookSlice.actions;
export default bookSlice.reducer;
