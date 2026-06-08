<template>
  <div class="container mt-5 col-md-5">
    <div class="card shadow p-4 rounded-4">
      <h2 class="text-success text-center">Crear cuenta</h2>

      <input v-model="nombre" class="form-control mb-3" placeholder="Nombre completo" />
      <input v-model="correo" class="form-control mb-3" placeholder="Correo electrónico" />
      <input v-model="password" type="password" class="form-control mb-3" placeholder="Contraseña" />

      <p v-if="error" class="text-danger">{{ error }}</p>
      <p v-if="success" class="text-success">{{ success }}</p>

      <button class="btn btn-success w-100" @click="registrar">Registrarme</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const nombre = ref('')
const correo = ref('')
const password = ref('')
const error = ref('')
const success = ref('')

function registrar() {
  error.value = ''
  success.value = ''

  if (!nombre.value || !correo.value || !password.value) {
    error.value = 'Debe completar todos los campos.'
    return
  }

  if (!correo.value.includes('@')) {
    error.value = 'Debe ingresar un correo válido.'
    return
  }

  if (password.value.length < 6) {
    error.value = 'La contraseña debe tener al menos 6 caracteres.'
    return
  }

  success.value = 'Cuenta creada correctamente.'
}
</script>