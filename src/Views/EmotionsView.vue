<template>
  <div class="emotions-page">
    <div class="top-bar">
      <div class="profile">profile</div>
    </div>

    <Navigation />

    <div class="content">
      <button class="add-main" @click="addItem">+ADD</button>

      <div class="cards-grid">
        <Card
            v-for="(item, index) in emotionsItems"
            :key="index"
            :image="item.image"
            :title="item.title"
            @remove="removeItem(index)"
        />
      </div>

      <button class="add-floating" @click="addItem">+</button>
    </div>
  </div>
</template>

<script src="./EmotionsView.js"></script>
