<script setup>
import { computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const props = defineProps({
  category: String
})

const categoryTitle = computed(() => {
  if (!props.category) return 'All Items'
  return props.category.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')
})

const allProducts = [
  { id: 10, category: 'library', image: 'https://via.placeholder.com/250/28a745/ffffff?text=Book', title: 'Calculus Textbook', price: 1620, condition: 'Used - Excellent', seller: 'Sarah M. (Senior)' },
  { id: 11, category: 'library', image: 'https://via.placeholder.com/250/17a2b8/ffffff?text=Notes', title: 'Physics Study Notes', price: 810, condition: 'New', seller: 'David K. (Junior)' },
  { id: 12, category: 'library', image: 'https://via.placeholder.com/250/6f42c1/ffffff?text=Book', title: 'Biology Reference Book', price: 1080, condition: 'Used - Good', seller: 'Mike T. (Grad Student)' },
  { id: 13, category: 'canteen', image: 'https://via.placeholder.com/250/e83e8c/ffffff?text=Cooker', title: 'Electric Kettle', price: 890, condition: 'Used - Like New', seller: 'Lisa M. (Sophomore)' },
  { id: 14, category: 'canteen', image: 'https://via.placeholder.com/250/ffc107/ffffff?text=Mug', title: 'Coffee Mug Set', price: 350, condition: 'New', seller: 'Anna K. (Freshman)' },
  { id: 15, category: 'cashier', image: 'https://via.placeholder.com/250/dc3545/ffffff?text=Chair', title: 'Office Chair', price: 2500, condition: 'Used - Good', seller: 'John D. (Senior)' },
  { id: 16, category: 'registrar', image: 'https://via.placeholder.com/250/28a745/ffffff?text=Bike', title: 'City Bike', price: 5500, condition: 'Used - Excellent', seller: 'Maria S. (Junior)' },
  { id: 17, category: 'computer-lab', image: 'https://via.placeholder.com/250/17a2b8/ffffff?text=Mouse', title: 'Wireless Mouse', price: 450, condition: 'New', seller: 'Tom H. (Sophomore)' },
]

const products = computed(() => {
  if (!props.category || props.category === 'all-items') {
    return allProducts
  }
  return allProducts.filter(p => p.category === props.category)
})
</script>

<template>
  <div>
    <div class="p-4 mb-4 bg-success bg-opacity-10 rounded-4 border border-success border-opacity-10 text-success position-relative overflow-hidden">
      <div class="position-relative z-1">
        <h2 class="fw-bold text-capitalize">{{ categoryTitle }}</h2>
        <p class="lead">Find items near {{ categoryTitle }}.</p>
        <button class="btn btn-success rounded-pill px-4">Browse Deals</button>
      </div>
      <i class="bi bi-mortarboard position-absolute bottom-0 end-0 opacity-10 mb-n4 me-n4" style="font-size: 10rem;"></i>
    </div>

    <div class="d-flex justify-content-between align-items-center mb-3">
      <h5 class="fw-bold m-0">Recently Listed</h5>
      <select class="form-select form-select-sm w-auto border-0 shadow-sm">
        <option>Sorted by: Newest</option>
        <option>Price: Low to High</option>
      </select>
    </div>

    <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </div>
</template>
