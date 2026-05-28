import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  // El state lee el localStorage al iniciar. Si no hay datos, arranca como arreglo vacío.
  state: () => ({
    items: JSON.parse(localStorage.getItem('carrito') || '[]')
  }),

  getters: {
    totalItems: (state) => state.items.reduce((s, i) => s + i.cantidad, 0),
    totalPrecio: (state) => state.items.reduce((s, i) => s + i.precio * i.cantidad, 0),
    cantidadDeProducto: (state) => (id) =>
      state.items.find(i => i.id === id)?.cantidad || 0,
  },

  actions: {
    agregar(producto) {
      const existe = this.items.find(i => i.id === producto.id)
      if (existe) {
        existe.cantidad++ // Si ya existe, sumamos 1
      } else {
        this.items.push({ ...producto, cantidad: 1 }) // Si es nuevo, entra con 1
      }
      this.sincronizarLocal()
    },
    
    quitar(id) {
      this.items = this.items.filter(i => i.id !== id)
      this.sincronizarLocal()
    },
    
    cambiarCantidad(id, cantidad) {
      if (cantidad <= 0) {
        this.quitar(id)
        return
      }
      const item = this.items.find(i => i.id === id)
      if (item) {
        item.cantidad = cantidad
        this.sincronizarLocal()
      }
    },
    
    vaciar() {
      this.items = []
      this.sincronizarLocal()
    },

    // Helper para cumplir con el guardado automático de la rúbrica
    sincronizarLocal() {
      localStorage.setItem('carrito', JSON.stringify(this.items))
    }
  }
})