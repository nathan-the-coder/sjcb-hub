<script setup>
import { useCartStore } from '../stores/cart'

const props = defineProps({
  product: {
    type: Object,
    default: () => ({
      id: null,
      image: 'https://via.placeholder.com/250/28a745/ffffff?text=Product',
      title: 'Sample Product',
      price: 1000,
      condition: 'Used - Like New',
      seller: 'Student Name (Year)'
    })
  }
})

const cart = useCartStore()

function addToCart() {
  cart.addToCart({
    id: props.product.id || Date.now(),
    title: props.product.title,
    image: props.product.image,
    price: typeof props.product.price === 'number' ? props.product.price : parseFloat(props.product.price.replace(/[^0-9.]/g, '')),
    condition: props.product.condition,
    seller: props.product.seller
  })
  cart.openCart()
}
</script>

<template>
  <div class="col">
    <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
      <img 
        :src="product.image" 
        class="card-img-top" 
        style="aspect-ratio: 1/1; object-fit: cover;" 
        :alt="product.title"
      >
      <div class="card-body p-3 d-flex flex-column">
        <span class="badge bg-success bg-opacity-10 text-success mb-2 w-fit">{{ product.condition }}</span>
        <h6 class="card-title text-truncate mb-1 fw-bold">{{ product.title }}</h6>
        <p class="text-success fw-bold fs-5 mb-0">₱{{ typeof product.price === 'number' ? product.price.toLocaleString() : product.price }}</p>
        <div class="d-flex align-items-center mt-2 small text-muted mb-3">
          <i class="bi bi-person-circle me-1"></i> {{ product.seller }}
        </div>
        <button class="btn btn-success btn-sm mt-auto rounded-pill" @click="addToCart">
          <i class="bi bi-cart-plus me-1"></i> Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.w-fit {
  width: fit-content;
}
</style>
