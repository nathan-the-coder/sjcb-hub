<script setup>
import { ref } from 'vue'
import CategorySidebar from '../components/CategorySidebar.vue'
import AllItemsView from '../views/AllItemsView.vue'
import CategoryView from '../views/CategoryView.vue'

const currentView = ref('all-items')
const selectedCategory = ref(null)

function selectCategory(categoryName) {
  selectedCategory.value = categoryName
  currentView.value = 'category'
}

function showAllItems() {
  selectedCategory.value = null
  currentView.value = 'all-items'
}
</script>

<template>
  <div class="container my-4">
    <div class="row g-4">
      <aside class="col-lg-3 d-none d-lg-block">
        <CategorySidebar 
          @select-category="selectCategory"
          @show-all-items="showAllItems"
        />
      </aside>
      
      <main class="col-lg-9">
        <AllItemsView v-if="currentView === 'all-items'" />
        <CategoryView v-else :category="selectedCategory" />
      </main>
    </div>
  </div>
</template>
