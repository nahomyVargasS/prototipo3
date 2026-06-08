<template>
  <div class="container mt-4">
    <div v-if="centro" class="card shadow p-4 rounded-4">
      <h2 class="text-success">{{ centro.nombre }}</h2>

      <p class="text-muted">{{ centro.descripcion }}</p>

      <hr />

      <p>
        <strong>Provincia:</strong>
        {{ centro.provincia }}
      </p>

      <p>
        <strong>Cantón:</strong>
        {{ centro.canton }}
      </p>

      <p>
        <strong>Distrito:</strong>
        {{ centro.distrito }}
      </p>

      <p>
        <strong>Dirección:</strong>
        {{ centro.direccion }}
      </p>

      <p>
        <strong>Horario de atención:</strong>
        {{ centro.horario }}
      </p>

      <p>
        <strong>Contacto:</strong>
        {{ centro.contacto }}
      </p>

      <h5 class="mt-4">Tipos de residuos aceptados</h5>

      <div class="mb-3">
        <span
          v-for="residuo in centro.residuosAceptados"
          :key="residuo"
          class="badge bg-success me-2 mb-2"
        >
          {{ residuo }}
        </span>
      </div>

      <router-link to="/centros" class="btn btn-secondary mt-3">
        Volver a centros
      </router-link>
    </div>

    <div v-else class="alert alert-danger rounded-4">
      Centro de reciclaje no encontrado.
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import centros from "../mock/centros";

const route = useRoute();

const centro = centros.find((c) => c.id == route.params.id);
</script>
