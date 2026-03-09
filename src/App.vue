<script setup>
import HomeView from './views/HomeView.vue'
import Navbar from './components/Navbar.vue'
import SiteFooter from './components/SiteFooter.vue'
import CartSidebar from './components/CartSidebar.vue'
import SellerCenter from './components/SellerCenter.vue'
import { useSellerStore } from './stores/seller'

const seller = useSellerStore()
</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <Navbar @open-seller="seller.openSeller()" />
    <main class="flex-grow-1 bg-light">
      <HomeView />
    </main>
    <SiteFooter />
    
    <CartSidebar />
    <SellerCenter />
  </div>
</template>
