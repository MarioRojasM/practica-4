<script setup>
import CartIcon from '@/components/CartIcon.vue'
</script>

<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-brand">Mi Tienda SPA</div>
      <div class="nav-links">
        <router-link to="/">Inicio</router-link>
        <router-link to="/catalogo">Catálogo</router-link>
        <router-link to="/login" class="btn-login">Login</router-link>
        <CartIcon />
      </div>
    </nav>

    <main class="container">
      <router-view></router-view>
    </main>
  </div>
</template>

<style>
body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; background-color: #fcfcfc; color: #333; }
.container { max-width: 1000px; margin: 2rem auto; padding: 0 1rem; }
.navbar { display: flex; justify-content: space-between; align-items: center; background-color: #ffffff; padding: 1rem 2rem; border-bottom: 2px solid #f0f0f0; box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
.nav-brand { font-weight: bold; font-size: 1.5rem; color: #e83e8c; }
.nav-links { display: flex; gap: 1.5rem; align-items: center; }
.nav-links a { color: #666; text-decoration: none; font-weight: bold; transition: color 0.2s; }
.nav-links a:hover, .nav-links a.router-link-active { color: #e83e8c; }
.btn-login { border: 2px solid #e83e8c; padding: 0.4rem 1rem; border-radius: 20px; }
.btn-login:hover { background-color: #e83e8c; color: white !important; }
</style>