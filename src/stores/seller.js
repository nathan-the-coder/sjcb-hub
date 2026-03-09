import { defineStore } from "pinia"

export const useSellerStore = defineStore('seller', {
  state: () => ({
    isOpen: false,
    myListings: [
      { id: 1, title: 'Calculus Textbook', price: 1200, image: 'https://via.placeholder.com/250/28a745/ffffff?text=Book', status: 'active', views: 45 },
      { id: 2, title: 'Scientific Calculator', price: 2500, image: 'https://via.placeholder.com/250/17a2b8/ffffff?text=Calc', status: 'active', views: 32 },
      { id: 3, title: 'Desk Lamp', price: 450, image: 'https://via.placeholder.com/250/ffc107/ffffff?text=Lamp', status: 'sold', views: 78 },
    ],
    form: {
      title: '',
      description: '',
      price: '',
      category: '',
      condition: '',
      image: ''
    }
  }),
  getters: {
    activeListings: (state) => state.myListings.filter(item => item.status === 'active'),
    soldItems: (state) => state.myListings.filter(item => item.status === 'sold'),
    totalEarnings: (state) => state.myListings
      .filter(item => item.status === 'sold')
      .reduce((sum, item) => sum + item.price, 0)
  },
  actions: {
    openSeller() {
      this.isOpen = true
    },
    closeSeller() {
      this.isOpen = false
    },
    toggleSeller() {
      this.isOpen = !this.isOpen
    },
    addListing() {
      if (this.form.title && this.form.price && this.form.category) {
        this.myListings.unshift({
          id: Date.now(),
          title: this.form.title,
          price: parseFloat(this.form.price),
          description: this.form.description,
          category: this.form.category,
          condition: this.form.condition,
          image: this.form.image || 'https://via.placeholder.com/250/28a745/ffffff?text=Product',
          status: 'active',
          views: 0
        })
        this.resetForm()
        return true
      }
      return false
    },
    deleteListing(id) {
      const index = this.myListings.findIndex(item => item.id === id)
      if (index > -1) {
        this.myListings.splice(index, 1)
      }
    },
    resetForm() {
      this.form = {
        title: '',
        description: '',
        price: '',
        category: '',
        condition: '',
        image: ''
      }
    }
  }
})
