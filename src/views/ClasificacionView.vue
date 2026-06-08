<template>
  <div class="container mt-4">
    <h2>Clasificación de residuos</h2>

    <select v-model="filtro" class="form-select mb-4">
      <option>Todos</option>
      <option v-for="categoria in categorias" :key="categoria">{{ categoria }}</option>
    </select>

    <div class="row g-3">
      <div class="col-md-4" v-for="residuo in residuosFiltrados" :key="residuo.id">
        <div class="card shadow-sm p-3 rounded-4 h-100">
          <h4>{{ residuo.nombre }}</h4>
          <p><strong>Categoría:</strong> {{ residuo.categoria }}</p>

          <span class="badge bg-success mb-3" v-if="residuo.reciclable">Reciclable</span>
          <span class="badge bg-danger mb-3" v-else>No reciclable</span>

          <router-link :to="'/residuo/' + residuo.id" class="btn btn-success">
            Ver detalle
          </router-link>
        </div>
      </div>
    </div>

    <p v-if="residuosFiltrados.length === 0" class="text-muted mt-4">
      No hay residuos disponibles para esta categoría.
    </p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import residuos from '../mock/residuos'

const filtro = ref('Todos')
const categorias = ['Plástico', 'Vidrio', 'Papel', 'Cartón', 'Metal', 'Orgánico']

const residuosFiltrados = computed(() => {
  if (filtro.value === 'Todos') return residuos
  return residuos.filter(r => r.categoria === filtro.value)
})
</script>