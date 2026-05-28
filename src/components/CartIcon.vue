<script setup>
import { useCarritoStore } from '@/stores/carrito'

// Traemos nuestro store para leer el total de items en tiempo real
const carrito = useCarritoStore()
</script>

<template>
  <router-link to="/carrito" class="cart-link">
    <span class="cart-icon">🛒
      <span v-if="carrito.totalItems > 0" class="badge">
        {{ carrito.totalItems }}
      </span>
    </span>
  </router-link>
</template>

<style scoped>
.cart-link { text-decoration: none; color: inherit; display: inline-block; padding: 0.5rem; }
.cart-icon { position: relative; font-size: 1.5rem; }
.badge { position: absolute; top: -10px; right: -15px; background-color: #e83e8c; color: white; border-radius: 50%; padding: 0.15rem 0.4rem; font-size: 0.8rem; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
</style>