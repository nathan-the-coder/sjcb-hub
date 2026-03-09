<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

function formatPrice(price) {
  return new Intl.NumberFormat('en-PH', { 
    style: 'currency', 
    currency: 'PHP' 
  }).format(price)
}
</script>

<template>
  <div 
    class="offcanvas offcanvas-end" 
    :class="{ show: cart.isOpen }" 
    :style="{ visibility: cart.isOpen ? 'visible' : 'hidden' }"
    tabindex="-1"
    style="width: 400px;"
  >
    <div class="offcanvas-header bg-success text-white">
      <h5 class="offcanvas-title">
        <i class="bi bi-cart3 me-2"></i>Shopping Cart
      </h5>
      <button type="button" class="btn-close btn-close-white" @click="cart.closeCart()"></button>
    </div>
    
    <div class="offcanvas-body">
      <div v-if="cart.items.length === 0" class="text-center py-5 text-muted">
        <i class="bi bi-cart-x fs-1"></i>
        <p class="mt-3">Your cart is empty</p>
        <button class="btn btn-outline-success" @click="cart.closeCart()">Continue Shopping</button>
      </div>
      
      <div v-else>
        <div v-for="item in cart.items" :key="item.id" class="d-flex gap-3 mb-3 pb-3 border-bottom">
          <img 
            :src="item.image" 
            :alt="item.title"
            style="width: 80px; height: 80px; object-fit: cover;"
            class="rounded"
          >
          <div class="flex-grow-1">
            <h6 class="mb-1 text-truncate">{{ item.title }}</h6>
            <p class="text-success fw-bold mb-2">{{ formatPrice(item.price) }}</p>
            <button 
              class="btn btn-sm btn-outline-danger" 
              @click="cart.removeFromCart(item.id)"
            >
              <i class="bi bi-trash"></i> Remove
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div v-if="cart.items.length > 0" class="offcanvas-footer border-top p-3">
      <div class="d-flex justify-content-between mb-3">
        <span class="fw-bold">Total:</span>
        <span class="fw-bold text-success fs-5">{{ formatPrice(cart.total) }}</span>
      </div>
      <button class="btn btn-success w-100 rounded-pill">
        <i class="bi bi-credit-card me-2"></i>Checkout
      </button>
      <button class="btn btn-outline-secondary w-100 mt-2" @click="cart.clearCart()">
        Clear Cart
      </button>
    </div>
  </div>
  
  <!-- Backdrop -->
  <div 
    v-if="cart.isOpen" 
    class="modal-backdrop fade show"
    @click="cart.closeCart()"
  ></div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}

.offcanvas {
  z-index: 1050;
}

.offcanvas.show {
  transform: none;
}
</style>
