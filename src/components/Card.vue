<template>
  <div class="card">
    <div class="card-image">
      <img :src="image" :alt="title">
      <!-- Removed the @click and overlay text -->
    </div>
    <div class="card-footer">
      <div v-if="!isEditing" class="card-title">{{ title }}</div>
      <input 
        v-else 
        v-model="editableTitle" 
        class="edit-title-input"
        @keyup.enter="saveEdit"
        @blur="saveEdit"
        @click.stop
        type="text"
        ref="titleInput"
        autofocus
      >
      <div class="card-actions">
        <button class="edit-btn" @click.stop="startEditing">EDIT</button>
        <button class="remove-btn" @click.stop="$emit('remove')">✕</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({
  image: String,
  title: String
})

const emit = defineEmits(['remove', 'update'])

const isEditing = ref(false)
const editableTitle = ref(props.title)
const titleInput = ref(null)

const startEditing = () => {
  isEditing.value = true
  nextTick(() => {
    if (titleInput.value) {
      titleInput.value.focus()
    }
  })
}

const saveEdit = () => {
  if (editableTitle.value.trim() && editableTitle.value !== props.title) {
    emit('update', { title: editableTitle.value })
  }
  isEditing.value = false
}
</script>

<style scoped>
.card {
  position: relative;
  width: 150px;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.card-image {
  height: 120px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: white;
  position: relative;
}

.card-title {
  font-weight: 500;
  color: #333;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.9rem;
}

.edit-title-input {
  width: 70%;
  padding: 4px 8px;
  border: 2px solid #8B5CF6;
  border-radius: 4px;
  font-size: 0.9rem;
  outline: none;
}

.edit-title-input:focus {
  border-color: #7C3AED;
}

.card-actions {
  display: flex;
  gap: 5px;
}

.edit-btn {
  padding: 4px 8px;
  background: #504c4c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.7rem;
  font-weight: bold;
  letter-spacing: 0.5px;
  transition: background-color 0.2s;
}

.edit-btn:hover {
  background: #504c4c;
}

.remove-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #504c4c;
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.remove-btn:hover {
  background: #504c4c;
}

/* Responsive */
@media (max-width: 600px) {
  .card {
    width: 140px;
  }
  
  .card-image {
    height: 110px;
  }
  
  .edit-btn {
    padding: 3px 6px;
    font-size: 0.65rem;
  }
}
</style>