<script setup>
import ProductCard from '../components/ProductCard.vue'

const products = [
  { id: 1, image: 'https://via.placeholder.com/250/28a745/ffffff?text=Textbook', title: 'Organic Chemistry Textbook', price: 1350, condition: 'Used - Like New', seller: 'Alex J. (Junior)' },
  { id: 2, image: 'https://via.placeholder.com/250/ffc107/ffffff?text=Bike', title: 'Mountain Bike', price: 8100, condition: 'Used - Good', seller: 'Sarah M. (Senior)' },
  { id: 3, image: 'https://via.placeholder.com/250/dc3545/ffffff?text=Laptop', title: 'MacBook Pro 13"', price: 43200, condition: 'Used - Fair', seller: 'Mike T. (Grad Student)' },
  { id: 4, image: 'https://via.placeholder.com/250/17a2b8/ffffff?text=Calculator', title: 'Graphing Calculator', price: 4590, condition: 'New', seller: 'Emily R. (Freshman)' },
  { id: 5, image: 'https://via.placeholder.com/250/6f42c1/ffffff?text=Fridge', title: 'Dorm Mini Fridge', price: 3240, condition: 'Used - Excellent', seller: 'Chris L. (Sophomore)' },
  { id: 6, image: 'https://via.placeholder.com/250/e83e8c/ffffff?text=Printer', title: 'Wireless Printer', price: 2430, condition: 'Used - Good', seller: 'Jessica W. (Senior)' },
]
</script>

<template>
  <div>
    <div class="p-5 mb-4 bg-success bg-opacity-10 rounded-4 border border-success border-opacity-10 text-success position-relative overflow-hidden">
      <div class="position-relative z-1">
        <h2 class="fw-bold">Welcome back, Student!</h2>
        <p class="lead">Save 20% on all second-hand textbooks this week.</p>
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
