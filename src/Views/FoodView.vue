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
          <input v-model="newCard.name" type="text" placeholder="e.g., Burger" @keyup.enter="addCard">
        </div>
        <div class="form-group">
          <label>Image URL (optional):</label>
          <input v-model="newCard.image" type="text" placeholder="https://... or leave empty" @keyup.enter="addCard">
          <small style="color: #666; display: block; margin-top: 5px;">Use any image URL from the internet</small>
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

// Default cards with reliable Pexels food images in correct order
const defaultCards = [
  { 
    id: 1,
    title: 'Apple', 
    image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?w=150&h=150&fit=crop'
  },
  { 
    id: 2,
    title: 'Pizza', 
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?w=150&h=150&fit=crop'
  },
  { 
    id: 3,
    title: 'Burger', 
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?w=150&h=150&fit=crop'
  }
]

// Load cards from localStorage or use defaults
const loadCards = () => {
  const saved = localStorage.getItem(storageKey.value)
  if (saved) {
    // Check if this is old corrupted data
    const parsed = JSON.parse(saved)
    // If it has only 2 items or has duplicate ids, use defaults
    if (parsed.length < 3 || parsed[0].id === parsed[1].id) {
      return defaultCards
    }
    return parsed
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
    pageItems.value.push({
      id: pageItems.value.length + 1,
      title: newCard.value.name,
      image: newCard.value.image || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=150&h=150&fit=crop'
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
</script>

<style scoped src="./FoodView.css"></style>