

<script setup lang="ts">
import { ref, watch } from 'vue';

interface Author { id: number; name: string; country: string }

const props = defineProps<{
  authors: Author[];
  modelValue: number | null;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | null): void;
  (e: 'change', value: number | null): void;
}>();

const localSelected = ref<number | null>(props.modelValue);

watch(
  () => props.modelValue,
  (v) => {
    localSelected.value = v;
  }
);

watch(localSelected, (v) => emit('update:modelValue', v));

function onChange() {
  emit('change', localSelected.value);
}
</script>

<template>
  <div class="form-section">
    <h2>Search Books by Author</h2>
    <div class="author-search-form">
      <div class="form-group">
        <label for="author-search">Select Author:</label>
        <select id="author-search" v-model.number="localSelected" class="search-select" @change="onChange">
          <option value="">Select an author to search</option>
          <option v-for="author in authors" :key="author.id" :value="author.id">
            {{ author.name }} ({{ author.country }})
          </option>
        </select>
      </div>
      
    </div>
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

.author-search-form {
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

.form-group select {
  padding: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.form-group select:focus {
  outline: 1px solid #000;
}

.search-select {
  width: 100%;
}

</style>
