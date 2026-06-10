<template>
  <div class="container mt-4">
    <h2 class="mb-4">Centros de reciclaje 🏭</h2>

    <div class="card shadow-sm p-4 rounded-4 mb-4">
      <h5>Buscar centros de reciclaje</h5>

      <p class="text-muted">
        Busque por ubicación o por tipo de residuo para encontrar un lugar donde
        llevar el material.
      </p>

      <div class="row g-3 mt-1">
        <div class="col-md-6">
          <label class="form-label">Ubicación</label>
          <input
            v-model="busquedaUbicacion"
            class="form-control"
            placeholder="Provincia, cantón o distrito"
          />
        </div>

        <div class="col-md-6">
          <label class="form-label">Tipo de residuo</label>
          <select v-model="filtroResiduo" class="form-select">
            <option value="">Todos</option>
            <option value="Plástico">Plástico</option>
            <option value="Vidrio">Vidrio</option>
            <option value="Papel">Papel</option>
            <option value="Cartón">Cartón</option>
            <option value="Metal">Metal</option>
            <option value="Orgánico">Orgánico</option>
          </select>
        </div>
      </div>

      <button class="btn btn-outline-secondary mt-3" @click="limpiarBusqueda">
        Limpiar búsqueda
      </button>
    </div>

    <div v-if="centrosFiltrados.length > 0" class="row g-3">
      <div class="col-md-4" v-for="centro in centrosFiltrados" :key="centro.id">
        <div class="card shadow-sm p-3 rounded-4 h-100">
          <h4>{{ centro.nombre }}</h4>

          <p>
            <strong>Ubicación:</strong>
            {{ centro.distrito }}, {{ centro.canton }}, {{ centro.provincia }}
          </p>

          <p>
            <strong>Horario:</strong>
            {{ centro.horario }}
          </p>

          <p>
            <strong>Residuos aceptados:</strong>
          </p>

          <div class="mb-3">
            <span
              v-for="residuo in centro.residuosAceptados"
              :key="residuo"
              class="badge bg-success me-1 mb-1"
            >
              {{ residuo }}
            </span>
          </div>

          <router-link :to="'/centros/' + centro.id" class="btn btn-success">
            Ver detalles
          </router-link>
        </div>
      </div>
    </div>

    <div v-else class="alert alert-warning rounded-4">
      No existen centros de reciclaje disponibles para la ubicación indicada.
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import centros from "../mock/centros";

const busquedaUbicacion = ref("");

const filtroResiduo = ref("");

const centrosFiltrados = computed(() => {
  const texto = busquedaUbicacion.value.toLowerCase().trim();
  const residuo = filtroResiduo.value;

  return centros.filter((centro) => {
    const coincideUbicacion =
      texto === "" ||
      centro.provincia.toLowerCase().includes(texto) ||
      centro.canton.toLowerCase().includes(texto) ||
      centro.distrito.toLowerCase().includes(texto) ||
      centro.ubicacion.toLowerCase().includes(texto);

    const coincideResiduo =
      residuo === "" || centro.residuosAceptados.includes(residuo);

    return coincideUbicacion && coincideResiduo;
  });
});

function limpiarBusqueda() {
  busquedaUbicacion.value = "";
  filtroResiduo.value = "";
}
</script>
