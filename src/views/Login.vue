<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header Superior -->
    <header class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <div class="text-4xl font-bold text-blue-900">BBVA</div>
        <div class="text-blue-900 font-semibold text-sm cursor-pointer hover:opacity-80">Ir a BBVA Perú</div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 bg-gray-100 px-8 py-12">
      <div class="max-w-7xl mx-auto grid grid-cols-3 gap-8">
        <!-- Tarjeta Izquierda - Formulario -->
        <div class="col-span-2 bg-white rounded-lg shadow-md p-12">
          <h1 class="text-5xl font-serif font-bold text-blue-900 mb-3">¡Hola!</h1>
          <p class="text-gray-600 text-sm mb-10">Completa tus datos y disfruta de tu Banca por Internet</p>

          <form class="space-y-6" @submit.prevent>
            <!-- Tipo de Documento -->
            <div>
              <label class="form-label">Tipo de documento</label>
              <select v-model="formData.tipoDocumento" class="form-input appearance-none bg-white pr-10" style="background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%23003366%22><path fill-rule=%22evenodd%22 d=%22M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z%22 clip-rule=%22evenodd%22/></svg>'); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.5em 1.5em;">
                <option>DNI</option>
                <option>Pasaporte</option>
                <option>Carné de Extranjería</option>
                <option>RUC</option>
              </select>
            </div>

            <!-- Número de Documento -->
            <div>
              <label class="form-label">Número de documento</label>
              <input v-model="formData.documento" type="text" class="form-input" placeholder="Ingresa tu número de documento">
            </div>

            <!-- Recordar Documento -->
            <div class="flex items-center gap-3 bg-gray-50 p-4 rounded-lg">
              <div class="flex items-center gap-2">
                <input type="checkbox" v-model="formData.recordar" id="remember" class="w-5 h-5 cursor-pointer accent-blue-900">
                <label for="remember" class="text-sm text-gray-700 cursor-pointer">Recordar documento</label>
              </div>
              <div class="flex items-center justify-center w-5 h-5 rounded-full border border-gray-400 text-xs text-gray-600 cursor-help" title="Mantén tu documento guardado de forma segura">?</div>
            </div>

            <!-- Contraseña -->
            <div>
              <label class="form-label">Contraseña de Banca por Internet</label>
              <div class="relative">
                <input 
                  v-model="formData.password" 
                  :type="showPassword ? 'text' : 'password'" 
                  class="form-input" 
                  placeholder="Ingresa tu contraseña">
                <button type="button" @click="showPassword = !showPassword" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-900">
                  <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Olvidé Contraseña -->
            <div class="text-sm">
              <a href="#" class="text-blue-900 font-semibold hover:underline">¿Olvidaste o bloqueaste tu contraseña?</a>
            </div>

            <!-- Botones -->
            <div class="flex gap-4 pt-6">
              <button @click="handleIngresar" :disabled="isLoading" class="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed">
                {{ isLoading ? 'Ingresando...' : 'Ingresar' }}
              </button>
              <button @click="handleAfiliacion" class="btn-secondary flex-1">Afíliate</button>
            </div>

            <!-- Mensaje de Login -->
            <div v-if="loginMessage" class="mt-4 p-4 rounded-lg" :class="loginMessage.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'">
              <p class="text-sm font-semibold flex items-center gap-2">
                <i :class="loginMessage.type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle'"></i>
                {{ loginMessage.text }}
              </p>
            </div>
          </form>
        </div>

        <!-- Tarjeta Derecha - Promoción -->
        <div class="bg-white rounded-lg shadow-md p-8 relative overflow-hidden flex flex-col">
          <!-- Badge Nuevo -->
          <div class="absolute top-4 right-4 w-20 h-20 bg-yellow-300 rounded-full flex items-center justify-center font-bold text-sm text-gray-800 shadow-md">
            ¡Nuevo!
          </div>

          <!-- Ilustración Teléfono -->
          <div class="absolute top-6 left-6 text-6xl text-blue-400 opacity-90" style="transform: rotate(-15deg);">
            <i class="fas fa-mobile-alt"></i>
          </div>

          <!-- Contenido Promoción -->
          <div class="mt-32 flex-1 flex flex-col justify-between">
            <div>
              <h2 class="text-2xl font-serif font-bold text-blue-900 mb-4 leading-tight">Hazte cliente BBVA, sin trámites ni colas.</h2>
              <p class="text-sm text-gray-600 leading-relaxed">Abre tu Cuenta Digital en minutos y empieza a ahorrar desde donde estés.</p>
            </div>

            <button class="btn-primary w-full">Descarga aquí</button>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-blue-900 text-white px-8 py-8 mt-auto">
      <div class="max-w-7xl mx-auto flex justify-between items-start mb-6">
        <div class="text-3xl font-bold">BBVA</div>
        <div class="flex gap-4">
          <a href="#" class="w-9 h-9 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition">
            <i class="fab fa-facebook-f text-white text-sm"></i>
          </a>
          <a href="#" class="w-9 h-9 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition">
            <i class="fab fa-x-twitter text-white text-sm"></i>
          </a>
          <a href="#" class="w-9 h-9 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition">
            <i class="fab fa-instagram text-white text-sm"></i>
          </a>
          <a href="#" class="w-9 h-9 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition">
            <i class="fab fa-linkedin-in text-white text-sm"></i>
          </a>
          <a href="#" class="w-9 h-9 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition">
            <i class="fab fa-youtube text-white text-sm"></i>
          </a>
        </div>
      </div>
      <div class="text-xs text-blue-100">
        <p>Llámanos (01) 595-0000 | Banco BBVA Perú - RUC 20100130204</p>
        <p>Av. República de Panamá 3055, San Isidro, Lima - Perú</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/api'

const router = useRouter()
const showPassword = ref(false)
const isLoading = ref(false)
const loginMessage = ref(null)

const formData = ref({
  tipoDocumento: 'DNI',
  documento: '',
  recordar: false,
  password: ''
})

const handleIngresar = async () => {
  isLoading.value = true
  loginMessage.value = null

  try {
    if (!formData.value.documento || !formData.value.password) {
      loginMessage.value = {
        type: 'error',
        text: 'Por favor completa todos los campos'
      }
      return
    }

    // Guardar documento si se selecciona recordar
    if (formData.value.recordar) {
      localStorage.setItem('documentoGuardado', formData.value.documento)
      localStorage.setItem('tipoDocumentoGuardado', formData.value.tipoDocumento)
    }

    const response = await authService.login(
      formData.value.tipoDocumento,
      formData.value.documento,
      formData.value.password
    )

    // Guardar datos del usuario
    localStorage.setItem('usuario', JSON.stringify({
      id: response.usuario.id,
      tipo_documento: response.usuario.tipo_documento,
      numero_documento: response.usuario.numero_documento
    }))

    loginMessage.value = {
      type: 'success',
      text: '¡Bienvenido! Redirigiendo...'
    }

    // Redirigir al dashboard después de 1.5 segundos
    setTimeout(() => {
      router.push('/dashboard')
    }, 1500)
  } catch (error) {
    loginMessage.value = {
      type: 'error',
      text: error.message || 'Error al iniciar sesión'
    }
  } finally {
    isLoading.value = false
  }
}

const handleAfiliacion = () => {
  router.push('/afiliacion')
}
</script>

<style scoped>
</style>
