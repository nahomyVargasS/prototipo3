export function cargarDatosIniciales() {
  const historialExistente =
    JSON.parse(localStorage.getItem("historialResiduos")) || [];

  if (historialExistente.length > 0) {
    return;
  }

  const registrosIniciales = [
    {
      id: 1001,
      residuoId: 1,
      nombreResiduo: "Botella plástica",
      categoria: "Plástico",
      cantidad: 6,
      fecha: "2026-06-01",
      observacion: "Botellas limpias y aplastadas.",
      usuario: "usuario-demo",
    },
    {
      id: 1002,
      residuoId: 2,
      nombreResiduo: "Caja de cartón",
      categoria: "Cartón",
      cantidad: 4,
      fecha: "2026-06-03",
      observacion: "Cartón seco y doblado.",
      usuario: "usuario-demo",
    },
    {
      id: 1003,
      residuoId: 3,
      nombreResiduo: "Lata de aluminio",
      categoria: "Metal",
      cantidad: 8,
      fecha: "2026-06-05",
      observacion: "Latas lavadas.",
      usuario: "usuario-demo",
    },
    {
      id: 1004,
      residuoId: 4,
      nombreResiduo: "Botella de vidrio",
      categoria: "Vidrio",
      cantidad: 3,
      fecha: "2026-06-08",
      observacion: "Botellas separadas por color.",
      usuario: "usuario-demo",
    },
    {
      id: 1005,
      residuoId: 5,
      nombreResiduo: "Papel blanco",
      categoria: "Papel",
      cantidad: 10,
      fecha: "2026-06-10",
      observacion: "Papel sin grasa ni humedad.",
      usuario: "usuario-demo",
    },
    {
      id: 1006,
      residuoId: 6,
      nombreResiduo: "Cáscaras de frutas",
      categoria: "Orgánico",
      cantidad: 5,
      fecha: "2026-06-12",
      observacion: "Separadas para compostaje.",
      usuario: "usuario-demo",
    },
    {
      id: 1007,
      residuoId: 1,
      nombreResiduo: "Botella plástica",
      categoria: "Plástico",
      cantidad: 7,
      fecha: "2026-06-15",
      observacion: "Recolectadas después de una actividad familiar.",
      usuario: "usuario-demo",
    },
    {
      id: 1008,
      residuoId: 2,
      nombreResiduo: "Caja de cartón",
      categoria: "Cartón",
      cantidad: 2,
      fecha: "2026-06-18",
      observacion: "Cajas pequeñas de compras.",
      usuario: "usuario-demo",
    },
    {
      id: 1009,
      residuoId: 3,
      nombreResiduo: "Lata de aluminio",
      categoria: "Metal",
      cantidad: 6,
      fecha: "2026-06-21",
      observacion: "Latas de bebidas.",
      usuario: "usuario-demo",
    },
    {
      id: 1010,
      residuoId: 4,
      nombreResiduo: "Botella de vidrio",
      categoria: "Vidrio",
      cantidad: 2,
      fecha: "2026-06-24",
      observacion: "Envases de vidrio limpios.",
      usuario: "usuario-demo",
    },
    {
      id: 1011,
      residuoId: 5,
      nombreResiduo: "Papel blanco",
      categoria: "Papel",
      cantidad: 12,
      fecha: "2026-07-01",
      observacion: "Hojas usadas de estudio.",
      usuario: "usuario-demo",
    },
    {
      id: 1012,
      residuoId: 6,
      nombreResiduo: "Cáscaras de frutas",
      categoria: "Orgánico",
      cantidad: 9,
      fecha: "2026-07-03",
      observacion: "Residuos de cocina para compost.",
      usuario: "usuario-demo",
    },
  ];

  localStorage.setItem("historialResiduos", JSON.stringify(registrosIniciales));
}

export function reiniciarDatosIniciales() {
  localStorage.removeItem("historialResiduos");
  cargarDatosIniciales();
}
