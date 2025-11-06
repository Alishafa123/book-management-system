

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import AddBookForm from '~/components/AddBookForm.vue';
import AuthorSearch from '~/components/AuthorSearch.vue';
import BooksList from '~/components/BooksList.vue';
import { getBooks, createBook, getAuthors, getAuthorById, deleteBook, updateBook, type Book, type Author } from '~/utils/api';

const books = ref<Book[]>([]);
const authors = ref<Author[]>([]);
const authorBooks = ref<Book[]>([]);
const selectedAuthorId = ref<number | null>(null);

const newBook = ref({
  title: '',
  year: new Date().getFullYear(),
  authorId: null as number | null,
});

const editingId = ref<number | null>(null);

const displayBooks = computed(() => {
  if (selectedAuthorId.value && authorBooks.value.length > 0) {
    return authorBooks.value;
  }
  return books.value;
});

const fetchBooks = async () => {
  try {
    books.value = await getBooks();
  } catch (err: any) {
    console.error('Failed to load books:', err);
  }
};

const fetchAuthors = async () => {
  try {
    authors.value = await getAuthors();
  } catch (err: any) {
    console.error('Failed to load authors:', err);
  }
};

async function handleAddBookFromChild(payload: { title: string; year: number; authorId: number }) {
  try {
    await createBook(payload);
    newBook.value = { title: '', year: new Date().getFullYear(), authorId: null };
    await fetchBooks();
  } catch (err: any) {
    console.error('Error adding book:', err);
  }
}

function handleEditBookFromList(book: Book) {
  editingId.value = book.id ?? null;
  newBook.value = { title: book.title, year: book.year, authorId: book.authorId };
}

async function handleUpdateBookFromChild(payload: { id: number; title: string; year: number; authorId: number }) {
  try {
    await updateBook(payload.id, { title: payload.title, year: payload.year, authorId: payload.authorId });
    newBook.value = { title: '', year: new Date().getFullYear(), authorId: null };
    editingId.value = null;
    await fetchBooks();
    if (selectedAuthorId.value) await handleAuthorSearch();
  } catch (err: any) {
    console.error('Error updating book:', err);
  }
}

const handleAuthorSearch = async () => {
  if (!selectedAuthorId.value) {
    authorBooks.value = [];
    return;
  }
  try {
    const author = await getAuthorById(selectedAuthorId.value);
    authorBooks.value = author.books || [];
  } catch (err: any) {
    console.error('Error fetching author books:', err);
    authorBooks.value = [];
  }
};

const handleDeleteBook = async (bookId: number) => {
  if (!confirm('Are you sure you want to delete this book?')) return;
  try {
    await deleteBook(bookId);
    await fetchBooks();
    if (selectedAuthorId.value) await handleAuthorSearch();
  } catch (err: any) {
    console.error('Error deleting book:', err);
  }
};

onMounted(() => {
  fetchBooks();
  fetchAuthors();
});
</script>

<template>
  <div class="container">
    <header class="header">
      <h1>Book Management System</h1>
    </header>

    <div class="top-cards">
      <AddBookForm
        :authors="authors"
        v-model="newBook"
        :editingId="editingId"
        @add-book="handleAddBookFromChild"
        @update-book="handleUpdateBookFromChild"
      />

      <AuthorSearch
        :authors="authors"
        v-model="selectedAuthorId"
        @change="handleAuthorSearch"
      />
    </div>

    <BooksList
      :books="displayBooks"
      :totalCount="books.length"
      @delete-book="handleDeleteBook"
      @edit-book="handleEditBookFromList"
    />
  </div>
</template>

<style scoped>
.container {
  min-height: 100vh;
  background: #fff;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 30px;
  border-bottom: 1px solid #ddd;
  padding-bottom: 20px;
}

.header h1 {
  color: #000;
  font-size: 2rem;
  margin: 0;
  font-weight: normal;
}

.top-cards {
  max-width: 1200px;
  margin: 0 auto 30px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

@media (max-width: 768px) {
  .top-cards {
    grid-template-columns: 1fr;
  }
  
  .header h1 {
    font-size: 1.5rem;
  }
}
</style>

