<template>
  <div class="container mt-4">
    <h2 class="mb-4">Campañas ambientales 📅</h2>

    <div class="card shadow-sm p-4 rounded-4 mb-4">
      <h5>Filtrar campañas</h5>

      <div class="row g-3 mt-1">
        <div class="col-md-4">
          <label class="form-label">Ubicación</label>
          <input
            v-model="filtroUbicacion"
            class="form-control"
            placeholder="Provincia, cantón o distrito"
          />
        </div>

        <div class="col-md-4">
          <label class="form-label">Fecha</label>
          <input v-model="filtroFecha" type="date" class="form-control" />
        </div>

        <div class="col-md-4">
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

      <button class="btn btn-outline-secondary mt-3" @click="limpiarFiltros">
        Limpiar filtros
      </button>
    </div>

    <div class="alert alert-info rounded-4" v-if="campaniasActivas.length > 0">
      Actualmente existen {{ campaniasActivas.length }} campañas activas.
    </div>

    <div v-if="campaniasFiltradas.length > 0" class="row g-3">
      <div
        class="col-md-4"
        v-for="campania in campaniasFiltradas"
        :key="campania.id"
      >
        <div class="card shadow-sm p-3 rounded-4 h-100">
          <div class="d-flex justify-content-between align-items-start">
            <h4>{{ campania.nombre }}</h4>

            <span
              class="badge"
              :class="
                campania.estado === 'Activa' ? 'bg-success' : 'bg-secondary'
              "
            >
              {{ campania.estado }}
            </span>
          </div>

          <p class="text-muted">
            {{ campania.descripcion }}
          </p>

          <p>
            <strong>Ubicación:</strong>
            {{ campania.distrito }}, {{ campania.canton }}
          </p>

          <p>
            <strong>Fecha:</strong>
            {{ campania.fecha }}
          </p>

          <p>
            <strong>Residuos aceptados:</strong>
          </p>

          <div class="mb-3">
            <span
              v-for="residuo in campania.residuosAceptados"
              :key="residuo"
              class="badge bg-success me-1 mb-1"
            >
              {{ residuo }}
            </span>
          </div>

          <router-link
            :to="'/campanias/' + campania.id"
            class="btn btn-success"
          >
            Ver detalles
          </router-link>
        </div>
      </div>
    </div>

    <div v-else class="alert alert-warning rounded-4">
      No existen campañas registradas o no hay campañas que coincidan con los
      filtros seleccionados.
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import campanias from "../mock/campanias";

const filtroUbicacion = ref("");
const filtroFecha = ref("");
const filtroResiduo = ref("");

const campaniasActivas = computed(() => {
  return campanias.filter((campania) => campania.estado === "Activa");
});

const campaniasFiltradas = computed(() => {
  const ubicacion = filtroUbicacion.value.toLowerCase().trim();
  const fecha = filtroFecha.value;
  const residuo = filtroResiduo.value;

  return campanias.filter((campania) => {
    const coincideUbicacion =
      ubicacion === "" ||
      campania.provincia.toLowerCase().includes(ubicacion) ||
      campania.canton.toLowerCase().includes(ubicacion) ||
      campania.distrito.toLowerCase().includes(ubicacion) ||
      campania.ubicacion.toLowerCase().includes(ubicacion);

    const coincideFecha = fecha === "" || campania.fecha === fecha;

    const coincideResiduo =
      residuo === "" || campania.residuosAceptados.includes(residuo);

    return coincideUbicacion && coincideFecha && coincideResiduo;
  });
});

function limpiarFiltros() {
  filtroUbicacion.value = "";
  filtroFecha.value = "";
  filtroResiduo.value = "";
}
</script>
