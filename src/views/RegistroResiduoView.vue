<template>
  <div class="container mt-4">
    <h2 class="mb-4">Registrar residuo clasificado 📋</h2>

    <div class="card shadow-sm p-4 rounded-4">
      <div class="mb-3">
        <label class="form-label">Residuo</label>
        <select v-model="residuoSeleccionado" class="form-select">
          <option value="">Seleccione un residuo</option>
          <option
            v-for="residuo in residuos"
            :key="residuo.id"
            :value="residuo.id"
          >
            {{ residuo.nombre }} - {{ residuo.categoria }}
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label class="form-label">Categoría</label>
        <input class="form-control" :value="categoriaSeleccionada" disabled />
      </div>

      <div class="mb-3">
        <label class="form-label">Cantidad</label>
        <input
          v-model.number="cantidad"
          type="number"
          min="1"
          class="form-control"
          placeholder="Ingrese la cantidad"
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Fecha de clasificación</label>
        <input v-model="fecha" type="date" class="form-control" />
      </div>

      <div class="mb-3">
        <label class="form-label">Observación</label>
        <textarea
          v-model="observacion"
          class="form-control"
          rows="3"
          placeholder="Ejemplo: residuos limpios y secos"
        ></textarea>
      </div>

      <p v-if="error" class="text-danger">
        {{ error }}
      </p>

      <div v-if="mensaje" class="alert alert-success rounded-4">
        {{ mensaje }}
      </div>

      <button class="btn btn-success" @click="registrarResiduo">
        Guardar registro
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import residuos from "../mock/residuos";

const residuoSeleccionado = ref("");
const cantidad = ref(1);
const fecha = ref(new Date().toISOString().substring(0, 10));
const observacion = ref("");
const error = ref("");
const mensaje = ref("");

const residuoActual = computed(() => {
  return residuos.find(
    (residuo) => residuo.id === Number(residuoSeleccionado.value),
  );
});

const categoriaSeleccionada = computed(() => {
  return residuoActual.value ? residuoActual.value.categoria : "";
});

function registrarResiduo() {
  error.value = "";
  mensaje.value = "";

  if (!residuoSeleccionado.value) {
    error.value = "Debe seleccionar un residuo.";
    return;
  }

  if (!cantidad.value || cantidad.value <= 0) {
    error.value = "La cantidad debe ser un número positivo.";
    return;
  }

  if (!fecha.value) {
    error.value = "Debe seleccionar una fecha.";
    return;
  }

  const registrosGuardados =
    JSON.parse(localStorage.getItem("historialResiduos")) || [];

  const nuevoRegistro = {
    id: Date.now(),
    residuoId: residuoActual.value.id,
    nombreResiduo: residuoActual.value.nombre,
    categoria: residuoActual.value.categoria,
    cantidad: cantidad.value,
    fecha: fecha.value,
    observacion: observacion.value,
    usuario: "usuario-demo",
  };

  registrosGuardados.push(nuevoRegistro);

  localStorage.setItem("historialResiduos", JSON.stringify(registrosGuardados));

  mensaje.value = `Registro guardado correctamente: ${cantidad.value} residuo(s) de tipo ${residuoActual.value.categoria}.`;

  residuoSeleccionado.value = "";
  cantidad.value = 1;
  fecha.value = new Date().toISOString().substring(0, 10);
  observacion.value = "";
}
</script>
