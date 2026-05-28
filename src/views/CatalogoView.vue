<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { useCarritoStore } from '@/stores/carrito'


const productos = ref([])
const busqueda = ref('')
const carrito = useCarritoStore()

const productosFiltrados = computed(() =>
  productos.value.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
)

onMounted(async () => {
  try {
    const respuesta = await axios.get('http://localhost:8000/api/productos')
    productos.value = respuesta.data
  } catch (error) {
    console.error("Error al cargar el catálogo:", error)
  }
})
</script>

<template>
  <div class="catalogo">
    <div class="header-catalogo">
      <h2>Catálogo de Productos</h2>
      
      <div class="buscador">
        <input 
          type="text" 
          v-model="busqueda" 
          placeholder="Buscar producto por nombre..." 
        />
      </div>
    </div>

    <div class="grid-productos" v-if="productosFiltrados.length > 0">
      <div v-for="producto in productosFiltrados" :key="producto.id" class="card">
        <h3>{{ producto.nombre }}</h3>
        <p class="descripcion">{{ producto.descripcion }}</p>
        <p class="precio">${{ producto.precio }}</p>
        <button @click="carrito.agregar(producto)" class="btn-primary">
  <template v-if="carrito.cantidadDeProducto(producto.id) > 0">
    En carrito ({{ carrito.cantidadDeProducto(producto.id) }})
  </template>
  <template v-else>
    Agregar al carrito
  </template>
</button>
        <router-link :to="`/catalogo/${producto.id}`" class="btn-primary">Ver Detalles</router-link>
      </div>
    </div>
    
    <div class="sin-resultados" v-else>
      <p>No encontramos nada con "{{ busqueda }}". ¡Intenta con otra palabra!</p>
    </div>
  </div>
</template>

<style scoped>
.header-catalogo { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem; }
h2 { color: #333; margin: 0; border-left: 4px solid #e83e8c; padding-left: 10px; }

.buscador input { padding: 0.8rem 1rem; width: 300px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; outline: none; transition: border-color 0.3s; }
.buscador input:focus { border-color: #e83e8c; }

.grid-productos { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 2rem; }
.card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); display: flex; flex-direction: column; justify-content: space-between; border: 1px solid #f8f9fa; }
.card h3 { margin-top: 0; color: #1f2937; }
.descripcion { color: #6b7280; font-size: 0.9rem; flex-grow: 1; margin-bottom: 1rem; }
.precio { font-size: 1.8rem; font-weight: 900; color: #e83e8c; margin: 0 0 1rem 0; }

.btn-primary { background-color: #e83e8c; color: white; padding: 0.8rem; text-decoration: none; border-radius: 6px; font-weight: bold; text-align: center; transition: background 0.3s; display: block; }
.btn-primary:hover { background-color: #d2337d; }

.sin-resultados { text-align: center; padding: 3rem; background: #fff5f8; border-radius: 8px; color: #e83e8c; font-weight: bold; }
</style>