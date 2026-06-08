<template>
  <div class="container mt-4">
    <h2 class="mb-4">Educación ambiental 📘</h2>

    <div class="row g-3">
      <div class="col-md-4" v-for="tema in temas" :key="tema.titulo">
        <div class="card shadow-sm p-4 rounded-4 h-100">
          <h4>{{ tema.icono }} {{ tema.titulo }}</h4>
          <p class="text-muted">{{ tema.descripcion }}</p>

          <ul>
            <li v-for="punto in tema.puntos" :key="punto">
              {{ punto }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const temas = [
  {
    icono: '♻️',
    titulo: 'Importancia del reciclaje',
    descripcion: 'El reciclaje permite reducir la contaminación y aprovechar materiales reutilizables.',
    puntos: [
      'Disminuye la cantidad de residuos en vertederos.',
      'Reduce el consumo de recursos naturales.',
      'Ayuda a proteger el ambiente.'
    ]
  },
  {
    icono: '🗂️',
    titulo: 'Separación correcta',
    descripcion: 'Separar los residuos por categoría facilita su tratamiento y reutilización.',
    puntos: [
      'Plástico con plástico.',
      'Vidrio con vidrio.',
      'Papel y cartón limpios y secos.'
    ]
  },
  {
    icono: '🌱',
    titulo: 'Sostenibilidad ambiental',
    descripcion: 'La sostenibilidad busca satisfacer necesidades actuales sin afectar el futuro.',
    puntos: [
      'Consumir responsablemente.',
      'Reutilizar materiales.',
      'Reducir residuos innecesarios.'
    ]
  }
]
</script>