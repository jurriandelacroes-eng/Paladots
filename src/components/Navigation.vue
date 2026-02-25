<template>
  <div class="nav-section">
    <router-link to="/food" class="tab" :class="{ active: $route.path === '/food' }">FOOD</router-link>
    <router-link to="/emotions" class="tab" :class="{ active: $route.path === '/emotions' }">EMOTIONS</router-link>
    <router-link to="/people" class="tab" :class="{ active: $route.path === '/people' }">PEOPLE</router-link>
    
    <!-- Custom pages -->
    <router-link 
      v-for="page in customPages" 
      :key="page.id"
      :to="page.path" 
      class="tab" 
      :class="{ active: $route.path === page.path }"
    >
      {{ page.name }}
    </router-link>
    
    <button class="tab add-tab" @click="showAddModal = true">ADD</button>
  </div>

  <!-- Add Page Modal -->
  <div v-if="showAddModal" class="modal-overlay" @click.self="showAddModal = false">
    <div class="modal-content">
      <h2>Add New Page</h2>
      <div class="form-group">
        <label>Page Name:</label>
        <input v-model="newPageName" type="text" placeholder="e.g., DRINKS" @keyup.enter="createNewPage">
      </div>
      <div class="modal-actions">
        <button class="cancel-btn" @click="showAddModal = false">Cancel</button>
        <button class="add-btn" @click="createNewPage">ADD</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { customPages, addCustomPage } from '../router/index.js'

const router = useRouter()
const showAddModal = ref(false)
const newPageName = ref('')

const createNewPage = () => {
  if (newPageName.value.trim()) {
    const path = addCustomPage(newPageName.value)
    router.push(path)
    showAddModal.value = false
    newPageName.value = ''
  }
}
</script>

<style scoped>
.nav-section {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin: 20px 0 40px;
  flex-wrap: wrap;
  padding: 0 20px;
}

.tab {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  padding: 8px 16px;
  text-decoration: none;
  border-bottom: 3px solid transparent;
  transition: all 0.3s;
}

.tab.active {
  color: white;
  border-bottom: 3px solid white;
}

.tab:hover {
  color: white;
}

.add-tab {
  color: white;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  border-bottom: none;
}

.add-tab:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.modal-content {
  background: white;
  border-radius: 16px;
  padding: 30px;
  width: 90%;
  max-width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.modal-content h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  color: #555;
  margin-bottom: 5px;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}

.form-group input:focus {
  outline: none;
  border-color: #8B5CF6;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.cancel-btn {
  padding: 10px 20px;
  background: #f0f0f0;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.cancel-btn:hover {
  background: #e0e0e0;
}

.add-btn {
  padding: 10px 20px;
  background: #8B5CF6;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.add-btn:hover {
  background: #7C3AED;
}

@media (max-width: 600px) {
  .nav-section {
    gap: 15px;
  }
  
  .tab {
    font-size: 1rem;
    padding: 6px 12px;
  }
}
</style>