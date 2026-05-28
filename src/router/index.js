// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  // --- Rutas Públicas ---
  { 
    path: '/',              
    component: () => import('@/views/Homeview.vue') 
  },
  { 
    path: '/catalogo',      
    component: () => import('@/views/CatalogoView.vue') 
  },
  {
    // Ruta dinámica que recibe el ID del producto
    path: '/catalogo/:id',
    component: () => import('@/views/ProductoDetalle.vue'),
    props: true,  
  },
  { 
    path: '/login', 
    component: () => import('@/views/LoginView.vue') 
  },
  { 
  path: '/carrito',      
  name: 'carrito',
  component: () => import('@/views/CartView.vue') 
},

  // --- Rutas Privadas (Panel Admin) ---
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true }, // Etiqueta para proteger la ruta
    children: [
      { path: '', component: () => import('@/views/admin/Dashboard.vue') },
      { path: 'productos', component: () => import('@/views/admin/Productos.vue') },
      { path: 'nuevo', component: () => import('@/views/admin/NuevoProducto.vue') }
    ]
  },
  
  // --- Ruta Catch-all (Error 404) ---
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue') 
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// --- Guard Global de Navegación ---
router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Inicializar usuario si hay token guardado pero no los datos
  if (auth.token && !auth.user) {
    await auth.fetchUser()
  }

  // Si la ruta es privada y no hay sesión iniciada...
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    // Redirige al login y guarda la URL original para volver después
    return { path: '/login', query: { redirect: to.fullPath } }
  }
})

export default router