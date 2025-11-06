<script setup lang="ts">
interface Author { id: number; name: string; country: string }
interface Book { id?: number; title: string; year: number; authorId: number; author?: Author }

const props = defineProps<{
  book: Book;
}>();

const emit = defineEmits<{
  (e: 'delete-book', id: number): void;
  (e: 'edit-book', book: Book): void;
}>();

function onDelete() {
  if (props.book.id != null) emit('delete-book', props.book.id);
}

function onEdit() {
  emit('edit-book', props.book);
}
</script>

<template>
  <div class="book-card">
    <div class="book-info">
      <h3 class="book-title">{{ book.title }}</h3>
      <p class="book-year">Year: {{ book.year }}</p>
      <p class="book-author" v-if="book.author">
        Author: {{ book.author.name }} ({{ book.author.country }})
      </p>
      <p class="book-author" v-else>
        Author ID: {{ book.authorId }}
      </p>
    </div>
    <button @click="onEdit" class="delete-btn">Update</button>
    <button @click="onDelete" class="delete-btn">Delete</button>

  </div>
</template>

<style scoped>
.book-card {
  background: #fff;
  border: 1px solid #ddd;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.book-info {
  flex: 1;
}

.delete-btn {
  padding: 8px 16px;
  background: #fff;
  color: #000;
  border: 1px solid #000;
  font-size: 0.9rem;
  cursor: pointer;
  white-space: nowrap;
}

.delete-btn:hover:not(:disabled) {
  background: #f5f5f5;
}

.delete-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.book-title {
  margin: 0 0 10px 0;
  color: #000;
  font-size: 1.1rem;
  font-weight: normal;
}

.book-year {
  margin: 5px 0;
  color: #666;
}

.book-author {
  margin: 5px 0;
  color: #666;
}

@media (max-width: 768px) {
  .book-card {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .delete-btn {
    align-self: flex-end;
  }
}
</style>
