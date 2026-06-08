<template>
  <div class="container mt-4">
    <h2 class="mb-4">Estadísticas de reciclaje 📊</h2>

    <div class="card shadow-sm p-4 rounded-4 mb-4">
      <h5>Filtrar estadísticas por período</h5>

      <div class="row g-3 mt-1">
        <div class="col-md-4">
          <label class="form-label">Tipo de período</label>
          <select v-model="tipoPeriodo" class="form-select">
            <option value="todos">Todos</option>
            <option value="dia">Día</option>
            <option value="semana">Semana</option>
            <option value="mes">Mes</option>
            <option value="rango">Rango de fechas</option>
          </select>
        </div>

        <div class="col-md-4" v-if="tipoPeriodo === 'dia'">
          <label class="form-label">Día</label>
          <input v-model="fechaDia" type="date" class="form-control" />
        </div>

        <div class="col-md-4" v-if="tipoPeriodo === 'semana'">
          <label class="form-label">Fecha dentro de la semana</label>
          <input v-model="fechaSemana" type="date" class="form-control" />
        </div>

        <div class="col-md-4" v-if="tipoPeriodo === 'mes'">
          <label class="form-label">Mes</label>
          <input v-model="fechaMes" type="month" class="form-control" />
        </div>

        <div class="col-md-4" v-if="tipoPeriodo === 'rango'">
          <label class="form-label">Fecha inicial</label>
          <input v-model="fechaInicio" type="date" class="form-control" />
        </div>

        <div class="col-md-4" v-if="tipoPeriodo === 'rango'">
          <label class="form-label">Fecha final</label>
          <input v-model="fechaFinal" type="date" class="form-control" />
        </div>

        <div class="col-md-4 d-flex align-items-end">
          <button class="btn btn-outline-secondary" @click="restablecerFiltros">
            Restablecer filtros
          </button>

          <button class="btn btn-outline-danger ms-2" @click="reiniciarDatos">
            Reiniciar datos de prueba
          </button>
        </div>
      </div>
    </div>

    <div v-if="registrosFiltrados.length > 0">
      <div class="row g-3 mb-4">
        <div class="col-md-4">
          <div class="card shadow-sm p-4 rounded-4 text-center h-100">
            <h5>Total de residuos clasificados</h5>
            <h2 class="text-success">{{ totalResiduos }}</h2>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card shadow-sm p-4 rounded-4 text-center h-100">
            <h5>Categoría más registrada</h5>
            <h2 class="text-success">{{ categoriaMayor }}</h2>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card shadow-sm p-4 rounded-4 text-center h-100">
            <h5>Cantidad de registros</h5>
            <h2 class="text-success">{{ registrosFiltrados.length }}</h2>
          </div>
        </div>
      </div>

      <div class="card shadow-sm p-4 rounded-4 mb-4">
        <h5 class="mb-3">Estadísticas por categoría</h5>

        <div
          v-for="item in estadisticasPorCategoria"
          :key="item.categoria"
          class="mb-3"
        >
          <div class="d-flex justify-content-between">
            <strong>{{ item.categoria }}</strong>
            <span>{{ item.cantidad }} residuo(s)</span>
          </div>

          <div class="progress">
            <div
              class="progress-bar bg-success"
              role="progressbar"
              :style="{ width: calcularPorcentaje(item.cantidad) + '%' }"
            >
              {{ calcularPorcentaje(item.cantidad) }}%
            </div>
          </div>
        </div>
      </div>

      <div class="card shadow-sm p-4 rounded-4">
        <h5 class="mb-3">Tabla de estadísticas</h5>

        <table class="table table-striped">
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Cantidad total</th>
              <th>Porcentaje</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in estadisticasPorCategoria" :key="item.categoria">
              <td>{{ item.categoria }}</td>
              <td>{{ item.cantidad }}</td>
              <td>{{ calcularPorcentaje(item.cantidad) }}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else class="alert alert-warning rounded-4">
      No existen registros de residuos clasificados para mostrar estadísticas.
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { reiniciarDatosIniciales } from "../mock/datosIniciales";

const historial = ref(
  JSON.parse(localStorage.getItem("historialResiduos")) || [],
);

const tipoPeriodo = ref("todos");
const fechaDia = ref("");
const fechaSemana = ref("");
const fechaMes = ref("");
const fechaInicio = ref("");
const fechaFinal = ref("");

const registrosFiltrados = computed(() => {
  if (tipoPeriodo.value === "todos") {
    return historial.value;
  }

  if (tipoPeriodo.value === "dia") {
    if (!fechaDia.value) return historial.value;
    return historial.value.filter(
      (registro) => registro.fecha === fechaDia.value,
    );
  }

  if (tipoPeriodo.value === "semana") {
    if (!fechaSemana.value) return historial.value;

    const fechaSeleccionada = new Date(fechaSemana.value);
    const inicioSemana = new Date(fechaSeleccionada);
    inicioSemana.setDate(
      fechaSeleccionada.getDate() - fechaSeleccionada.getDay(),
    );

    const finSemana = new Date(inicioSemana);
    finSemana.setDate(inicioSemana.getDate() + 6);

    return historial.value.filter((registro) => {
      const fechaRegistro = new Date(registro.fecha);
      return fechaRegistro >= inicioSemana && fechaRegistro <= finSemana;
    });
  }

  if (tipoPeriodo.value === "mes") {
    if (!fechaMes.value) return historial.value;
    return historial.value.filter((registro) =>
      registro.fecha.startsWith(fechaMes.value),
    );
  }

  if (tipoPeriodo.value === "rango") {
    if (!fechaInicio.value || !fechaFinal.value) return historial.value;

    return historial.value.filter((registro) => {
      return (
        registro.fecha >= fechaInicio.value &&
        registro.fecha <= fechaFinal.value
      );
    });
  }

  return historial.value;
});

const totalResiduos = computed(() => {
  return registrosFiltrados.value.reduce((total, registro) => {
    return total + Number(registro.cantidad);
  }, 0);
});

const estadisticasPorCategoria = computed(() => {
  const categorias = {
    Plástico: 0,
    Vidrio: 0,
    Papel: 0,
    Cartón: 0,
    Metal: 0,
    Orgánico: 0,
  };

  registrosFiltrados.value.forEach((registro) => {
    if (categorias[registro.categoria] !== undefined) {
      categorias[registro.categoria] += Number(registro.cantidad);
    }
  });

  return Object.entries(categorias)
    .map(([categoria, cantidad]) => ({
      categoria,
      cantidad,
    }))
    .filter((item) => item.cantidad > 0);
});

const categoriaMayor = computed(() => {
  if (estadisticasPorCategoria.value.length === 0) {
    return "Sin datos";
  }

  const mayor = estadisticasPorCategoria.value.reduce((actual, siguiente) => {
    return siguiente.cantidad > actual.cantidad ? siguiente : actual;
  });

  return mayor.categoria;
});

function calcularPorcentaje(cantidad) {
  if (totalResiduos.value === 0) {
    return 0;
  }

  return Math.round((cantidad / totalResiduos.value) * 100);
}

function restablecerFiltros() {
  tipoPeriodo.value = "todos";
  fechaDia.value = "";
  fechaSemana.value = "";
  fechaMes.value = "";
  fechaInicio.value = "";
  fechaFinal.value = "";
}

function reiniciarDatos() {
  reiniciarDatosIniciales();
  historial.value = JSON.parse(localStorage.getItem("historialResiduos")) || [];
}
</script>
