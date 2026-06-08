<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
    <div class="container">

      <router-link
        to="/home"
        class="navbar-brand fw-bold text-white text-decoration-none"
      >
        🌱 EcoRecycle
      </router-link>

      <div>
        <router-link
          class="btn btn-outline-light me-2"
          to="/"
        >
          Login
        </router-link>

        <router-link
          class="btn btn-light"
          to="/home"
        >
          Inicio
        </router-link>
      </div>

    </div>
  </nav>
</template>