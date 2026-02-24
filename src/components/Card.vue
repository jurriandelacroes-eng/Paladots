<template>
  <div class="card">
    <div class="card-image">
      <img :src="image" :alt="title">
    </div>
    <div class="card-footer">
      <span class="card-title">{{ title }}</span>
      <button class="remove-btn" @click="$emit('remove')">✕</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  image: String,
  title: String
})

defineEmits(['remove'])
</script>

<style scoped>
.card {
  width: 150px;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.card-image {
  height: 120px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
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
}

.card-title {
  font-weight: 500;
  color: #333;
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