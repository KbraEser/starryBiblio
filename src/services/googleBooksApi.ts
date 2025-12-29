const GOOGLE_BOOKS_API_BASE = "https://www.googleapis.com/books/v1";

export interface Book {
  kind: string;
  id: string;
  etag: string;
  selfLink: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    industryIdentifiers?: { type: string; identifier: string }[];
    pageCount?: number;
    printType?: string;
    categories?: string[];
    averageRating?: number;
    ratingsCount?: number;
    maturityRating?: string;
    allowAnonLogging?: boolean;
    contentVersion?: string;
    imageLinks?: {
      smallThumbnail?: string;
      thumbnail?: string;
      large?: string;
      medium?: string;
      small?: string;
    };
    language?: string;
    previewLink?: string;
    infoLink?: string;
    canonicalVolumeLink?: string;
  };
  saleInfo?: {
    country?: string;
    saleability?: string;
    isEbook?: boolean;
    listPrice?: {
      amount?: number;
      currencyCode?: string;
    };
    retailPrice?: {
      amount?: number;
      currencyCode?: string;
    };
    buyLink?: string;
    offers?: Array<{
      buyLink?: string;
      listPrice?: {
        amount?: number;
        currencyCode?: string;
      };
      retailPrice?: {
        amount?: number;
        currencyCode?: string;
      };
    }>;
  };
  accessInfo?: {
    country?: string;
    viewability?: string;
    embeddable?: boolean;
    publicDomain?: boolean;
    textToSpeechPermission?: string;
    epub?: {
      isAvailable?: boolean;
    };
    pdf?: {
      isAvailable?: boolean;
    };
    webReaderLink?: string;
    accessViewStatus?: string;
    quoteSharingAllowed?: boolean;
  };
}

export interface BookResponse {
  kind: string;
  totalItems: number;
  items?: Book[];
}

export interface BookSearchParams {
  q: string;
  maxResults?: number;
  startIndex?: number;
  category?: string;
  filter?: "ebooks" | "free-ebooks" | "paid-ebooks" | "partial" | "full";
  langRestrict?: string;
  printType?: "all" | "books" | "magazines";
  orderBy?: "relevance" | "newest";
  projection?: "full" | "lite";
}

class GoogleBooksApi {
  private apiKey?: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;
  }

  private async request<T>(
    endpoint: string,
    params?: Record<string, string | number | undefined>
  ): Promise<T> {
    const url = new URL(`${GOOGLE_BOOKS_API_BASE}${endpoint}`);

    if (this.apiKey) {
      url.searchParams.append("key", this.apiKey);
    }

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    try {
      const response = await fetch(url.toString());
      if (!response.ok) {
        throw new Error(
          `API error! status: ${response.status} ${response.statusText}`
        );
      }
      return await response.json();
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  async searchBooks(params: BookSearchParams): Promise<BookResponse> {
    if (!params.q || params.q.trim() === "") {
      throw new Error("Arama sorgusu (q) boş olamaz");
    }

    const searchParams: Record<string, string | number | undefined> = {
      q: params.q,
    };

    if (params.maxResults !== undefined) {
      searchParams.maxResults = params.maxResults;
    }
    if (params.startIndex !== undefined) {
      searchParams.startIndex = params.startIndex;
    }
    if (params.category) {
      searchParams.category = params.category;
    }
    if (params.filter) {
      searchParams.filter = params.filter;
    }
    if (params.langRestrict) {
      searchParams.langRestrict = params.langRestrict;
    }
    if (params.printType) {
      searchParams.printType = params.printType;
    }
    if (params.orderBy) {
      searchParams.orderBy = params.orderBy;
    }
    if (params.projection) {
      searchParams.projection = params.projection;
    }

    return this.request<BookResponse>("/volumes", searchParams);
  }

  async getBookById(volumeId: string): Promise<Book> {
    return this.request<Book>(`/volumes/${volumeId}`);
  }

  async getPopularBooks(maxResults: number = 20): Promise<BookResponse> {
    return this.request<BookResponse>(`/volumes`, {
      q: "popular",
      maxResults,
    });
  }
  async getBooksByCategory(
    category: string,
    maxResults: number = 20
  ): Promise<BookResponse> {
    return this.request<BookResponse>(`/volumes`, {
      q: `subject:${category}`,
      maxResults,
    });
  }
  async getBooksByAuthor(
    author: string,
    maxResults: number = 20
  ): Promise<BookResponse> {
    return this.request<BookResponse>(`/volumes`, {
      q: `inauthor:${author}`,
      maxResults,
    });
  }
  async getBooksByTitle(
    title: string,
    maxResults: number = 20
  ): Promise<BookResponse> {
    return this.request<BookResponse>(`/volumes`, {
      q: `intitle:${title}`,
      maxResults,
    });
  }
  async getSuggestions(
    searchQuery: string,
    maxResults: number = 5
  ): Promise<Book[]> {
    if (!searchQuery.trim()) {
      return [];
    }
    const response = await this.request<BookResponse>(`/volumes`, {
      q: `intitle:${searchQuery}`,
      maxResults,
    });

    const books = response.items || [];
    const queryLower = searchQuery.toLowerCase();

    const filteredBooks = books.filter((book) =>
      book.volumeInfo.title.toLowerCase().includes(queryLower)
    );

    const sortedBooks = filteredBooks.sort((a, b) => {
      const aTitle = a.volumeInfo.title.toLowerCase();
      const bTitle = b.volumeInfo.title.toLowerCase();
      const aStarts = aTitle.startsWith(queryLower);
      const bStarts = bTitle.startsWith(queryLower);

      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return 0;
    });

    return sortedBooks.slice(0, maxResults);
  }
}

export const googleBooksApi = new GoogleBooksApi();
