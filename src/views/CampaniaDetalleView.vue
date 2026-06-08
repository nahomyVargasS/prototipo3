<template>
  <div class="container mt-4">
    <div v-if="campania" class="card shadow p-4 rounded-4">
      <div class="d-flex justify-content-between align-items-start">
        <h2 class="text-success">{{ campania.nombre }}</h2>

        <span
          class="badge fs-6"
          :class="campania.estado === 'Activa' ? 'bg-success' : 'bg-secondary'"
        >
          {{ campania.estado }}
        </span>
      </div>

      <p class="text-muted mt-2">
        {{ campania.descripcion }}
      </p>

      <hr />

      <p>
        <strong>Fecha:</strong>
        {{ campania.fecha }}
      </p>

      <p>
        <strong>Hora:</strong>
        {{ campania.hora }}
      </p>

      <p>
        <strong>Provincia:</strong>
        {{ campania.provincia }}
      </p>

      <p>
        <strong>Cantón:</strong>
        {{ campania.canton }}
      </p>

      <p>
        <strong>Distrito:</strong>
        {{ campania.distrito }}
      </p>

      <p>
        <strong>Ubicación:</strong>
        {{ campania.ubicacion }}
      </p>

      <h5 class="mt-4">Materiales aceptados</h5>

      <div class="mb-3">
        <span
          v-for="residuo in campania.residuosAceptados"
          :key="residuo"
          class="badge bg-success me-2 mb-2"
        >
          {{ residuo }}
        </span>
      </div>

      <h5>Recomendaciones</h5>
      <p>{{ campania.recomendaciones }}</p>

      <router-link to="/campanias" class="btn btn-secondary mt-3">
        Volver a campañas
      </router-link>
    </div>

    <div v-else class="alert alert-danger rounded-4">
      Campaña ambiental no encontrada.
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import campanias from "../mock/campanias";

const route = useRoute();

const campania = campanias.find((c) => c.id == route.params.id);
</script>
