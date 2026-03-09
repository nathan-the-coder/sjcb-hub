<script setup>
import { useCartStore } from '../stores/cart'
import { useSellerStore } from '../stores/seller'

const cart = useCartStore()
const seller = useSellerStore()
</script>

<template>
  <header class="bg-success shadow-sm sticky-top" style="z-index: 1000;">
    <div class="container py-2">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div class="small text-white opacity-75">
          <i class="bi bi-geo-alt me-1"></i> Main Campus Library Pick-up
        </div>
        <div class="d-flex gap-3 small text-white fw-medium">
          <a href="#" class="text-white text-decoration-none">Help Center</a>
          <a href="#" class="text-white text-decoration-none">My Orders</a>
        </div>
      </div>

      <div class="row align-items-center g-3 py-1">
        <div class="col-md-3 col-12">
          <a href="#" class="navbar-brand text-white fw-bold fs-3">
            <i class="bi bi-shop me-2"></i>SJCB<span class="fw-light text-warning">Hub</span>
          </a>
        </div>

        <div class="col-md-6 col-12">
          <div class="input-group">
            <input type="text" class="form-control border-0 rounded-start-pill ps-4" placeholder="Find textbooks, bikes, or dorm gear...">
            <button class="btn btn-warning rounded-end-pill px-4">
              <i class="bi bi-search"></i>
            </button>
          </div>
        </div>

        <div class="col-md-3 col-12 d-flex justify-content-md-end justify-content-center gap-4 align-items-center">
          <div class="position-relative" role="button" @click="cart.openCart()">
            <i class="bi bi-cart3 fs-5 text-white"></i>
            <span v-if="cart.count > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {{ cart.count }}
            </span>
          </div>
          <button class="btn btn-outline-light rounded-pill px-4 fw-bold" @click="seller.openSeller()">
            Sell Item
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
