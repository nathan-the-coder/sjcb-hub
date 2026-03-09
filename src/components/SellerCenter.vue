<script setup>
import { ref } from 'vue'
import { useSellerStore } from '../stores/seller'

const seller = useSellerStore()
const activeTab = ref('dashboard')

const categories = [
  { value: 'library', label: 'Library' },
  { value: 'canteen', label: 'Canteen' },
  { value: 'cashier', label: 'Cashier' },
  { value: 'registrar', label: 'Registrar' },
  { value: 'computer-lab', label: 'Computer Lab' },
]

const conditions = [
  { value: 'new', label: 'New' },
  { value: 'like-new', label: 'Used - Like New' },
  { value: 'excellent', label: 'Used - Excellent' },
  { value: 'good', label: 'Used - Good' },
  { value: 'fair', label: 'Used - Fair' },
]

function handleSubmit() {
  const success = seller.addListing()
  if (success) {
    activeTab.value = 'dashboard'
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-PH', { 
    style: 'currency', 
    currency: 'PHP' 
  }).format(price)
}
</script>

<template>
  <div v-if="seller.isOpen" class="modal-backdrop fade show" @click="seller.closeSeller()"></div>
  
  <div 
    class="offcanvas offcanvas-end" 
    :class="{ show: seller.isOpen }" 
    :style="{ visibility: seller.isOpen ? 'visible' : 'hidden' }"
    style="width: 500px; z-index: 1055;"
  >
    <div class="offcanvas-header bg-success text-white">
      <h5 class="offcanvas-title">
        <i class="bi bi-shop-window me-2"></i>Seller Center
      </h5>
      <button type="button" class="btn-close btn-close-white" @click="seller.closeSeller()"></button>
    </div>
    
    <div class="offcanvas-body">
      <!-- Tabs -->
      <ul class="nav nav-pills mb-4">
        <li class="nav-item">
          <button 
            class="nav-link" 
            :class="{ active: activeTab === 'dashboard' }"
            @click="activeTab = 'dashboard'"
          >
            <i class="bi bi-speedometer2 me-1"></i> Dashboard
          </button>
        </li>
        <li class="nav-item">
          <button 
            class="nav-link" 
            :class="{ active: activeTab === 'add' }"
            @click="activeTab = 'add'"
          >
            <i class="bi bi-plus-circle me-1"></i> Add Item
          </button>
        </li>
      </ul>
      
      <!-- Dashboard Tab -->
      <div v-if="activeTab === 'dashboard'">
        <!-- Stats -->
        <div class="row g-3 mb-4">
          <div class="col-4">
            <div class="card bg-success bg-opacity-10 border-0">
              <div class="card-body text-center">
                <h4 class="mb-0 text-success">{{ seller.activeListings.length }}</h4>
                <small class="text-muted">Active</small>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="card bg-warning bg-opacity-10 border-0">
              <div class="card-body text-center">
                <h4 class="mb-0 text-warning">{{ seller.soldItems.length }}</h4>
                <small class="text-muted">Sold</small>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="card bg-info bg-opacity-10 border-0">
              <div class="card-body text-center">
                <h4 class="mb-0 text-info">{{ formatPrice(seller.totalEarnings) }}</h4>
                <small class="text-muted">Earned</small>
              </div>
            </div>
          </div>
        </div>
        
        <h6 class="fw-bold mb-3">My Listings</h6>
        
        <div v-if="seller.myListings.length === 0" class="text-center py-4 text-muted">
          <i class="bi bi-box-seam fs-1"></i>
          <p class="mt-2">No listings yet</p>
        </div>
        
        <div v-else class="d-flex flex-column gap-2">
          <div 
            v-for="item in seller.myListings" 
            :key="item.id" 
            class="d-flex gap-3 p-2 border rounded"
          >
            <img 
              :src="item.image" 
              :alt="item.title"
              style="width: 60px; height: 60px; object-fit: cover;"
              class="rounded"
            >
            <div class="flex-grow-1">
              <h6 class="mb-0 text-truncate">{{ item.title }}</h6>
              <small class="text-success fw-bold">{{ formatPrice(item.price) }}</small>
              <div>
                <span 
                  class="badge" 
                  :class="item.status === 'active' ? 'bg-success' : 'bg-secondary'"
                >
                  {{ item.status }}
                </span>
              </div>
            </div>
            <button 
              class="btn btn-sm btn-outline-danger align-self-start"
              @click="seller.deleteListing(item.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
      
      <!-- Add Item Tab -->
      <div v-if="activeTab === 'add'">
        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label class="form-label">Title</label>
            <input 
              v-model="seller.form.title" 
              type="text" 
              class="form-control" 
              placeholder="e.g. Calculus Textbook"
              required
            >
          </div>
          
          <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea 
              v-model="seller.form.description" 
              class="form-control" 
              rows="3"
              placeholder="Describe your item..."
            ></textarea>
          </div>
          
          <div class="row mb-3">
            <div class="col-6">
              <label class="form-label">Price (₱)</label>
              <input 
                v-model="seller.form.price" 
                type="number" 
                class="form-control" 
                placeholder="0.00"
                required
              >
            </div>
            <div class="col-6">
              <label class="form-label">Category</label>
              <select v-model="seller.form.category" class="form-select" required>
                <option value="">Select category</option>
                <option v-for="cat in categories" :key="cat.value" :value="cat.value">
                  {{ cat.label }}
                </option>
              </select>
            </div>
          </div>
          
          <div class="mb-3">
            <label class="form-label">Condition</label>
            <select v-model="seller.form.condition" class="form-select">
              <option value="">Select condition</option>
              <option v-for="cond in conditions" :key="cond.value" :value="cond.value">
                {{ cond.label }}
              </option>
            </select>
          </div>
          
          <div class="mb-4">
            <label class="form-label">Image URL (optional)</label>
            <input 
              v-model="seller.form.image" 
              type="url" 
              class="form-control" 
              placeholder="https://example.com/image.jpg"
            >
          </div>
          
          <button type="submit" class="btn btn-success w-100 rounded-pill">
            <i class="bi bi-plus-lg me-2"></i>List Item
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-pills .nav-link {
  cursor: pointer;
  color: #6c757d;
}

.nav-pills .nav-link.active {
  background-color: #198754;
}

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}

/* Target the active button in the nav-pills */
.nav-pills .nav-link.active {
  color: white !important;
}

/* If the icon doesn't change color automatically */
.nav-pills .nav-link.active i {
  color: white !important;
}
</style>
