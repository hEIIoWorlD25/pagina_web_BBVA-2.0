<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <!-- Top Bar - Dark Navy -->
    <div class="bg-blue-950 text-white px-8 py-4">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <div class="text-3xl font-bold">BBVA</div>
        <div class="flex items-center gap-8">
          <div class="flex gap-6 text-sm">
            <a href="#" class="flex items-center gap-1 hover:opacity-80"><i class="fas fa-info-circle"></i> Conoce tu Banca</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-80"><i class="fas fa-book"></i> Libro de reclamaciones</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-80"><i class="fas fa-star"></i> Productos del Mes</a>
            <button @click="handleSalir" class="hover:opacity-80">Salir</button>
          </div>
          <div class="flex items-center gap-2 cursor-pointer hover:opacity-80">
            <div class="w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center text-blue-900 text-xs font-bold">{{ usuario?.numero_documento?.charAt(0).toUpperCase() || 'U' }}</div>
            <div class="text-sm">{{ usuario?.numero_documento || 'Usuario' }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Nav Bar - Classic Blue -->
    <div class="bg-blue-700 text-white px-8 py-3">
      <div class="max-w-7xl mx-auto flex gap-8">
        <button class="border-b-4 border-white pb-2 font-semibold">Inicio</button>
        <button class="hover:opacity-80">Cuentas</button>
        <button class="hover:opacity-80">Tarjetas</button>
        <button class="hover:opacity-80">Préstamos</button>
        <button class="hover:opacity-80">Inversiones</button>
        <button class="hover:opacity-80">Seguros</button>
      </div>
    </div>

    <!-- Main Content -->
    <main class="flex-1 px-8 py-8">
      <div class="max-w-7xl mx-auto grid grid-cols-3 gap-6">
        <!-- Columna Izquierda (70%) -->
        <div class="col-span-2 space-y-6">
          <!-- Saludo -->
          <div class="bg-gray-200 rounded-lg p-6 text-gray-700 font-semibold">
            Hola {{ usuario?.numero_documento || 'Usuario' }}, hoy te ofrecemos:
          </div>

          <!-- Carrusel de Beneficios -->
          <div class="bg-white rounded-lg p-6 shadow-md">
            <div class="flex items-center gap-4">
              <button @click="prevSlide" class="text-blue-600 text-2xl hover:text-blue-800">
                <i class="fas fa-chevron-left"></i>
              </button>

              <div class="flex-1 grid grid-cols-3 gap-4">
                <!-- Slide 1 -->
                <div class="bg-blue-600 text-white rounded-lg p-6 relative" v-if="currentSlide === 0">
                  <div class="absolute top-4 right-4 bg-yellow-300 text-gray-800 text-xs font-bold px-3 py-1 rounded">¡Maximiza tus ahorros!</div>
                  <i class="fas fa-piggy-bank text-4xl mb-4"></i>
                  <p class="text-sm">Haz crecer tu dinero si o si a una tasa de hasta 3.85% con tu Depósito a Plazo</p>
                </div>

                <!-- Slide 2 -->
                <div class="bg-blue-400 text-white rounded-lg p-6" v-if="currentSlide === 1">
                  <div class="text-xs font-bold mb-4">Cupón activo: PTDG10</div>
                  <i class="fas fa-ticket text-4xl mb-4"></i>
                  <p class="text-sm">Protege tus tarjetas contra robo o fraude</p>
                </div>

                <!-- Slide 3 -->
                <div class="bg-blue-500 text-white rounded-lg p-6" v-if="currentSlide === 2">
                  <i class="fas fa-chart-line text-4xl mb-4"></i>
                  <p class="text-sm font-bold">Haz crecer tu dinero, abre tu fondo mutuo desde S/100 o USD100</p>
                </div>
              </div>

              <button @click="nextSlide" class="text-blue-600 text-2xl hover:text-blue-800">
                <i class="fas fa-chevron-right"></i>
              </button>
            </div>

            <div class="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
              <a href="#" class="text-blue-600 font-semibold text-sm flex items-center gap-1 hover:underline">
                Ver todos los beneficios <i class="fas fa-info-circle text-xs"></i>
              </a>

              <div class="flex items-center gap-4">
                <span class="text-sm text-gray-600">Ocultar importes</span>
                <button @click="toggleImportes" class="relative w-12 h-6 bg-gray-300 rounded-full transition-colors" :class="{ 'bg-blue-600': mostrarImportes }">
                  <div class="absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform" :class="{ 'translate-x-6': mostrarImportes, 'translate-x-0.5': !mostrarImportes }"></div>
                </button>
                <span class="text-sm font-semibold" :class="{ 'text-blue-600': mostrarImportes }">{{ mostrarImportes ? 'ON' : 'OFF' }}</span>
              </div>
            </div>
          </div>

          <!-- Banner de Regalo -->
          <div class="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg p-6 shadow-md flex items-center gap-4">
            <i class="fas fa-gift text-4xl"></i>
            <div>
              <p class="font-semibold">¡Ahorra desde S/1,500 en tu Cuenta Ganadora BBVA! Y participa por S/10 millones</p>
              <p class="text-sm opacity-90">Cada S/1 es una opción más para ganar</p>
            </div>
          </div>

          <!-- Tabla de Cuentas -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="font-semibold text-gray-700 mb-4">Cuentas</div>

            <div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead class="border-b-2 border-gray-200">
                  <tr class="text-gray-600 font-semibold text-xs uppercase">
                    <th class="text-left pb-4">Tipo y número de cuenta</th>
                    <th class="text-right pb-4">Saldo contable <i class="fas fa-info-circle text-xs ml-1 text-blue-600"></i></th>
                    <th class="text-right pb-4">Saldo disponible</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-b border-gray-200 hover:bg-gray-50">
                    <td class="py-4">
                      <div class="text-blue-600 font-semibold">0011-0579-0242528408</div>
                      <div class="text-gray-600 text-xs">CUENTA INDEPENDENCIA</div>
                    </td>
                    <td class="text-right">S/ 0.00</td>
                    <td class="text-right">
                      <div class="flex items-center justify-end gap-2">
                        S/ 0.00
                        <button class="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                          Quiero <i class="fas fa-chevron-down ml-1 text-xs"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-200 hover:bg-gray-50">
                    <td class="py-4">
                      <div class="text-blue-600 font-semibold">0011-0814-0268395933</div>
                      <div class="text-gray-600 text-xs">CUENTA DIGITAL BBVA</div>
                    </td>
                    <td class="text-right">S/ 494.71</td>
                    <td class="text-right">
                      <div class="flex items-center justify-end gap-2">
                        S/ 361.21
                        <button class="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                          Quiero <i class="fas fa-chevron-down ml-1 text-xs"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="flex justify-end pt-4 mt-4 border-t border-gray-200 font-semibold text-blue-600">
              Saldo disponible total: S/ 361.21
            </div>
          </div>
        </div>

        <!-- Columna Derecha (30%) -->
        <div class="space-y-4">
          <!-- Acordeón - Paga tus servicios -->
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <button @click="toggleAccordion('paga')" class="w-full px-6 py-4 flex justify-between items-center font-semibold text-blue-600 hover:bg-gray-50">
              <span>Paga tus servicios</span>
              <i class="fas fa-chevron-down" :class="{ 'rotate-180': accordion.paga }"></i>
            </button>
            <div v-if="accordion.paga" class="px-6 pb-4 border-t border-gray-200 text-sm text-gray-600">
              Paga luz, agua, teléfono y más servicios de forma segura
            </div>
          </div>

          <!-- Acordeón - Operaciones frecuentes -->
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <div class="w-full px-6 py-4 flex justify-between items-center font-semibold text-blue-600 hover:bg-gray-50 cursor-pointer" @click="toggleAccordion('operaciones')">
              <span>Operaciones frecuentes</span>
              <span class="text-blue-600 hover:text-blue-800 text-lg">
                <i class="fas fa-plus"></i>
              </span>
            </div>
            <div v-if="accordion.operaciones" class="px-6 pb-4 border-t border-gray-200 text-sm text-gray-600">
              Guarda tus operaciones más usadas para acceder rápidamente
            </div>
          </div>

          <!-- Acordeón - Configura tu banca -->
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <button @click="toggleAccordion('configura')" class="w-full px-6 py-4 flex justify-between items-center font-semibold text-blue-600 hover:bg-gray-50">
              <span>Configura tu banca</span>
              <i class="fas fa-chevron-down" :class="{ 'rotate-180': accordion.configura }"></i>
            </button>
            <div v-if="accordion.configura" class="px-6 pb-4 border-t border-gray-200 text-sm text-gray-600">
              Personaliza tu experiencia de banca digital
            </div>
          </div>

          <!-- Acordeón - Programa de beneficios -->
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <button @click="toggleAccordion('programa')" class="w-full px-6 py-4 flex justify-between items-center font-semibold text-blue-600 hover:bg-gray-50">
              <span>Programa de beneficios</span>
              <i class="fas fa-chevron-down" :class="{ 'rotate-180': accordion.programa }"></i>
            </button>
            <div v-if="accordion.programa" class="px-6 pb-4 border-t border-gray-200 text-sm text-gray-600">
              Accede a exclusivas ofertas y promociones
            </div>
          </div>

          <!-- Botón - Abrir nueva Cuenta -->
          <button class="w-full px-6 py-3 bg-teal-500 text-white rounded-lg font-semibold hover:bg-teal-600 transition-colors">
            Abrir nueva Cuenta 100% Online
          </button>

          <!-- Botón - Pago de tarjeta -->
          <button class="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Pago de tarjeta
          </button>

          <!-- Banner Ponle Corazón -->
          <div class="bg-gradient-to-br from-red-100 to-pink-100 rounded-lg p-6 text-center">
            <i class="fas fa-heart text-red-500 text-3xl mb-2"></i>
            <p class="font-semibold text-gray-800 text-sm">Ponle Corazón</p>
            <p class="text-xs text-gray-600 mt-1">Apoya causas sociales</p>
          </div>

          <!-- Widget - Puntos BBVA -->
          <div class="bg-blue-900 text-white rounded-lg p-6 shadow-md">
            <div class="flex items-center gap-3 mb-4">
              <i class="fas fa-coins text-yellow-400 text-2xl"></i>
              <div class="font-semibold">Puntos</div>
            </div>
            <p class="text-sm mb-4">Aún no tienes Puntos BBVA</p>
            <p class="text-xs opacity-90">Empieza a acumular puntos y canjéalos por viajes, productos y más.</p>
            <a href="#" class="text-xs text-cyan-300 hover:text-cyan-200 mt-3 inline-block">Ver opciones de canje →</a>
          </div>

          <!-- Widget - BBVA T-Cambio -->
          <div class="bg-blue-900 text-white rounded-lg p-6 shadow-md">
            <div class="flex items-center gap-3 mb-4">
              <i class="fas fa-exchange-alt text-cyan-400 text-2xl"></i>
              <div class="font-semibold">BBVA T-Cambio</div>
            </div>
            <p class="text-sm mb-2">Aquí encontrará un tipo de cambio preferencial para ti</p>
            <a href="#" class="text-xs text-cyan-300 hover:text-cyan-200 inline-block">Cotízalo ahora →</a>
          </div>
        </div>
      </div>
    </main>

    <!-- FAB - Chat Button -->
    <button class="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-xl z-50">
      <i class="fas fa-comments"></i>
      <span class="text-xs ml-1">Chat</span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/api'

const router = useRouter()
const currentSlide = ref(0)
const mostrarImportes = ref(false)
const usuario = ref(null)
const accordion = ref({
  paga: false,
  operaciones: false,
  configura: false,
  programa: false
})

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % 3
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + 3) % 3
}

const toggleImportes = () => {
  mostrarImportes.value = !mostrarImportes.value
}

const toggleAccordion = (section) => {
  accordion.value[section] = !accordion.value[section]
}

const handleSalir = () => {
  authService.logout()
  router.push('/')
}

onMounted(() => {
  // Obtener datos del usuario del localStorage
  const datosUsuario = localStorage.getItem('usuario')
  if (datosUsuario) {
    usuario.value = JSON.parse(datosUsuario)
  } else {
    // Si no hay usuario, redirigir al login
    router.push('/')
  }
})
</script>

<style scoped>
</style>
