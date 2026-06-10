<template>
  <div class="container mt-4">
    <h2 class="mb-2">Dashboard de Reciclaje ♻️</h2>
    <p class="text-muted mb-4">
      Seleccione una opción para clasificar residuos, encontrar lugares de
      reciclaje o revisar su progreso.
    </p>

    <section class="mb-5">
      <h4 class="mb-3">Acciones principales</h4>

      <div class="row g-3">
        <div class="col-md-3">
          <router-link
            to="/clasificacion"
            class="text-decoration-none text-dark"
          >
            <div
              class="card shadow-sm p-3 rounded-4 h-100 card-click border-success"
            >
              <h5>♻️ Clasificar residuos</h5>
              <p class="text-muted">
                Identifique la categoría correcta del material.
              </p>
            </div>
          </router-link>
        </div>

        <div class="col-md-3">
          <router-link to="/centros" class="text-decoration-none text-dark">
            <div
              class="card shadow-sm p-3 rounded-4 h-100 card-click border-success"
            >
              <h5>🏭 Centros de reciclaje</h5>
              <p class="text-muted">
                Busque centros por provincia, cantón o distrito.
              </p>
            </div>
          </router-link>
        </div>

        <div class="col-md-3">
          <router-link
            to="/registro-residuo"
            class="text-decoration-none text-dark"
          >
            <div
              class="card shadow-sm p-3 rounded-4 h-100 card-click border-success"
            >
              <h5>➕ Registrar residuo</h5>
              <p class="text-muted">
                Guarde residuos clasificados en su historial.
              </p>
            </div>
          </router-link>
        </div>

        <div class="col-md-3">
          <router-link
            to="/estadisticas"
            class="text-decoration-none text-dark"
          >
            <div
              class="card shadow-sm p-3 rounded-4 h-100 card-click border-success"
            >
              <h5>📊 Estadísticas</h5>
              <p class="text-muted">Visualice su avance de reciclaje.</p>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <section class="mb-5">
      <h4 class="mb-3">Información y seguimiento</h4>

      <div class="row g-3">
        <div class="col-md-3">
          <router-link
            to="/informacion-residuos"
            class="text-decoration-none text-dark"
          >
            <div class="card shadow-sm p-3 rounded-4 h-100 card-click">
              <h5>📘 Información de residuos</h5>
              <p class="text-muted">
                Consulte detalles y métodos de reciclaje.
              </p>
            </div>
          </router-link>
        </div>

        <div class="col-md-3">
          <router-link to="/campanias" class="text-decoration-none text-dark">
            <div class="card shadow-sm p-3 rounded-4 h-100 card-click">
              <h5>📅 Campañas ambientales</h5>
              <p class="text-muted">
                Revise actividades de reciclaje disponibles.
              </p>
            </div>
          </router-link>
        </div>

        <div class="col-md-3">
          <router-link to="/historial" class="text-decoration-none text-dark">
            <div class="card shadow-sm p-3 rounded-4 h-100 card-click">
              <h5>📋 Historial</h5>
              <p class="text-muted">
                Consulte residuos registrados anteriormente.
              </p>
            </div>
          </router-link>
        </div>

        <div class="col-md-3">
          <router-link to="/educacion" class="text-decoration-none text-dark">
            <div class="card shadow-sm p-3 rounded-4 h-100 card-click">
              <h5>🎓 Educación ambiental</h5>
              <p class="text-muted">
                Aprenda sobre reciclaje y sostenibilidad.
              </p>
            </div>
          </router-link>
        </div>

        <div class="col-md-3">
          <router-link
            to="/recomendaciones"
            class="text-decoration-none text-dark"
          >
            <div class="card shadow-sm p-3 rounded-4 h-100 card-click">
              <h5>🌱 Recomendaciones</h5>
              <p class="text-muted">
                Consejos para reducir, reutilizar y reciclar.
              </p>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <div class="alert alert-success mt-4 rounded-4">
      ♻️ Consejo ecológico: lave y seque los envases antes de reciclarlos para
      facilitar su procesamiento.
    </div>
  </div>
</template>

<style scoped>
.card-click {
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.card-click:hover {
  transform: translateY(-4px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

h5 {
  font-weight: 600;
}
</style>
