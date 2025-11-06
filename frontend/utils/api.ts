export interface Book {
  id?: number;
  title: string;
  year: number;
  authorId: number;
  author?: {
    id: number;
    name: string;
    country: string;
  };
}

export interface Author {
  id?: number;
  name: string;
  country: string;
}

export async function getBooks(): Promise<Book[]> {
  const response = await fetch(`http://localhost:3001/books`);
  if (!response.ok) {
    throw new Error('Failed to fetch books');
  }
  return response.json();
}

export async function createBook(book: Omit<Book, 'id' | 'author'>): Promise<Book> {
  const response = await fetch(`http://localhost:3001/books`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(book),
  });
  if (!response.ok) {
    throw new Error('Failed to create book');
  }
  return response.json();
}

export async function getAuthors(): Promise<Author[]> {
  const response = await fetch(`http://localhost:3001/authors`);
  if (!response.ok) {
    throw new Error('Failed to fetch authors');
  }
  return response.json();
}

export async function getAuthorById(id: number): Promise<Author & { books: Book[] }> {
  const response = await fetch(`http://localhost:3001/authors?id=${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch author');
  }
  return response.json();
}

export async function deleteBook(id: number): Promise<void> {
  const response = await fetch(`http://localhost:3001/books/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete book');
  }
}

export async function updateBook(id: number, book: Omit<Book, 'id' | 'author'>): Promise<Book> {
  const response = await fetch(`http://localhost:3001/books/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(book),
  });
  if (!response.ok) {
    throw new Error('Failed to update book');
  }
  return response.json();
}

