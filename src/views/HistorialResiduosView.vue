<template>
  <div class="container mt-4">
    <h2 class="mb-4">Historial de residuos clasificados 📋</h2>

    <div class="card shadow-sm p-4 rounded-4 mb-4">
      <h5>Consultar registros anteriores</h5>

      <div class="row g-3 mt-1">
        <div class="col-md-6">
          <label class="form-label">Filtrar por fecha</label>
          <input v-model="filtroFecha" type="date" class="form-control" />
        </div>

        <div class="col-md-6 d-flex align-items-end">
          <button class="btn btn-outline-secondary" @click="limpiarFiltro">
            Limpiar filtro
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="registrosFiltrados.length > 0"
      class="card shadow-sm p-4 rounded-4"
    >
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Residuo</th>
            <th>Categoría</th>
            <th>Cantidad</th>
            <th>Observación</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="registro in registrosFiltrados" :key="registro.id">
            <td>{{ registro.fecha }}</td>
            <td>{{ registro.nombreResiduo }}</td>
            <td>{{ registro.categoria }}</td>
            <td>{{ registro.cantidad }}</td>
            <td>{{ registro.observacion || "Sin observación" }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="alert alert-warning rounded-4">
      No existen registros de residuos clasificados para mostrar.
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { cargarDatosIniciales } from "../mock/datosIniciales";

const filtroFecha = ref("");
const historial = ref([]);

function cargarHistorial() {
  cargarDatosIniciales();

  try {
    const datosGuardados = JSON.parse(
      localStorage.getItem("historialResiduos"),
    );

    if (Array.isArray(datosGuardados)) {
      historial.value = datosGuardados;
    } else {
      historial.value = [];
    }
  } catch (error) {
    historial.value = [];
  }
}

onMounted(() => {
  cargarHistorial();
});

const registrosFiltrados = computed(() => {
  const registrosOrdenados = [...historial.value].sort((a, b) => {
    return new Date(b.fecha) - new Date(a.fecha);
  });

  if (!filtroFecha.value) {
    return registrosOrdenados;
  }

  return registrosOrdenados.filter(
    (registro) => registro.fecha === filtroFecha.value,
  );
});

function limpiarFiltro() {
  filtroFecha.value = "";
}
</script>
