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
        <!-- Tarjeta Izquierda - Formulario Afiliación Completo -->
        <div class="col-span-2 bg-white rounded-lg shadow-md p-12">
          <h1 class="text-4xl font-serif font-bold text-blue-900 mb-8">Afíliate a nuestros canales digitales</h1>
          <p class="text-gray-600 text-sm mb-8">Para empezar, completa todos los siguientes datos</p>

          <form class="space-y-6" @submit.prevent>
            <!-- Tipo de Documento -->
            <div>
              <label class="form-label">Tipo de documento *</label>
              <select v-model="formData.tipoDocumento" class="form-input appearance-none bg-white pr-10" style="background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%23003366%22><path fill-rule=%22evenodd%22 d=%22M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z%22 clip-rule=%22evenodd%22/></svg>'); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.5em 1.5em;" required>
                <option value="">Seleccionar tipo de documento</option>
                <option value="DNI">DNI</option>
                <option value="RUC">RUC</option>
                <option value="CARNEEXTRANJERIA">Carné de Extranjería</option>
                <option value="PASAPORTE">Pasaporte</option>
              </select>
            </div>

            <!-- Número de Documento -->
            <div>
              <label class="form-label">Número de documento *</label>
              <input v-model="formData.numeroDocumento" type="text" class="form-input" placeholder="Ingresa tu número de documento" required>
            </div>

            <!-- Nombre Completo -->
            <div>
              <label class="form-label">Nombre completo *</label>
              <input v-model="formData.nombreCompleto" type="text" class="form-input" placeholder="Ingresa tu nombre completo" required>
            </div>

            <!-- Tipo de Cuenta -->
            <div>
              <label class="form-label">Tipo de cuenta *</label>
              <select v-model="formData.tipoCuenta" class="form-input appearance-none bg-white pr-10" style="background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%23003366%22><path fill-rule=%22evenodd%22 d=%22M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z%22 clip-rule=%22evenodd%22/></svg>'); background-repeat: no-repeat; background-position: right 0.75rem center; background-size: 1.5em 1.5em;" required>
                <option value="">Seleccionar tipo de cuenta</option>
                <option value="CORRIENTE">Cuenta Corriente</option>
                <option value="AHORROS">Cuenta de Ahorros</option>
                <option value="CREDITO">Tarjeta de Crédito</option>
                <option value="DEBITO">Tarjeta de Débito</option>
                <option value="DIGITAL">Cuenta Digital</option>
              </select>
            </div>

            <!-- Email -->
            <div>
              <label class="form-label">Email *</label>
              <input v-model="formData.email" type="email" class="form-input" placeholder="Ingresa tu correo electrónico" required>
            </div>

            <!-- Teléfono -->
            <div>
              <label class="form-label">Teléfono *</label>
              <input v-model="formData.telefono" type="tel" class="form-input" placeholder="Ingresa tu número de teléfono" required>
            </div>

            <!-- Contraseña -->
            <div>
              <label class="form-label">Contraseña *</label>
              <div class="relative">
                <input 
                  v-model="formData.password" 
                  :type="showPassword ? 'text' : 'password'" 
                  class="form-input" 
                  placeholder="Ingresa tu contraseña (mín. 8 caracteres)" 
                  required>
                <button type="button" @click="showPassword = !showPassword" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-900">
                  <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Confirmar Contraseña -->
            <div>
              <label class="form-label">Confirmar contraseña *</label>
              <div class="relative">
                <input 
                  v-model="formData.confirmPassword" 
                  :type="showConfirmPassword ? 'text' : 'password'" 
                  class="form-input" 
                  placeholder="Confirma tu contraseña" 
                  required>
                <button type="button" @click="showConfirmPassword = !showConfirmPassword" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-900">
                  <i :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
              </div>
              <p v-if="passwordMismatch" class="text-xs text-red-600 mt-1">
                <i class="fas fa-exclamation-circle"></i> Las contraseñas no coinciden
              </p>
            </div>

            <!-- Términos y Condiciones -->
            <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div class="max-h-24 overflow-y-auto mb-3 text-xs text-gray-600">
                <p class="mb-2"><strong>Términos y Condiciones</strong></p>
                <p class="mb-2">Al aceptar estos términos, reconozco que he leído y entendido los términos de servicio de BBVA Perú. Declaro que soy mayor de edad y que los datos proporcionados son veraces. Autorizo a BBVA a contactarme para propósitos relacionados con mi cuenta bancaria.</p>
                <p class="mb-2">BBVA se compromete a proteger mis datos de acuerdo con la Ley de Protección de Datos Personales. Entiendo que puedo revocar esta autorización en cualquier momento.</p>
                <p>Para más información, consulta nuestra <span class="text-blue-900 font-semibold cursor-pointer hover:underline">Política de Privacidad</span></p>
              </div>
              <div class="flex items-center gap-2">
                <input type="checkbox" v-model="formData.aceptaTerminos" id="terminos" class="w-4 h-4 cursor-pointer accent-blue-900" required>
                <label for="terminos" class="text-sm text-gray-700 cursor-pointer">
                  Acepto los términos y condiciones *
                </label>
              </div>
            </div>

            <!-- Botón Continuar -->
            <div class="pt-6">
              <button 
                @click="handleContinuar" 
                :disabled="!isFormValid" 
                class="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
                Continuar
              </button>
            </div>

            <!-- Mensaje de validación -->
            <p v-if="validationMessage" class="text-center text-sm" :class="validationMessage.type === 'error' ? 'text-red-600' : 'text-green-600'">
              <i class="fas" :class="validationMessage.type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'"></i>
              {{ validationMessage.text }}
            </p>
          </form>
        </div>

        <!-- Tarjeta Derecha - Promoción -->
        <div class="bg-gray-200 rounded-lg shadow-md p-8 flex flex-col">
          <!-- Ilustración Tarjeta -->
          <div class="text-6xl text-blue-400 mb-8">
            <i class="fas fa-credit-card"></i>
          </div>

          <div class="flex-1 flex flex-col justify-between">
            <div>
              <h2 class="text-2xl font-serif font-bold text-blue-900 mb-4">¿Aún no tienes una tarjeta de débito o crédito BBVA?</h2>
              <p class="text-sm text-gray-700 leading-relaxed">Solicítala en cualquiera de nuestras oficinas.</p>
            </div>

            <a href="#" class="text-blue-900 font-semibold text-sm hover:underline">Ubicar oficinas →</a>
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { afiliacionService } from '../services/api'

const router = useRouter()
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const validationMessage = ref(null)
const isLoading = ref(false)

const formData = ref({
  tipoDocumento: '',
  numeroDocumento: '',
  nombreCompleto: '',
  tipoCuenta: '',
  email: '',
  telefono: '',
  password: '',
  confirmPassword: '',
  aceptaTerminos: false
})

const passwordMismatch = computed(() => {
  return formData.value.password && formData.value.confirmPassword && 
         formData.value.password !== formData.value.confirmPassword
})

const isFormValid = computed(() => {
  return formData.value.tipoDocumento &&
         formData.value.numeroDocumento &&
         formData.value.nombreCompleto &&
         formData.value.tipoCuenta &&
         formData.value.email &&
         formData.value.telefono &&
         formData.value.password &&
         formData.value.confirmPassword &&
         formData.value.password === formData.value.confirmPassword &&
         formData.value.aceptaTerminos
})

const handleContinuar = async () => {
  isLoading.value = true
  validationMessage.value = null

  try {
    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.value.email)) {
      validationMessage.value = {
        type: 'error',
        text: 'Por favor ingresa un email válido'
      }
      return
    }

    // Validación de contraseña
    if (formData.value.password.length < 8) {
      validationMessage.value = {
        type: 'error',
        text: 'La contraseña debe tener al menos 8 caracteres'
      }
      return
    }

    // Enviar datos al backend
    const response = await afiliacionService.registrar({
      tipo_documento: formData.value.tipoDocumento,
      numero_documento: formData.value.numeroDocumento,
      nombre_completo: formData.value.nombreCompleto,
      tipo_cuenta: formData.value.tipoCuenta,
      email: formData.value.email,
      telefono: formData.value.telefono,
      contraseña: formData.value.password,
      confirmar_contraseña: formData.value.confirmPassword,
      acepta_terminos: formData.value.aceptaTerminos
    })

    // Si todo es válido
    validationMessage.value = {
      type: 'success',
      text: '¡Registro completado exitosamente!'
    }
    
    setTimeout(() => {
      router.push('/')
    }, 2000)
  } catch (error) {
    validationMessage.value = {
      type: 'error',
      text: error.message || 'Error al registrar'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
</style>
