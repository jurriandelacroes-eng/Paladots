<template>
  <div class="nav-tabs">
    <router-link to="/food" class="tab" :class="{ active: $route.path === '/food' }">
      FOOD
    </router-link>
    <router-link to="/emotions" class="tab" :class="{ active: $route.path === '/emotions' }">
      EMOTIONS
    </router-link>
    <router-link to="/people" class="tab" :class="{ active: $route.path === '/people' }">
      PEOPLE
    </router-link>
  </div>
</template>

<style scoped>
.nav-tabs {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin: 20px 0 40px;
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
  transition: all 0.3s;
  border-bottom: 3px solid transparent;
}

.tab.active {
  color: white;
  border-bottom: 3px solid white;
}

.tab:hover {
  color: white;
}
</style>