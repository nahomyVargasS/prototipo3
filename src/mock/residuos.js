export default [
  {
    id: 1,
    nombre: 'Botella plástica',
    categoria: 'Plástico',
    reciclable: true,
    lavar: true,
    secar: true,
    separar: false,
    metodo: 'Lavar, secar y depositar en el contenedor de plástico.',
    recomendaciones: ['Retirar líquidos sobrantes', 'Compactar la botella si es posible']
  },
  {
    id: 2,
    nombre: 'Caja de cartón',
    categoria: 'Cartón',
    reciclable: true,
    lavar: false,
    secar: true,
    separar: true,
    metodo: 'Doblar y mantener seca antes de reciclarla.',
    recomendaciones: ['No reciclar si está contaminada con grasa', 'Separar cinta adhesiva si es posible']
  },
  {
    id: 3,
    nombre: 'Lata de aluminio',
    categoria: 'Metal',
    reciclable: true,
    lavar: true,
    secar: true,
    separar: false,
    metodo: 'Enjuagar, secar y colocar en el contenedor de metal.',
    recomendaciones: ['Evitar dejar restos de comida', 'Compactar si es posible']
  }
]