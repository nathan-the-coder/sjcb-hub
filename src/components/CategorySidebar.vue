<script setup>
import { ref } from 'vue'

const emit = defineEmits(['select-category', 'show-all-items'])

const navItems = [
  { name: 'all-items', label: 'All Items', icon: 'bi bi-collection' },
  { name: 'library', label: 'Library', icon: 'bi bi-book' },
  { name: 'canteen', label: 'Canteen', icon: 'bi bi-cup-hot' },
  { name: 'cashier', label: 'Cashier', icon: 'bi bi-cash-coin' },
  { name: 'registrar', label: 'Registrar', icon: 'bi bi-building' },
  { name: 'computer-lab', label: 'Computer Lab', icon: 'bi bi-pc' },
]

const activeItem = ref('all-items')

function setActive(name) {
  activeItem.value = name
  if (name === 'all-items') {
    emit('show-all-items')
  } else {
    emit('select-category', name)
  }
}
</script>

<template>
  <div class="card border-0 shadow-sm rounded-4 overflow-hidden sticky-lg-top" style="top: 140px; z-index: 100;">
    <div class="card-header bg-white py-3 border-0">
      <h6 class="fw-bold m-0 text-success">
        <i class="bi bi-grid me-2"></i>SJCB Hub
      </h6>
    </div>
    
    <div class="list-group list-group-flush small">
      <a 
        v-for="item in navItems" 
        :key="item.name"
        href="#"
        class="list-group-item list-group-item-action py-3 border-0"
        :class="{ 'active': activeItem === item.name }"
        @click.prevent="setActive(item.name)"
      >
        <i :class="[item.icon, 'me-3', activeItem === item.name ? 'text-success' : 'text-muted']"></i>
        {{ item.label }}
      </a>
    </div>
    
    <div class="card-footer bg-light border-0 py-3 text-center">
      <small class="text-muted">
        Need help selling? <a href="#" class="text-success">Guide</a>
      </small>
    </div>
  </div>
</template>

<style scoped>
.list-group-item.active {
  background-color: rgba(25, 135, 84, 0.1) !important;
  color: #198754 !important;
  font-weight: 600;
}
</style>
