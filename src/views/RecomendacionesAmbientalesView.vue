<template>
  <div class="container mt-4">
    <h2 class="mb-4">Recomendaciones ambientales 🌱</h2>

    <div class="card shadow-sm p-4 rounded-4 mb-4">
      <h4>Consejos generales</h4>

      <div class="row g-3 mt-2">
        <div class="col-md-4" v-for="consejo in consejosGenerales" :key="consejo.titulo">
          <div class="border rounded-4 p-3 h-100">
            <h5>{{ consejo.icono }} {{ consejo.titulo }}</h5>
            <p class="text-muted">{{ consejo.descripcion }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="card shadow-sm p-4 rounded-4">
      <h4>Recomendaciones según tipo de residuo</h4>

      <select v-model="categoriaSeleccionada" class="form-select my-3">
        <option v-for="categoria in categorias" :key="categoria">
          {{ categoria }}
        </option>
      </select>

      <ul class="list-group">
        <li
          v-for="recomendacion in recomendacionesFiltradas"
          :key="recomendacion"
          class="list-group-item"
        >
          {{ recomendacion }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const categoriaSeleccionada = ref('Plástico')

const categorias = ['Plástico', 'Vidrio', 'Papel', 'Cartón', 'Metal', 'Orgánico']

const consejosGenerales = [
  {
    icono: '🛍️',
    titulo: 'Reducir residuos',
    descripcion: 'Evite productos de un solo uso y prefiera opciones reutilizables.'
  },
  {
    icono: '🔁',
    titulo: 'Reutilizar materiales',
    descripcion: 'Use envases, bolsas y cajas más de una vez antes de desecharlos.'
  },
  {
    icono: '🧼',
    titulo: 'Preparar residuos',
    descripcion: 'Lave y seque los materiales antes de llevarlos a reciclar.'
  }
]

const recomendaciones = {
  Plástico: [
    'Lave los envases antes de reciclarlos.',
    'Compacte las botellas para ahorrar espacio.',
    'Evite consumir plásticos de un solo uso.'
  ],
  Vidrio: [
    'Separe el vidrio roto para evitar accidentes.',
    'No mezcle vidrio con residuos orgánicos.',
    'Reutilice frascos cuando sea posible.'
  ],
  Papel: [
    'Mantenga el papel limpio y seco.',
    'Evite reciclar papel con grasa o comida.',
    'Use ambas caras de las hojas antes de desecharlas.'
  ],
  Cartón: [
    'Doble las cajas para ahorrar espacio.',
    'No recicle cartón mojado o con grasa.',
    'Retire cintas o plásticos cuando sea posible.'
  ],
  Metal: [
    'Enjuague latas antes de reciclarlas.',
    'Separe tapas metálicas cuando sea necesario.',
    'Compacte latas si es posible.'
  ],
  Orgánico: [
    'Separe restos de comida de materiales reciclables.',
    'Use residuos orgánicos para compostaje.',
    'Evite mezclar orgánicos con plástico o vidrio.'
  ]
}

const recomendacionesFiltradas = computed(() => {
  return recomendaciones[categoriaSeleccionada.value]
})
</script>