<template>
  <div class="container mt-5 col-md-4">
    <div class="card shadow p-4 rounded-4">
      <h2 class="text-success text-center">Iniciar sesión</h2>

      <input v-model="correo" class="form-control mb-3" placeholder="Correo electrónico" />
      <input v-model="password" type="password" class="form-control mb-3" placeholder="Contraseña" />

      <p v-if="error" class="text-danger">{{ error }}</p>

      <button class="btn btn-success w-100" @click="login">Ingresar</button>

      <router-link class="btn btn-link mt-2" to="/register">
        Crear cuenta
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const correo = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

function login() {
  if (!correo.value || !password.value) {
    error.value = 'Debe completar todos los campos.'
    return
  }

  router.push('/home')
}
</script>