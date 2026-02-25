<template>
  <div class="card" @dblclick="startEditing">
    <div class="card-image">
      <img :src="image" :alt="title">
      <button v-if="isEditing" class="change-image-btn" @click.stop="changeImage">
        Change Image
      </button>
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
        autofocus
      >
      <button class="remove-btn" @click="$emit('remove')">✕</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  image: String,
  title: String
})

const emit = defineEmits(['remove', 'update', 'change-image'])

const isEditing = ref(false)
const editableTitle = ref(props.title)

const startEditing = () => {
  isEditing.value = true
}

const saveEdit = () => {
  if (editableTitle.value.trim()) {
    emit('update', { title: editableTitle.value })
  } else {
    editableTitle.value = props.title
  }
  isEditing.value = false
}

const changeImage = () => {
  emit('change-image')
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
  cursor: pointer;
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-5px);
}

.card-image {
  height: 120px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.change-image-btn {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  cursor: pointer;
  white-space: nowrap;
}

.change-image-btn:hover {
  background: rgba(0, 0, 0, 0.9);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: white;
}

.card-title {
  font-weight: 500;
  color: #333;
}

.edit-title-input {
  width: 70%;
  padding: 4px;
  border: 1px solid #8B5CF6;
  border-radius: 4px;
  font-size: 0.9rem;
}

.remove-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ff4444;
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.remove-btn:hover {
  background: #cc0000;
}
</style>