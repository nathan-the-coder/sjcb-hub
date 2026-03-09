import { defineStore } from "pinia"

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    isOpen: false
  }),
  getters: {
    count: (state) => state.items.length,
    total: (state) => state.items.reduce((sum, item) => sum + item.price, 0)
  },
  actions: {
    addToCart(product) {
      this.items.push({
        ...product,
        id: Date.now()
      })
    },
    removeFromCart(productId) {
      const index = this.items.findIndex(item => item.id === productId)
      if (index > -1) {
        this.items.splice(index, 1)
      }
    },
    clearCart() {
      this.items = []
    },
    toggleCart() {
      this.isOpen = !this.isOpen
    },
    openCart() {
      this.isOpen = true
    },
    closeCart() {
      this.isOpen = false
    }
  }
})
