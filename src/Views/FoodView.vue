<template>
  <div class="food-page">
    <!-- Top bar with settings ONLY -->
    <div class="top-bar">
      <router-link to="/settings" class="settings-btn">⚙️ settings</router-link>
    </div>

    <!-- Navigation Component -->
    <Navigation />

    <!-- Main Content -->
    <div class="content">
      <!-- Page title -->
      <div class="page-header">
        <h1 class="page-title">{{ pageTitle }}</h1>
      </div>

      <!-- Cards Grid -->
      <div class="cards-grid">
        <Card
          v-for="(item, index) in pageItems"
          :key="item.id"
          :title="item.title"
          :image="item.image"
          @remove="removeItem(index)"
          @update="(updates) => updateCard(index, updates)"
          @change-image="(newImage) => changeCardImage(index, newImage)"
        />
        <!-- ADD card button -->
        <div class="card add-card" @click="showAddCardModal = true">
          <div class="add-card-content">
            <span class="plus">+</span>
            <span>ADD</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Card Modal -->
    <div v-if="showAddCardModal" class="modal-overlay" @click.self="showAddCardModal = false">
      <div class="modal-content">
        <h2>Add New Card to {{ pageTitle }}</h2>
        <div class="form-group">
          <label>Card Name:</label>
          <input v-model="newCard.name" type="text" placeholder="e.g., Pizza" @keyup.enter="addCard">
        </div>
        <div class="form-group">
          <label>Image Path (from /images/food/):</label>
          <input v-model="newCard.image" type="text" placeholder="e.g., pizza.jpg" @keyup.enter="addCard">
          <small style="color: #666; display: block; margin-top: 5px;">Put images in public/images/food/ folder</small>
        </div>
        <div class="modal-actions">
          <button class="cancel-btn" @click="showAddCardModal = false">Cancel</button>
          <button class="add-btn" @click="addCard">ADD</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import Card from '../components/Card.vue'
import Navigation from '../components/Navigation.vue'

const route = useRoute()

// Props for custom pages
const props = defineProps({
  customPageName: {
    type: String,
    default: ''
  },
  isCustomPage: {
    type: Boolean,
    default: false
  },
  pageId: {
    type: String,
    default: ''
  }
})

// Determine page title and storage key
const pageTitle = computed(() => {
  if (props.isCustomPage) {
    return props.customPageName
  }
  return 'FOOD'
})

const storageKey = computed(() => {
  return props.isCustomPage ? `custom_${props.pageId}` : 'food_page'
})

// Default cards with pizza image
const defaultCards = [
  { 
    id: 1,
    title: 'Pizza', 
    image: '/images/food/pizza.jpg'  // ← Your pizza image will show here
  },
  { 
    id: 2,
    title: 'Apple', 
    image: ''  // No image yet
  }
]

// Load cards from localStorage or use defaults
const loadCards = () => {
  const saved = localStorage.getItem(storageKey.value)
  if (saved) {
    return JSON.parse(saved)
  }
  return defaultCards
}

// Initialize cards
const pageItems = ref(loadCards())

// Save cards whenever they change
watch(pageItems, (newCards) => {
  localStorage.setItem(storageKey.value, JSON.stringify(newCards))
}, { deep: true })

// Modal state
const showAddCardModal = ref(false)

// New card form
const newCard = ref({
  name: '',
  image: ''
})

// Add new card
const addCard = () => {
  if (newCard.value.name.trim()) {
    // Format image path - add /images/food/ prefix if just filename
    let imagePath = newCard.value.image
    if (imagePath && !imagePath.startsWith('/') && !imagePath.startsWith('http')) {
      imagePath = `/images/food/${imagePath}`
    }
    
    pageItems.value.push({
      id: pageItems.value.length + 1,
      title: newCard.value.name,
      image: imagePath || ''
    })
    
    // Reset form
    newCard.value = { name: '', image: '' }
    showAddCardModal.value = false
  }
}

// Remove card
const removeItem = (index) => {
  if (pageItems.value.length > 1) {
    pageItems.value.splice(index, 1)
  }
}

// Update card
const updateCard = (index, updates) => {
  if (pageItems.value[index]) {
    pageItems.value[index] = {
      ...pageItems.value[index],
      ...updates
    }
  }
}

// Change card image
const changeCardImage = (index, newImage) => {
  if (pageItems.value[index]) {
    // Format image path
    let imagePath = newImage
    if (imagePath && !imagePath.startsWith('/') && !imagePath.startsWith('http')) {
      imagePath = `/images/food/${imagePath}`
    }
    pageItems.value[index].image = imagePath
  }
}
</script>

<style scoped src="./FoodView.css"></style>