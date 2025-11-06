

<script setup lang="ts">
import BookCard from '~/components/BookCard.vue';

interface Author { id: number; name: string; country: string }
interface Book { id?: number; title: string; year: number; authorId: number; author?: Author }

defineProps<{
  books: Book[];
  totalCount: number;
}>();

defineEmits<{
  (e: 'delete-book', id: number): void;
  (e: 'edit-book', book: Book): void;
}>();
</script>

<template>
  <div class="books-section">
    <h2>All Books ({{ books.length }} of {{ totalCount }})</h2>

    <div class="books-scroll-container">
      <div v-if="totalCount === 0" class="empty-state">
        No books found. Add your first book above!
      </div>
      <div v-else-if="books.length === 0" class="empty-state">
        No books to display.
      </div>
      <div v-else class="books-list">
        <BookCard
          v-for="book in books"
          :key="book.id"
          :book="book"
          :deleting="false"
          @delete-book="$emit('delete-book', $event)"
          @edit-book="$emit('edit-book', $event)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.books-section {
  max-width: 1160px;
  margin: 0 auto;
  background: #fff;
  border: 1px solid #ddd;
  padding: 20px;
}

.books-section h2 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #000;
  font-size: 1.2rem;
  font-weight: normal;
  border-bottom: 1px solid #ddd;
  padding-bottom: 10px;
}

.books-scroll-container {
  max-height: 600px;
  overflow-y: auto;
  margin-top: 20px;
}

.books-scroll-container::-webkit-scrollbar {
  width: 8px;
}

.books-scroll-container::-webkit-scrollbar-track {
  background: #f5f5f5;
}

.books-scroll-container::-webkit-scrollbar-thumb {
  background: #ccc;
}

.loading,
.empty-state {
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 1rem;
}

.books-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
