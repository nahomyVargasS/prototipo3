<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
    <div class="container">
      <router-link
        to="/home"
        class="navbar-brand fw-bold text-white text-decoration-none"
      >
        🌱 EcoRecycle
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarEcoRecycle"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="navbarEcoRecycle" class="collapse navbar-collapse">
        <div class="navbar-nav ms-auto align-items-lg-center gap-2">
          <router-link class="nav-link text-white" to="/home">
            Inicio
          </router-link>

          <router-link class="nav-link text-white" to="/centros">
            Centros
          </router-link>

          <router-link class="nav-link text-white" to="/campanias">
            Campañas
          </router-link>

          <router-link class="nav-link text-white" to="/registro-residuo">
            Registrar
          </router-link>

          <router-link class="nav-link text-white" to="/historial">
            Historial
          </router-link>

          <router-link class="nav-link text-white" to="/estadisticas">
            Estadísticas
          </router-link>

          <button class="btn btn-outline-light btn-sm" @click="volver">
            ← Volver
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function volver() {
  router.back();
}
</script>
