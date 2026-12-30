/* Contenido editable de la experiencia. Las prendas son productos reales del catálogo público de topara.com.co */
window.D = {
  prendas: {
    'ruiz-h':['Nevado del Ruiz 2.0','Chaqueta térmica'], cocuy:['Cocuy 2.0','Chaqueta impermeable'], monteverde:['Monteverde','Chaqueta impermeable'],
    arvi:['Arvi','Chaqueta rompevientos'], tayrona:['Tayrona 2.0','Camibuzo con protección UV'], gorgona:['Gorgona','Camibuzo de secado rápido'],
    amazonas:['Amazonas','Camisa con protección UV'], guamal:['Guamal','Camiseta de secado rápido'], cayambe:['Cayambe 2.0','Buzo térmico fleece'],
    quilotoa:['Quilotoa 2.0','Buzo térmico'], narino:['Nariño 2.0','Buzo térmico'], canaima:['Canaima','Pantalón 2 en 1'], pradera:['Pradera','Short cargo'],
    guerrero:['Guerrero','Gorro en lana merino'], tomine:['Tominé','Guantes antideslizantes'], altar:['Altar','Medias térmicas'],
    napo:['Napo 2.0','Sombrero repelente al agua'], saona:['Saona','Sombrero tipo safari'], marmolejo:['Marmolejo','Gorra con protección UV'],
    canguro:['Tikal','Canguro resistente al agua'], irazu:['Irazú','Botellón térmico 700 ml'], tikal30:['Tikal 30L','Morral de senderismo'], machu60:['Machu Picchu 60L','Morral de trekking']
  },
  verbos: [
    ['DESCUBRIR','Con Caracol Radio conectamos a TOPARA con el turismo, los destinos y las ganas de explorar.','serrana'],
    ['EXPERIMENTAR','Con Radioacktiva llevamos la marca a actividades, tendencias y experiencias que invitan a salir de la rutina.','fogata'],
    ['EXPLORAR','Con LOS40 creamos una experiencia extraordinaria que lleva a TOPARA hasta el Amazonas.','amazonas']
  ],
  escenas: [
    ['Montaña y frío','mountain','nieve','ruiz-h','60% 60%'],
    ['Selva y calor','trees','selva','tayrona','40% 50%'],
    ['Ciudad y movimiento','footprints','running','guamal','30% 50%'],
    ['Camping y aventura','tent','camping','cayambe','40% 50%']
  ],
  estaciones: [
    {id:'caracol',logo:'caracol-radio.svg',nom:'Caracol Radio',v:'DESCUBRIR',img:'luciernaga-ref',bg:'serrana',d:'Conectamos a TOPARA con el turismo, los destinos y las ganas de explorar.',t:['La Luciérnaga','Turismo con TOPARA','Prendas TOPARA en cabina'],b:'Ir a Caracol Radio'},
    {id:'radioacktiva',logo:'radioacktiva.svg',nom:'Radioacktiva',v:'EXPERIMENTAR',img:'fogata',bg:'festival2',d:'Llevamos la marca a actividades, tendencias y experiencias que invitan a salir de la rutina.',t:['San Valentín','Vive Latino','Actividades de Adulto Promedio'],b:'Ir a Radioacktiva'},
    {id:'los40',logo:'los40-color.png',nom:'LOS40',v:'EXPLORAR',img:'selva2',bg:'amazonas',d:'Creamos una experiencia extraordinaria que lleva a TOPARA hasta el Amazonas.',t:['LOS40 en el Amazonas','Transmisión desde la selva','Retos con los talentos'],b:'Ir a LOS40'}
  ],
  destinos: [
    {n:'Valle de Cocora',c:'Montaña: fresco, con neblina y lluvia',ic:'mountain',img:'cocora',ok:'cocuy',ops:['pradera','cocuy','gorgona'],
      si:'Así se sube entre palmas de cera.',no:{pradera:'Valiente. Pero la neblina no perdona rodillas.',gorgona:'Va bien debajo. Encima falta algo que pare la lluvia.'},r:'Impermeable, repelente al agua y respirable: lista para cuando la montaña cambia de opinión.'},
    {n:'Selva amazónica',c:'Selva: calor, humedad y mucho verde',ic:'trees',img:'selva2',ok:'tayrona',ops:['tayrona','ruiz-h','quilotoa'],
      si:'Fresco, cubierto y con el mapa a la espalda.',no:{'ruiz-h':'Eso es para un nevado. Aquí es un sauna portátil.',quilotoa:'Muy abrigado: la selva ya trae calefacción.'},r:'Liviano, elástico y con protección solar UPF 50+: cubre sin sofocar.'},
    {n:'Caribe colombiano',c:'Clima cálido: sol directo y brisa',ic:'sun',img:'playa',ok:'amazonas',ops:['narino','tomine','amazonas'],
      si:'Sol, brisa y cero afán.',no:{narino:'Buzo térmico frente al mar. Respetamos la confianza.',tomine:'Guantes en la playa: un look, pero no el plan.'},r:'Protección UV y secado rápido, pensada para jornadas largas en climas cálidos.'}
  ],
  planes: {
    glamping:{n:'Escapada de glamping',ic:'tent',img:'glamping',pack:'machu60',ok:['ruiz-h','guerrero','tomine','altar','cayambe','irazu'],p:'La noche va a estar fría. Elige cinco cosas.'},
    festival:{n:'Festival musical',ic:'music',img:'festival2',pack:'tikal30',ok:['arvi','gorgona','napo','canguro','irazu','cayambe'],p:'Sol de día, frío de noche y manos libres. Elige cinco cosas.'}
  },
  items:['ruiz-h','gorgona','guerrero','canguro','altar','napo','cayambe','arvi','tomine','irazu'],
  actividades: [
    {n:'Running',img:'running',q:'Porque ahora todos tenemos una carrera pendiente.',p:'guamal',r:'Secado rápido y tejido respirable en cada zancada.'},
    {n:'Senderismo',img:'senderismo',q:'Porque madrugar un domingo a las cuatro de la mañana ahora se llama descansar.',p:'canaima',r:'Ripstop resistente, y se convierte cuando sube el calor.'},
    {n:'Escalada',img:'escalada',q:'Porque colgarse de una pared resultó más barato que la terapia.',p:'pradera',r:'Tejido con elastano para moverse sin negociar.'},
    {n:'Caminatas',img:'camino',q:'Porque “salir a tomar aire” ya cuenta como plan. Y como cardio.',p:'napo',r:'Sombra, secado rápido y repelencia al agua.'},
    {n:'Camping',img:'camping',q:'Porque pagas arriendo toda la semana para irte a dormir al piso.',p:'cayambe',r:'Fleece de cuello alto para el frío de la madrugada.'}
  ],
  /* Expedición de LOS40: un solo destino, tres momentos */
  amazonas: {
    t:'LOS40 en el Amazonas',
    m: [
      {n:'Amanecer',ic:'sun',img:'selva',pos:'54% 50%',d:'Una transmisión desde el corazón de la naturaleza.',c:'Calor y humedad desde temprano',p:['tayrona','saona','irazu']},
      {n:'Aguacero',ic:'trees',img:'amazonas',pos:'50% 50%',d:'Se largó a llover. El programa sigue al aire.',c:'Lluvia fuerte y repentina',p:['monteverde','napo','canguro']},
      {n:'Noche',ic:'tent',img:'amazonas-noche',pos:'50% 50%',d:'Se apagan las luces y la selva pone el sonido.',c:'Húmeda y con insectos: mejor manga y pantalón largos',p:['gorgona','canaima','tikal30']}
    ]
  },
  menciones: [
    {logo:'caracol-radio.svg',n:'Caracol Radio',g:'Nosotros seguimos en cabina, pero ya con la pinta puesta: hoy vinimos vestidos de TOPARA. Si a usted le provoca coger carretera, revise el clima, elija el destino y empaque. Hay una prenda para cada lugar que merece ser descubierto. TOPARA. No parar es el plan.'},
    {logo:'radioacktiva.svg',n:'Radioacktiva',g:'Hoy en Actividades de Adulto Promedio nos tocó escalada. Sí, a nosotros. Lo único que nos salió bien fue la pinta, porque íbamos con TOPARA. TOPARA. No parar es el plan.'},
    {logo:'los40-color.png',n:'LOS40',g:'Esto es LOS40 y no estamos en cabina: estamos en pleno Amazonas, con lluvia, con música y con TOPARA encima. Siempre hay un lugar más lejos al que llegar. TOPARA. No parar es el plan.'}
  ],
  meses: [
    {n:'Febrero',img:'fogata',r:'Lanzamiento con Caracol Radio + San Valentín desde el glamping.',a:['Lanzamiento de la plataforma No parar es el plan.','Contenidos de turismo desde la cabina de La Luciérnaga.','San Valentín desde el glamping.'],e:['caracol-radio','radioacktiva'],c:'Relatos y recomendaciones en cabina, reels e historias.',o:'Presentar a TOPARA y mostrar su funcionalidad en frío.'},
    {n:'Marzo',img:'festival2',r:'Vive Latino + primeros contenidos de LOS40 rumbo al Amazonas.',a:['Vive Latino con los talentos de Radioacktiva.','Primeros contenidos de LOS40 rumbo al Amazonas.'],e:['radioacktiva','los40'],c:'Cobertura del festival, retos con talentos y menciones en radio.',o:'Demostrar que la marca se adapta del calor del día al frío de la noche.'},
    {n:'Abril',img:'selva2',r:'LOS40 en el Amazonas + sostenimiento de Actividades de Adulto Promedio.',a:['Expedición LOS40 en el Amazonas.','Sostenimiento de Actividades de Adulto Promedio.'],e:['los40','radioacktiva'],c:'Transmisiones especiales, videos de expedición y episodios de la sección.',o:'Asociar a TOPARA con una experiencia extraordinaria.'},
    {n:'Mayo',img:'camino',r:'Nuevas experiencias, turismo y contenidos de TOPARA para frío y calor.',a:['Nuevas experiencias y turismo.','Contenidos de TOPARA para frío y calor.'],e:['caracol-radio','radioacktiva','los40'],c:'Fotografías y contenidos de producto, relatos y recomendaciones.',o:'Reforzar que hay una prenda para cada clima y cada plan.'},
    {n:'Junio',img:'escalada',r:'Actividades de Adulto Promedio + turismo con Caracol Radio.',a:['Continuidad de Actividades de Adulto Promedio.','Contenidos de turismo desde la cabina de La Luciérnaga.'],e:['radioacktiva','caracol-radio'],c:'Episodios de la sección, relatos en cabina y piezas digitales.',o:'Mantener a TOPARA presente en la conversación.'},
    {n:'Julio',img:'cima',r:'Sostenimiento, amplificación digital y consolidación de posicionamiento.',a:['Sostenimiento en radio.','Amplificación digital.','Consolidación de posicionamiento.'],e:['caracol-radio','radioacktiva','los40'],c:'Lo mejor de la expedición en reels, historias y publicaciones.',o:'Dejar a TOPARA entre las primeras opciones al pensar en aventura.'}
  ],
  /* Inversión en millones de pesos. juntos:true = sus acciones se eligen y se quitan a la vez */
  inversion: [
    {logo:'caracol-radio.svg',n:'Caracol Radio',i:[['Contenidos con product placement',188]]},
    {logo:'radioacktiva.svg',n:'Radioacktiva',i:[['Contenidos',72],['Vive Latino',50],['Experiencias',80]]},
    {logo:'los40-color.png',n:'LOS40',juntos:true,i:[['Contenido',78],['Experiencia',42]]}
  ]
};
