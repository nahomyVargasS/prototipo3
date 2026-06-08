import { createRouter, createWebHistory } from "vue-router";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import HomeView from "../views/HomeView.vue";
import ClasificacionView from "../views/ClasificacionView.vue";
import ResiduoInfoView from "../views/ResiduoInfoView.vue";
import InformacionResiduosView from "../views/InformacionResiduosView.vue";
import EducacionAmbientalView from "../views/EducacionAmbientalView.vue";
import RecomendacionesAmbientalesView from "../views/RecomendacionesAmbientalesView.vue";
import CentrosReciclajeView from "../views/CentrosReciclajeView.vue";
import CentroDetalleView from "../views/CentroDetalleView.vue";
import CampaniasAmbientalesView from "../views/CampaniasAmbientalesView.vue";
import CampaniaDetalleView from "../views/CampaniaDetalleView.vue";
import RegistroResiduoView from "../views/RegistroResiduoView.vue";
import HistorialResiduosView from "../views/HistorialResiduosView.vue";
import EstadisticasReciclajeView from "../views/EstadisticasReciclajeView.vue";

const routes = [
  { path: "/", component: LoginView },
  { path: "/register", component: RegisterView },
  { path: "/home", component: HomeView },
  { path: "/clasificacion", component: ClasificacionView },
  { path: "/residuo/:id", component: ResiduoInfoView },
  { path: "/educacion", component: EducacionAmbientalView },
  { path: "/recomendaciones", component: RecomendacionesAmbientalesView },
  { path: "/informacion-residuos", component: InformacionResiduosView },
  { path: "/centros", component: CentrosReciclajeView },
  { path: "/centros/:id", component: CentroDetalleView },
  { path: "/campanias", component: CampaniasAmbientalesView },
  { path: "/campanias/:id", component: CampaniaDetalleView },
  { path: "/registro-residuo", component: RegistroResiduoView },
  { path: "/historial", component: HistorialResiduosView },
  { path: "/estadisticas", component: EstadisticasReciclajeView },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
