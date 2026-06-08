<template>
  <div class="container mt-4">
    <h2 class="mb-4">Información de residuos 📘</h2>

    <div class="row g-3">
      <div class="col-md-4" v-for="residuo in residuos" :key="residuo.id">
        <div class="card shadow-sm p-3 rounded-4 h-100">
          <h4>{{ residuo.nombre }}</h4>
          <p><strong>Categoría:</strong> {{ residuo.categoria }}</p>
          <p>{{ residuo.metodo }}</p>

          <router-link :to="'/residuo/' + residuo.id" class="btn btn-outline-success">
            Ver información completa
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import residuos from '../mock/residuos'
</script>