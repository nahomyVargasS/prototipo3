<template>
  <div class="container mt-4">
    <div v-if="residuo" class="card shadow p-4 rounded-4">
      <h2 class="text-success">{{ residuo.nombre }}</h2>

      <p><strong>Categoría:</strong> {{ residuo.categoria }}</p>
      <p><strong>¿Es reciclable?</strong> {{ residuo.reciclable ? 'Sí' : 'No' }}</p>

      <h5>Método correcto de reciclaje</h5>
      <p>{{ residuo.metodo }}</p>

      <h5>Preparación del residuo</h5>
      <ul>
        <li v-if="residuo.lavar">Debe lavarse antes de reciclarse.</li>
        <li v-if="residuo.secar">Debe secarse antes de reciclarse.</li>
        <li v-if="residuo.separar">Debe separarse de otros materiales.</li>
      </ul>

      <h5>Recomendaciones</h5>
      <ul>
        <li v-for="rec in residuo.recomendaciones" :key="rec">{{ rec }}</li>
      </ul>

      <router-link to="/clasificacion" class="btn btn-secondary mt-3">
        Volver a residuos
      </router-link>
    </div>

    <div v-else class="alert alert-danger">
      Residuo no encontrado.
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import residuos from '../mock/residuos'

const route = useRoute()
const residuo = residuos.find(r => r.id == route.params.id)
</script>