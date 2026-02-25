<template>
  <div class="people-page">
    <!-- Top bar with settings ONLY -->
    <div class="top-bar">
      <router-link to="/settings" class="settings-btn">⚙️ settings</router-link>
    </div>

    <!-- Navigation Component (handles all tabs including dynamic pages) -->
    <Navigation />

    <!-- Main Content -->
    <div class="content">
      <!-- Page title -->
      <div class="page-header">
        <h1 class="page-title">PEOPLE</h1>
      </div>

      <!-- Cards Grid -->
      <div class="cards-grid">
        <Card
          v-for="(item, index) in peopleItems"
          :key="item.id"
          :title="item.title"
          :image="item.image"
          @remove="removeItem(index)"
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
        <h2>Add New Card</h2>
        <div class="form-group">
          <label>Card Name:</label>
          <input v-model="newCard.name" type="text" placeholder="e.g., Mom">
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
import { ref } from 'vue'
import Card from '../components/Card.vue'
import Navigation from '../components/Navigation.vue'

// People items data
const peopleItems = ref([
  { 
    id: 1,
    title: 'Mom', 
    image: ''
  },
  { 
    id: 2,
    title: 'Dad', 
    image: ''
  },
  { 
    id: 3,
    title: 'Sister', 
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
    peopleItems.value.push({
      id: peopleItems.value.length + 1,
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
  if (peopleItems.value.length > 1) {
    peopleItems.value.splice(index, 1)
  }
}
</script>

<style scoped src="./PeopleView.css"></style>