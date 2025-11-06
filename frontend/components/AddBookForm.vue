<script setup lang="ts">
import { reactive, watch } from 'vue';

interface Author { id: number; name: string; country: string }
interface NewBookPayload { title: string; year: number; authorId: number | null }

const props = defineProps<{
  authors: Author[];
  modelValue: NewBookPayload;
  editingId?: number | null;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: NewBookPayload): void;
  (e: 'add-book', value: Required<NewBookPayload>): void;
  (e: 'update-book', value: { id: number; title: string; year: number; authorId: number }): void;
}>();

const localBook = reactive<NewBookPayload>({
  title: props.modelValue.title,
  year: props.modelValue.year,
  authorId: props.modelValue.authorId,
});

watch(
  () => props.modelValue,
  (v) => {
    localBook.title = v.title;
    localBook.year = v.year;
    localBook.authorId = v.authorId;
  },
  { deep: true }
);

watch(localBook, (v) => emit('update:modelValue', { ...v }), { deep: true });

function onSubmit() {
  if (!localBook.title || !localBook.year || !localBook.authorId) return;
  if (props.editingId != null) {
    emit('update-book', { id: props.editingId, title: localBook.title, year: localBook.year, authorId: localBook.authorId });
  } else {
    emit('add-book', { title: localBook.title, year: localBook.year, authorId: localBook.authorId });
  }
}
</script>

<template>
  <div class="form-section">
    <h2>{{ props.editingId != null ? 'Update Book' : 'Add New Book' }}</h2>
    <form @submit.prevent="onSubmit" class="book-form">
      <div class="form-group">
        <label for="title">Title:</label>
        <input id="title" v-model="localBook.title" type="text" required placeholder="Enter book title" />
      </div>

      <div class="form-group">
        <label for="year">Year:</label>
        <input id="year" v-model.number="localBook.year" type="number" required min="1900" max="2025" placeholder="Enter publication year" />
      </div>

      <div class="form-group">
        <label for="author">Author:</label>
        <select id="author" v-model.number="localBook.authorId" required :disabled="authors.length === 0">
          <option value="">Select an author</option>
          <option v-for="author in authors" :key="author.id" :value="author.id">
            {{ author.name }} ({{ author.country }})
          </option>
        </select>
      </div>

      <button type="submit" class="submit-btn">
        {{ props.editingId != null ? 'Update Book' : 'Add Book' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.form-section {
  background: #fff;
  border: 1px solid #ddd;
  padding: 20px;
}

select {
  background-color: #fff;
}


.form-section h2 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #000;
  font-size: 1.2rem;
  font-weight: normal;
  border-bottom: 1px solid #ddd;
  padding-bottom: 10px;
}

.book-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-weight: normal;
  color: #000;
}

.form-group input,
.form-group select {
  padding: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.form-group input:focus,
.form-group select:focus {
  outline: 1px solid #000;
}

.form-group select:disabled {
  background-color: #f5f5f5;
  cursor: not-allowed;
}

.submit-btn {
  padding: 10px 20px;
  background: #fff;
  color: #000;
  border: 1px solid #000;
  font-size: 1rem;
  cursor: pointer;
}

.submit-btn:hover:not(:disabled) {
  background: #f5f5f5;
}

</style>
