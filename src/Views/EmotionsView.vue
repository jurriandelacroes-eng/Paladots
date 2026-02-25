<template>
  <div class="emotions-page">
    <!-- Top bar with settings ONLY -->
    <div class="top-bar">
      <router-link to="/settings" class="settings-btn">⚙️ settings</router-link>
    </div>

    <!-- Navigation Component -->
    <Navigation />

    <!-- Main Content -->
    <div class="content">
      <!-- Page title (dynamic for custom pages) -->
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
          <input v-model="newCard.name" type="text" placeholder="e.g., Happy" @keyup.enter="addCard">
        </div>
        <div class="form-group">
          <label>Image URL (optional):</label>
          <input v-model="newCard.image" type="text" placeholder="https://...">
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
import { ref, computed } from 'vue'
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

// Determine page title
const pageTitle = computed(() => {
  if (props.isCustomPage) {
    return props.customPageName
  }
  return 'EMOTIONS'
})

// Store cards for this page
const pageItems = ref([
  { 
    id: 1,
    title: props.isCustomPage ? 'Feeling 1' : 'Happy', 
    image: ''
  },
  { 
    id: 2,
    title: props.isCustomPage ? 'Feeling 2' : 'Sad', 
    image: ''
  },
  { 
    id: 3,
    title: props.isCustomPage ? 'Feeling 3' : 'Excited', 
    image: ''
  }
])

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
      image: newCard.value.image || ''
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
    pageItems.value[index].image = newImage
  }
}
</script>

<style scoped src="./EmotionsView.css"></style>