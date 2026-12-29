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
    ['EXPLORAR','Con LOS40 creamos experiencias extraordinarias que llevan a TOPARA a lugares inesperados.','nieve']
  ],
  escenas: [
    ['Montaña y frío','mountain','nieve','ruiz-h','60% 60%'],
    ['Selva y calor','trees','selva','tayrona','40% 50%'],
    ['Ciudad y movimiento','footprints','running','guamal','30% 50%'],
    ['Camping y aventura','tent','camping','cayambe','40% 50%']
  ],
  estaciones: [
    {id:'caracol',logo:'caracol-radio.svg',nom:'Caracol Radio',v:'DESCUBRIR',img:'luciernaga-ref',bg:'serrana',d:'Conectamos a TOPARA con el turismo, los destinos y las ganas de explorar.',t:['La Luciérnaga','Turismo con TOPARA','Destinos y paisajes colombianos'],b:'Ir a Caracol Radio'},
    {id:'radioacktiva',logo:'radioacktiva.svg',nom:'Radioacktiva',v:'EXPERIMENTAR',img:'fogata',bg:'festival2',d:'Llevamos la marca a actividades, tendencias y experiencias que invitan a salir de la rutina.',t:['San Valentín','Vive Latino','Actividades de Adulto Promedio'],b:'Ir a Radioacktiva'},
    {id:'los40',logo:'los40-color.png',nom:'LOS40',v:'EXPLORAR',img:'desierto2',bg:'nieve',d:'Creamos experiencias extraordinarias que llevan a TOPARA a lugares inesperados.',t:['LOS40 en la selva','LOS40 en las alturas','LOS40 en el desierto'],b:'Ir a LOS40'}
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
  expediciones: {
    selva:{n:'Selva',t:'LOS40 en la selva',img:'selva',pos:'54% 50%',ic:'trees',d:'Una transmisión desde el corazón de la naturaleza.',c:'Cálido y muy húmedo, con lluvia frecuente',p:['tayrona','monteverde','saona']},
    nevado:{n:'Nevado',t:'LOS40 en las alturas',img:'nieve',pos:'42% 50%',ic:'mountain-snow',d:'Contenido desde un nevado colombiano.',c:'Frío intenso, viento y sol de altura',p:['ruiz-h','guerrero','tomine']},
    desierto:{n:'Desierto',t:'LOS40 en el desierto',img:'desierto',pos:'82% 50%',ic:'sun',d:'Una experiencia en uno de los escenarios más cálidos del país.',c:'Calor seco, sol directo y brisa fuerte',p:['gorgona','marmolejo','irazu']}
  },
  menciones: [
    {logo:'caracol-radio.svg',n:'Caracol Radio',g:'Si este fin de semana le provoca coger carretera, haga como nosotros: revise el clima, elija el destino y empaque TOPARA. Hay una prenda para cada lugar que merece ser descubierto. TOPARA. No parar es el plan.'},
    {logo:'radioacktiva.svg',n:'Radioacktiva',g:'Hoy en Actividades de Adulto Promedio nos tocó escalada. Sí, a nosotros. Lo único que nos salió bien fue la pinta, porque íbamos con TOPARA. TOPARA. No parar es el plan.'},
    {logo:'los40-color.png',n:'LOS40',g:'Esto es LOS40 y no estamos en cabina: estamos en medio de la selva, con lluvia, con música y con TOPARA encima. Siempre hay un lugar más lejos al que llegar. TOPARA. No parar es el plan.'}
  ],
  meses: [
    {n:'Enero',img:'serrana',r:'Lanzamiento de la plataforma y contenidos iniciales de turismo con Caracol Radio.',a:['Lanzamiento de la plataforma No parar es el plan.','Contenidos iniciales de turismo con Caracol Radio.'],e:['caracol-radio'],c:'Relatos de viaje, recomendaciones de destinos y piezas digitales.',o:'Presentar a TOPARA y abrir la conversación.'},
    {n:'Febrero',img:'fogata',r:'San Valentín desde el glamping + continuidad de Actividades de Adulto Promedio.',a:['San Valentín desde el glamping.','Continuidad de Actividades de Adulto Promedio.'],e:['radioacktiva'],c:'Contenidos de entretenimiento con los talentos, reels e historias.',o:'Mostrar comodidad y funcionalidad en escenarios de frío.'},
    {n:'Marzo',img:'festival2',r:'Vive Latino + primeras expediciones LOS40.',a:['Vive Latino con los talentos de Radioacktiva.','Primeras expediciones LOS40.'],e:['radioacktiva','los40'],c:'Cobertura del festival, retos con talentos y menciones en radio.',o:'Demostrar que la marca se adapta del calor del día al frío de la noche.'},
    {n:'Abril',img:'desierto2',r:'Expediciones LOS40 + sostenimiento de Actividades de Adulto Promedio.',a:['Expediciones LOS40.','Sostenimiento de Actividades de Adulto Promedio.'],e:['los40','radioacktiva'],c:'Transmisiones especiales, videos de expedición y episodios de la sección.',o:'Asociar a TOPARA con experiencias extraordinarias.'},
    {n:'Mayo',img:'camino',r:'Nuevas experiencias, turismo y contenidos de TOPARA para frío y calor.',a:['Nuevas experiencias y turismo.','Contenidos de TOPARA para frío y calor.'],e:['caracol-radio','radioacktiva','los40'],c:'Fotografías y contenidos de producto, relatos y recomendaciones.',o:'Reforzar que hay una prenda para cada clima y cada plan.'},
    {n:'Junio',img:'cima',r:'Sostenimiento, amplificación digital y consolidación de posicionamiento.',a:['Sostenimiento en radio.','Amplificación digital.','Consolidación de posicionamiento.'],e:['caracol-radio','radioacktiva','los40'],c:'Lo mejor de la expedición en reels, historias y publicaciones.',o:'Dejar a TOPARA entre las primeras opciones al pensar en aventura.'}
  ],
  sellos: {caracol:['Destinos','map-pin','caracol'],radioacktiva:['Mochila lista','backpack','radioacktiva'],gallo:['Adulto promedio','footprints','sostenimiento'],los40:['Expedición','mountain-snow','los40']}
};
