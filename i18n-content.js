/**
 * MLV Agency — Traductions du catalogue (EN / ES)
 * Le français reste dans catalog.js. Ici : uniquement les traductions.
 * Pour ajouter une activité traduite : même numéro (id) que dans catalog.js.
 */
(function () {
  'use strict';
  window.MLV = window.MLV || {};

  // Noms de lieux et petits mots des étiquettes (remplacés dans l'ordre)
  const PLACES = {
    en: [['Îles du Rosaire', 'Rosario Islands'], ['Îles de Cholón', 'Cholón Islands'], ['Baie de Carthagène', 'Cartagena Bay'],
      ['Carthagène des Indes', 'Cartagena de Indias'], ['Carthagène', 'Cartagena'], ['Parc Tayrona', 'Tayrona Park'], ['Rosaire', 'Rosario'],
      [' · le dimanche', ' · Sundays only'], [' à ', ' to '], ['Sur mesure', 'Tailor-made'], ['Octobre → janvier', 'October → January']],
    es: [['Îles du Rosaire', 'Islas del Rosario'], ['Îles de Cholón', 'Islas de Cholón'], ['Baie de Carthagène', 'Bahía de Cartagena'],
      ['Carthagène des Indes', 'Cartagena de Indias'], ['Carthagène', 'Cartagena'], ['Parc Tayrona', 'Parque Tayrona'], ['Rosaire', 'Rosario'],
      [' · le dimanche', ' · solo domingos'], [' à ', ' a '], ['Sur mesure', 'A medida'], ['Octobre → janvier', 'Octubre → enero']]
  };

  const en = {
    acts: {
      1: { title: 'Palenque, the African village', desc: 'Transport included, boxing session, the story of the first free village in the Americas, lunch and Afro-Colombian cuisine.' },
      2: { title: 'Historic centre tour', desc: 'The magic of the walled old town: squares, flower-covered balconies and colourful streets.' },
      3: { title: 'Barú Island', desc: 'Transport and lunch included. Relaxation and tropical paradise at the gates of Cartagena.' },
      4: { title: 'Cholón Island', desc: 'Transport and full lunch. A beach club in the middle of the sea, feet in the water.' },
      5: { title: 'Helicopter + yacht in the bay', desc: 'Welcome cocktail, buffet lunch, DJ, 15-minute panoramic flight over the city and a cruise in the bay. Booking required.' },
      6: { title: 'Wala Beach Club', desc: 'Welcome cocktail, towel, pool and DJ. Jet ski available at extra cost.' },
      7: { title: 'Tierra Bomba · Apple Beach', desc: 'Transport and full lunch, welcome cocktail, private bed and facilities.' },
      8: { title: 'Bora Bora Beach Club', desc: 'VIP package: 45-minute boat ride, bed and welcome cocktail.' },
      9: { title: 'Quad tour on Tierra Bomba', desc: '1-hour quad ride on the island, boat transfer included.' },
      10: { title: 'Makani Beach Club', desc: 'Beach club day, boat transfer included.' },
      11: { title: 'Pirate Island', desc: 'Transport and lunch included, island with a sandbank.' },
      12: { title: 'Museums & fort tour', desc: 'The history of the old town and a visit to the fort of Cartagena de Indias.' },
      13: { title: 'Punta Arena Island', desc: 'Transport and full lunch on a white-sand beach facing Cartagena.' },
      14: { title: 'Outdoor shooting range', desc: 'Sundays only. Professional instructors, sport shooting, equipment included.' },
      15: { title: 'Jetcar · 20 minutes', desc: 'Drive a jet-powered car across Cartagena Bay. Booking required.' },
      16: { title: 'Jetcar · 40 minutes', desc: 'The long version, to enjoy the bay and the city walls from the sea.' },
      30: { title: 'Motorbike · Freedom Road (Palenque)', desc: 'Cultural immersion: authentic village, music and dance, crafts, tropical nature.' },
      31: { title: 'Motorbike · El Totumo volcano & pink sea', desc: 'Mud bath in the volcano, Galerazamba salt flats, floating in the pink sea and beaches.' },
      32: { title: 'Motorbike · Barú Island & Playa Blanca', desc: 'Turquoise water, white sand, swimming and relaxing.' },
      33: { title: 'Motorbike · Cartagena essentials', desc: 'La Popa, San Felipe castle, Getsemaní, the giant letters and Bocagrande.' },
      34: { title: 'Motorbike · Sunset ride', desc: 'Seaside road, local vibe, street food. Snacks and drinks included.' },
      17: { title: 'Tayrona Park · full day', desc: 'Private beach, horse ride, lunch on site, fresh juices with local communities, 1-hour hike and French-speaking guide.' },
      18: { title: 'Palomino · tubing & village', desc: 'Float down the river on a tube to the beach, walk through the village and lunch.' },
      19: { title: 'Quad ride (1 h)', desc: 'One hour of adventure through breathtaking landscapes.' },
      20: { title: 'History & culture tour', desc: 'The historic centre, its heritage and its history.' },
      21: { title: 'Scuba diving', desc: 'Explore the underwater world of Santa Marta.' },
      22: { title: 'Santa Marta islands tour', desc: 'A day by boat around the islands, lunch included.' },
      23: { title: 'Minca · coffee & motorbike ride', desc: 'Colombian coffee production with tasting, then a motorbike ride through Minca’s nature.' },
      40: { title: 'Comuna 13 & community football match', desc: 'Historic tour of the neighbourhood and a football match with local residents.' },
      41: { title: 'History & Barrio Escobar', desc: 'Visit of the grave, the place of his death, the Pablo Escobar museum and Barrio Escobar.' },
      42: { title: 'VIP paragliding flight', desc: 'Tandem flight over Medellín and its valley.' },
      43: { title: 'Shooting range', desc: 'Test your aim at a safe range, supervised by professionals.' },
      44: { title: 'Helicopter flight over Guatapé', desc: '30-minute panoramic flight over El Peñol rock and the lake.' },
      45: { title: 'Quad in Guarne (1 h)', desc: 'Off-road quad ride (automatic) in the mountains.' },
      46: { title: 'Quad in Guarne (2 h)', desc: 'The long version: two hours of mountain trails.' },
      47: { title: 'Premium Guatapé tour', desc: 'Visit of the colourful village and a boat ride on the lake.' },
      48: { title: 'Private boat in Guatapé', desc: 'Private boat hire on the lake. Jet ski optional.' },
      49: { title: 'Boat + jet ski + wakeboard pack', desc: 'All-inclusive 4-hour pack: private boat, 2 hours of jet ski and wakeboarding on the lake.' },
      50: { title: 'Medellín city tour', desc: 'City centre, Botero square, Mirador El Cielo, botanical garden, cable car and tasting.' },
      60: { title: 'Discovery Pack', tagline: 'Culture & history', note: 'Perfect for a first visit',
        includes: ['Cartagena de Indias: historic centre and fortress', 'Trip to Barú beach', 'Medellín: street art, culture and history', 'Stroll through the Getsemaní neighbourhood', 'Local evenings and Colombian vibe'], desc: '14 days to discover Colombia, its culture and history.' },
      61: { title: 'Adventure Pack', tagline: 'Nature & thrills', note: 'For lovers of nature and thrills',
        includes: ['Trek in the Cocora valley', 'Coffee farm visit with tasting', 'Ciudad Perdida trek (depending on fitness)', 'Rafting or tubing', 'Swimming in waterfalls', 'Meeting local communities'], desc: '14 days of nature and adventure.' },
      62: { title: 'Premium Pack', tagline: 'Luxury & escape', note: 'The perfect balance of discovery and relaxation',
        includes: ['Stay in Tayrona, beach and nature', 'Trip to the Rosario Islands', 'Medellín and Guatapé, the colourful village', 'Food experience, typical dishes', 'Salsa night and local vibe', 'Wellness: yoga, spa, beach'], desc: '14 days of discovery and relaxation.' },
      63: { title: 'VIP Pack', tagline: 'Exclusive & prestigious', note: 'An exceptional, 100% tailor-made trip',
        includes: ['Private villa with pool (or 5★ hotel)', 'On-site concierge service', 'Private tours: islands, nature, city', 'Private chef, local and international cuisine', 'Dedicated French-speaking guide', 'Tailor-made experiences on request'], desc: '14 exceptional, fully tailor-made days.' }
    },
    svcs: {
      traduction: { label: 'Assistance & interpreting', desc: 'An interpreter by your side for your conversations in French, Spanish and more.' },
      chauffeur: { label: 'Private driver', desc: 'A driver at your disposal for safe, comfortable trips.' },
      aeroport: { label: 'Airport assistance', desc: 'Welcome on arrival or assistance on departure, stress-free.' },
      logement: { label: 'Apartment search', desc: 'We find and book the ideal accommodation at the best price.' },
      coiffeur: { label: 'Hairdresser booking', desc: 'A haircut or treatment in the best salons in town.' },
      tatoueur: { label: 'Tattoo artist booking', desc: 'Your design done by renowned tattoo artists.' }
    },
    dests: [
      { name: 'Cartagena de Indias', line: 'Old town, islands, beach clubs, jetcar and motorbike tours' },
      { name: 'Santa Marta', line: 'Tayrona Park, Palomino, Minca: between sea and mountains' },
      { name: 'Medellín & Guatapé', line: 'Comuna 13, paragliding and El Peñol rock' },
      { name: 'Cali & Barranquilla', line: 'Driver, interpreting and accommodation on request' }
    ],
    lods: {
      L1: { title: 'Santa Clara Colonial Villa', specs: '5 bedrooms • Private pool & rooftop', desc: 'Exceptional colonial mansion in the walled historic centre, with indoor pool, rooftop jacuzzi and house staff.',
        photos: ['Colonial patio & pool', 'Royal suite with flowered balcony', 'Panoramic rooftop over the old town'] },
      L2: { title: 'Bocagrande Horizon Penthouse', specs: '3 bedrooms • 270° sea view & beach', desc: 'Modern seafront penthouse with panoramic terrace, infinity pool in the building and 24/7 security.',
        photos: ['Caribbean sea-view terrace', 'Panoramic living room with bay windows', 'Ocean master suite'] },
      L3: { title: 'Villa Provenza Sky & Pool', specs: '4 bedrooms • Heated pool & valley view', desc: 'Architect-designed villa in the hills of El Poblado, 3 minutes from Provenza, heated pool, private cinema and concierge.',
        photos: ['Infinity pool at night', 'Lounge & private bar', 'Panoramic suite over El Poblado'] },
      L4: { title: 'El Poblado Design Loft', specs: '2 bedrooms • Private jacuzzi & fibre internet', desc: 'Fully equipped contemporary loft in the heart of upscale El Poblado, with private outdoor jacuzzi and green views.',
        photos: ['Terrace with private jacuzzi', 'Design living room & open kitchen'] },
      L5: { title: 'Isla Grande Private Villa', specs: '6 bedrooms • Pier & private beach', desc: 'Private island property surrounded by crystal-clear water, with private pier, chef, kayaks and dedicated staff.',
        photos: ['Turquoise lagoon & private pier', 'Seaside deck & sun loungers'] },
      L6: { title: 'El Peñol Panoramic Chalet', specs: '3 bedrooms • Lake & rock view', desc: 'Glass and wood chalet facing the Guatapé lake, with hanging net, outdoor fire pit and private lake access.',
        photos: ['Direct view over the Guatapé lake', 'Hanging terrace & fire pit'] }
    }
  };

  const es = {
    acts: {
      1: { title: 'Palenque, el pueblo africano', desc: 'Transporte incluido, sesión de boxeo, la historia del primer pueblo libre de América, almuerzo y cocina afrocolombiana.' },
      2: { title: 'Recorrido por el centro histórico', desc: 'La magia de la ciudad amurallada: plazas, balcones floridos y calles de colores.' },
      3: { title: 'Isla Barú', desc: 'Transporte y almuerzo incluidos. Descanso y paraíso tropical a las puertas de Cartagena.' },
      4: { title: 'Isla de Cholón', desc: 'Transporte y almuerzo completo. Un beach club en pleno mar, con los pies en el agua.' },
      5: { title: 'Helicóptero + yate en la bahía', desc: 'Cóctel de bienvenida, almuerzo buffet, DJ, vuelo panorámico de 15 min sobre la ciudad y paseo por la bahía. Reserva obligatoria.' },
      6: { title: 'Wala Beach Club', desc: 'Cóctel de bienvenida, toalla, piscina y DJ. Moto acuática disponible con costo adicional.' },
      7: { title: 'Tierra Bomba · Apple Beach', desc: 'Transporte y almuerzo completo, cóctel de bienvenida, cama e instalaciones privadas.' },
      8: { title: 'Bora Bora Beach Club', desc: 'Plan VIP: 45 min en lancha, cama y cóctel de bienvenida.' },
      9: { title: 'Cuatrimoto en Tierra Bomba', desc: '1 hora de paseo en cuatrimoto por la isla, traslado en lancha incluido.' },
      10: { title: 'Makani Beach Club', desc: 'Día de beach club, traslado en lancha incluido.' },
      11: { title: 'Isla de los Piratas', desc: 'Transporte y almuerzo incluidos, isla con banco de arena.' },
      12: { title: 'Museos y fuerte', desc: 'La historia de la ciudad amurallada y visita al fuerte de Cartagena de Indias.' },
      13: { title: 'Isla Punta Arena', desc: 'Transporte y almuerzo completo en una playa de arena blanca frente a Cartagena.' },
      14: { title: 'Polígono de tiro al aire libre', desc: 'Solo los domingos. Instructores profesionales, práctica deportiva, equipo incluido.' },
      15: { title: 'Jetcar · 20 minutos', desc: 'Conduzca un auto acuático por la bahía de Cartagena. Reserva obligatoria.' },
      16: { title: 'Jetcar · 40 minutos', desc: 'La versión larga para disfrutar la bahía y las murallas desde el mar.' },
      30: { title: 'Moto · Ruta de la libertad (Palenque)', desc: 'Inmersión cultural: pueblo auténtico, música y baile, artesanía, naturaleza tropical.' },
      31: { title: 'Moto · Volcán El Totumo y mar rosado', desc: 'Baño de lodo en el volcán, salinas de Galerazamba, flotar en el mar rosado y playas.' },
      32: { title: 'Moto · Isla Barú y Playa Blanca', desc: 'Aguas turquesa, arena blanca, baño y descanso.' },
      33: { title: 'Moto · Lo esencial de Cartagena', desc: 'La Popa, castillo San Felipe, Getsemaní, las letras gigantes y Bocagrande.' },
      34: { title: 'Moto · Atardecer', desc: 'Ruta junto al mar, ambiente local, comida callejera. Snacks y bebidas incluidos.' },
      17: { title: 'Parque Tayrona · día completo', desc: 'Playa privada, paseo a caballo, almuerzo en el lugar, jugos naturales con las comunidades locales, caminata de 1 h y guía francófono.' },
      18: { title: 'Palomino · tubing y pueblo', desc: 'Descenso del río en neumático hasta la playa, paseo por el pueblo y almuerzo.' },
      19: { title: 'Paseo en cuatrimoto (1 h)', desc: 'Una hora de aventura en paisajes impresionantes.' },
      20: { title: 'Recorrido histórico y cultural', desc: 'El centro histórico, su patrimonio y su historia.' },
      21: { title: 'Buceo', desc: 'Explore el fondo marino de Santa Marta.' },
      22: { title: 'Islas de Santa Marta', desc: 'Un día en lancha alrededor de las islas, almuerzo incluido.' },
      23: { title: 'Minca · café y paseo en moto', desc: 'Producción de café colombiano con degustación, luego paseo en moto por la naturaleza de Minca.' },
      40: { title: 'Comuna 13 y partido solidario', desc: 'Recorrido histórico por el barrio y partido de fútbol con los habitantes.' },
      41: { title: 'Historia y Barrio Escobar', desc: 'Visita a la tumba, al lugar de su muerte, al museo Pablo Escobar y al Barrio Escobar.' },
      42: { title: 'Vuelo en parapente VIP', desc: 'Vuelo en tándem sobre Medellín y su valle.' },
      43: { title: 'Polígono de tiro', desc: 'Ponga a prueba su puntería en un polígono seguro, con profesionales.' },
      44: { title: 'Sobrevuelo de Guatapé en helicóptero', desc: 'Vuelo panorámico de 30 minutos sobre la piedra de El Peñol y la represa.' },
      45: { title: 'Cuatrimoto en Guarne (1 h)', desc: 'Recorrido todoterreno en cuatrimoto automática por las montañas.' },
      46: { title: 'Cuatrimoto en Guarne (2 h)', desc: 'La versión larga: dos horas de senderos de montaña.' },
      47: { title: 'Excursión premium a Guatapé', desc: 'Visita al pueblo de colores y paseo en lancha por la represa.' },
      48: { title: 'Lancha privada en Guatapé', desc: 'Lancha privada en la represa. Moto acuática opcional.' },
      49: { title: 'Plan lancha + moto acuática + wakeboard', desc: 'Plan todo incluido de 4 h: lancha privada, 2 h de moto acuática y wakeboard en la represa.' },
      50: { title: 'Recorrido por Medellín', desc: 'Centro, plaza Botero, Mirador El Cielo, jardín botánico, metrocable y degustación.' },
      60: { title: 'Paquete Descubrimiento', tagline: 'Cultura e historia', note: 'Ideal para una primera visita',
        includes: ['Cartagena de Indias: centro histórico y fortaleza', 'Excursión a la playa de Barú', 'Medellín: arte urbano, cultura e historia', 'Paseo por el barrio Getsemaní', 'Noches locales y ambiente colombiano'], desc: '14 días para descubrir Colombia, su cultura y su historia.' },
      61: { title: 'Paquete Aventura', tagline: 'Naturaleza y emociones', note: 'Para los amantes de la naturaleza y la adrenalina',
        includes: ['Caminata en el valle del Cocora', 'Visita a una finca cafetera con degustación', 'Excursión a Ciudad Perdida (según nivel)', 'Rafting o tubing', 'Baño en cascadas', 'Encuentro con comunidades locales'], desc: '14 días de naturaleza y aventura.' },
      62: { title: 'Paquete Premium', tagline: 'Lujo y desconexión', note: 'El equilibrio perfecto entre descubrimiento y descanso',
        includes: ['Estadía en Tayrona, playa y naturaleza', 'Excursión a las Islas del Rosario', 'Medellín y Guatapé, el pueblo de colores', 'Experiencia gastronómica, platos típicos', 'Noche de salsa y ambiente local', 'Bienestar: yoga, spa, playa'], desc: '14 días entre descubrimiento y descanso.' },
      63: { title: 'Paquete VIP', tagline: 'Exclusividad y prestigio', note: 'Un viaje excepcional, 100 % a medida',
        includes: ['Villa privada con piscina (u hotel 5★)', 'Servicio de concierge en el lugar', 'Excursiones privadas: islas, naturaleza, ciudad', 'Chef privado, cocina típica e internacional', 'Guía francófono dedicado', 'Experiencias a medida, bajo pedido'], desc: '14 días excepcionales, totalmente a medida.' }
    },
    svcs: {
      traduction: { label: 'Acompañamiento y traducción', desc: 'Un intérprete a su lado para sus conversaciones en francés, español y más.' },
      chauffeur: { label: 'Conductor privado', desc: 'Un conductor a su disposición para sus desplazamientos, con total seguridad.' },
      aeroport: { label: 'Acompañamiento al aeropuerto', desc: 'Recibimiento a la llegada o acompañamiento a la salida, sin estrés.' },
      logement: { label: 'Búsqueda de apartamento', desc: 'Encontramos y reservamos el alojamiento ideal al mejor precio.' },
      coiffeur: { label: 'Cita en peluquería', desc: 'Un corte o un tratamiento en los mejores salones de la ciudad.' },
      tatoueur: { label: 'Cita con tatuador', desc: 'Su diseño realizado por tatuadores reconocidos.' }
    },
    dests: [
      { name: 'Cartagena de Indias', line: 'Ciudad amurallada, islas, beach clubs, jetcar y recorridos en moto' },
      { name: 'Santa Marta', line: 'Parque Tayrona, Palomino, Minca: entre mar y montaña' },
      { name: 'Medellín y Guatapé', line: 'Comuna 13, parapente y la piedra de El Peñol' },
      { name: 'Cali y Barranquilla', line: 'Conductor, traducción y alojamiento bajo pedido' }
    ],
    lods: {
      L1: { title: 'Villa Colonial Santa Clara', specs: '5 habitaciones • Piscina privada y terraza', desc: 'Casona colonial excepcional en el centro histórico amurallado, con piscina interior, jacuzzi en la terraza y personal de servicio.',
        photos: ['Patio colonial y piscina', 'Suite real con balcón florido', 'Terraza panorámica sobre la ciudad amurallada'] },
      L2: { title: 'Penthouse Bocagrande Horizon', specs: '3 habitaciones • Vista al mar 270° y playa', desc: 'Penthouse moderno frente al mar con terraza panorámica, piscina infinita en el edificio y seguridad 24/7.',
        photos: ['Terraza con vista al Caribe', 'Sala panorámica con ventanales', 'Suite principal frente al mar'] },
      L3: { title: 'Villa Provenza Sky & Pool', specs: '4 habitaciones • Piscina climatizada y vista al valle', desc: 'Villa de arquitecto en las alturas de El Poblado, a 3 min de Provenza, piscina climatizada, cine privado y concierge.',
        photos: ['Piscina infinita de noche', 'Lounge y bar privado', 'Suite panorámica sobre El Poblado'] },
      L4: { title: 'Loft de diseño El Poblado', specs: '2 habitaciones • Jacuzzi privado y fibra óptica', desc: 'Loft contemporáneo totalmente equipado en el corazón de El Poblado, con jacuzzi exterior privado y vista verde.',
        photos: ['Terraza con jacuzzi privado', 'Sala de diseño y cocina abierta'] },
      L5: { title: 'Villa privada Isla Grande', specs: '6 habitaciones • Muelle y playa privada', desc: 'Propiedad privada en una isla rodeada de aguas cristalinas, con muelle privado, chef, kayaks y personal dedicado.',
        photos: ['Laguna turquesa y muelle privado', 'Deck frente al mar y tumbonas'] },
      L6: { title: 'Chalet panorámico El Peñol', specs: '3 habitaciones • Vista a la represa y la piedra', desc: 'Chalet de vidrio y madera frente a la represa de Guatapé, con malla colgante, fogata exterior y acceso privado al agua.',
        photos: ['Vista directa a la represa de Guatapé', 'Terraza colgante y fogata'] }
    }
  };

  const DATA = { en, es };

  window.MLV.content = {
    /** Traduit un champ : kind = 'acts' | 'svcs' | 'lods', fallback = texte français. */
    get(lang, kind, id, field, fallback) {
      const v = DATA[lang] && DATA[lang][kind] && DATA[lang][kind][id] && DATA[lang][kind][id][field];
      return v !== undefined && v !== null ? v : fallback;
    },
    dest(lang, index, field, fallback) {
      const d = DATA[lang] && DATA[lang].dests[index];
      return (d && d[field]) || fallback;
    },
    /** Noms de lieux, catégories et étiquettes courtes. */
    place(lang, str) {
      if (!str || !PLACES[lang]) return str;
      return PLACES[lang].reduce((s, [a, b]) => s.split(a).join(b), String(str));
    }
  };
})();
