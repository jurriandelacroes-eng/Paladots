<template>
  <div class="food-page">
    <!-- Top bar with profile -->
    <div class="top-bar">
      <div class="profile">profile</div>
    </div>

    <!-- Navigation Tabs (UPDATED) -->
    <Navigation />

    <!-- Main Content -->
    <div class="content">
      <!-- Big ADD button -->
      <button class="add-main" @click="addItem">
        +ADD
      </button>

      <!-- Cards Grid -->
      <div class="cards-grid">
        <Card
            v-for="(item, index) in foodItems"
            :key="index"
            :image="item.image"
            :title="item.title"
            @remove="removeItem(index)"
        />
      </div>

      <!-- Floating add button -->
      <button class="add-floating" @click="addItem">+</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '../components/Card.vue'
import Navigation from '../components/Navigation.vue'  // ADD THIS

// Rest of your code...
const foodItems = ref([
  { title: 'Pizza', image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Pizza' },
  { title: 'Apple', image: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=Apple' },
  { title: 'Burger', image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Burger' }
])

const addItem = () => {
  foodItems.value.push({
    title: `Food ${foodItems.value.length + 1}`,
    image: 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=New'
  })
}

const removeItem = (index) => {
  if (foodItems.value.length > 1) {
    foodItems.value.splice(index, 1)
  }
}
</script>

