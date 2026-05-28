<script setup>
import { useCarritoStore } from '@/stores/carrito'
import { useRouter } from 'vue-router'

const carrito = useCarritoStore()
const router = useRouter()

const confirmarVaciado = () => {
  if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
    carrito.vaciar()
  }
}

const finalizarCompra = () => {
  if (carrito.totalItems === 0) return
  alert('¡Procesando pedido en Laravel! (Paso 4.6 pendiente)')
  // Aquí irá la petición axios.post('/api/pedidos') del Paso 3
  carrito.vaciar()
  router.push('/')
}
</script>

<template>
  <div class="cart-container">
    <h2 class="titulo-carrito">Tu Carrito de Compras</h2>

    <div v-if="carrito.items.length === 0" class="carrito-vacio">
      <p>Tu carrito está vacío.</p>
      <router-link to="/catalogo" class="btn-outline">Volver al Catálogo</router-link>
    </div>

    <div v-else class="carrito-contenido">
      <div class="lista-productos">
        <div v-for="item in carrito.items" :key="item.id" class="item-carrito">
          <div class="item-info">
            <h3>{{ item.nombre }}</h3>
            <p class="precio-unitario">Precio unitario: ${{ item.precio }}</p>
          </div>

          <div class="controles">
            <button @click="carrito.cambiarCantidad(item.id, item.cantidad - 1)" class="btn-qty">-</button>
            <span class="cantidad">{{ item.cantidad }}</span>
            <button @click="carrito.cambiarCantidad(item.id, item.cantidad + 1)" class="btn-qty">+</button>
          </div>

          <div class="subtotal">
            <p>${{ item.precio * item.cantidad }}</p>
            <button @click="carrito.quitar(item.id)" class="btn-eliminar">❌</button>
          </div>
        </div>
      </div>

      <div class="resumen-compra">
        <h3>Resumen</h3>
        <div class="totales">
          <p>Total de artículos: <span>{{ carrito.totalItems }}</span></p>
          <p class="total-final">Total a pagar: <span>${{ carrito.totalPrecio }}</span></p>
        </div>
        
        <button @click="finalizarCompra" class="btn-primary">Finalizar Compra</button>
        <button @click="confirmarVaciado" class="btn-peligro">Vaciar Carrito</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-container { max-width: 1000px; margin: 0 auto; padding: 2rem; background: #ffffff; }
.titulo-carrito { color: #1f2937; border-bottom: 4px solid #e83e8c; padding-bottom: 0.5rem; display: inline-block; margin-bottom: 2rem;}

.carrito-vacio { text-align: center; padding: 4rem; background: #f9fafb; border-radius: 8px; border: 1px dashed #d1d5db; }
.carrito-contenido { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; align-items: start; }

/* Lista de items */
.lista-productos { display: flex; flex-direction: column; gap: 1rem; }
.item-carrito { display: flex; justify-content: space-between; align-items: center; background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; }
.item-info h3 { margin: 0 0 0.5rem 0; color: #1f2937; }
.precio-unitario { color: #6b7280; font-size: 0.9rem; margin: 0; }

/* Controles de cantidad */
.controles { display: flex; align-items: center; gap: 1rem; background: #f9fafb; padding: 0.5rem; border-radius: 6px; }
.btn-qty { background: white; border: 1px solid #d1d5db; width: 30px; height: 30px; border-radius: 4px; font-weight: bold; cursor: pointer; transition: 0.2s; }
.btn-qty:hover { border-color: #e83e8c; color: #e83e8c; }
.cantidad { font-weight: bold; min-width: 20px; text-align: center; }

/* Subtotal y Eliminar */
.subtotal { display: flex; align-items: center; gap: 1.5rem; font-size: 1.2rem; font-weight: bold; color: #e83e8c; }
.btn-eliminar { background: transparent; border: none; cursor: pointer; font-size: 1.2rem; transition: transform 0.2s; }
.btn-eliminar:hover { transform: scale(1.2); }

/* Resumen lateral */
.resumen-compra { background: #f9fafb; padding: 2rem; border-radius: 8px; border: 1px solid #f3f4f6; }
.resumen-compra h3 { margin-top: 0; color: #1f2937; }
.totales { margin-bottom: 2rem; }
.totales p { display: flex; justify-content: space-between; margin-bottom: 0.5rem; color: #4b5563; }
.total-final { font-size: 1.3rem; font-weight: 900; color: #e83e8c !important; border-top: 2px solid #e5e7eb; padding-top: 1rem; margin-top: 1rem; }

/* Botones Generales */
.btn-primary { width: 100%; background-color: #e83e8c; color: white; border: none; padding: 1rem; border-radius: 6px; font-weight: bold; cursor: pointer; margin-bottom: 1rem; transition: background 0.3s; font-size: 1rem; }
.btn-primary:hover { background-color: #d2337d; }
.btn-peligro { width: 100%; background-color: transparent; color: #ef4444; border: 2px solid #ef4444; padding: 0.8rem; border-radius: 6px; font-weight: bold; cursor: pointer; transition: 0.3s; }
.btn-peligro:hover { background-color: #ef4444; color: white; }
.btn-outline { display: inline-block; border: 2px solid #e83e8c; color: #e83e8c; padding: 0.8rem 1.5rem; text-decoration: none; border-radius: 6px; font-weight: bold; transition: all 0.3s; margin-top: 1rem; }
.btn-outline:hover { background-color: #e83e8c; color: white; }
</style>