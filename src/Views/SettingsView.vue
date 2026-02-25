<template>
  <div class="settings-page">
    <!-- Top bar with back button -->
    <div class="top-bar">
      <router-link to="/food" class="settings-btn">← Back</router-link>
    </div>

    <!-- Main Content -->
    <div class="content">
      <div class="page-header">
        <h1 class="page-title">SETTINGS</h1>
      </div>

      <!-- Settings placeholder - your teammate will build this -->
      <div class="settings-container">
        <div class="settings-card">
          <p>Settings page - Your teammate will build this</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Settings page - your teammate will add logic here
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #8B5CF6 0%, #C084FC 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.top-bar {
  padding: 20px;
  display: flex;
  justify-content: flex-end;
}

.settings-btn {
  color: white;
  font-size: 1rem;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  text-decoration: none;
  transition: background-color 0.3s;
}

.settings-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.content {
  padding: 0 20px;
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 40px;
  text-align: center;
}

.page-title {
  color: white;
  font-size: 2.5rem;
  margin: 0;
  font-weight: 600;
}

.settings-container {
  display: flex;
  justify-content: center;
}

.settings-card {
  background: white;
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 500px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.settings-card p {
  color: #666;
  font-size: 1.2rem;
  margin: 0;
}
</style>