import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'stokes-land-services-v1',
  updatedAt: '2026-12-17T12:00:00.000Z',
  theme: {
    primaryColor: '#757F21',
    primaryDarkColor: '#5A6218',
    accentColor: '#E8E4D8',
    lightGreenColor: '#C4CC6A',
    darkSurfaceColor: '#1D2013',
    darkCardColor: '#2A2C1D',
  },
  business: {
    businessName: 'Stokes Land Services LLC',
    shortName: 'Stokes Land Services',
    brandMonogram: 'SLS',
    ownerName: 'Stephen & Austin Stokes',
    assistantName: 'Wendy',
    primaryKeyword: {
      en: 'Land Clearing, Forestry Mulching & Site Prep',
      es: 'Limpieza de Terrenos, Trituración Forestal y Nivelación',
    },
    cityState: 'Lecanto, FL',
    serviceArea:
      'Lecanto, Crystal River, Inverness, Homosassa, Beverly Hills, Hernando, Dunnellon & Citrus County, FL',
    serviceCities: [
      'Lecanto, FL',
      'Crystal River, FL',
      'Inverness, FL',
      'Homosassa, FL',
      'Beverly Hills, FL',
      'Hernando, FL',
      'Dunnellon, FL',
    ],
    phone: '(352) 628-4061',
    phoneHref: 'tel:+13526284061',
    email: '',
    operatingHours: {
      en: 'Mon–Sat 7:00 AM–6:00 PM',
      es: 'Lun–Sáb 7:00 AM–6:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 0,
    googleRatingLabel: {
      en: '5.0 ★ Rated Service',
      es: 'Servicio Calificado 5.0 ★',
    },
    logoUrl: '/assets/aistudio/Stockes_Land_Services_f408fe48.webp',
    heroImageUrl:
      'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6rDE2ACwP968gHGD9wMVrG8DgNJTSOseYMjhIgYhuiIxNTP2szAo5UhoG5zYKvjSShq9RICEG1ZYtWYOpkxLTcNiUp1cAHKm7rseMAxEpU0vqvsJLWOnvCLOxXoo5kXuRMexFT_K_AKHA=s1360-w1360-h1020-rw',
    assistantAvatarUrl: '/assets/aistudio/Sarah_ad20b330.jpg',
    contractorToolPin: '1234',
    websiteUrl: '',
    facebookUrl: 'https://www.facebook.com/StokesLandServices',
    instagramUrl: '',
    tiktokUrl: '',
    googleMapsUrl: 'https://share.google/KZwo3TwyOvfmd51po',
  },
  pricing: {
    minimumMobilizationFee: 950,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or brush clearing',
        subtitleEs: 'Lote residencial, acceso o limpieza de maleza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Underbrush mulching & homesite clearing',
        subtitleEs: 'Trituración de maleza y lote residencial',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, grading or site prep',
        subtitleEs: 'Limpieza, nivelación y preparación de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Acreage estate, pasture or fence-line prep',
        subtitleEs: 'Finca, potrero o líneas de cerca',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: '12% volume discount · Large tracts & ranches',
        subtitleEs: '12% descuento · Parcelas grandes y ranchos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Overgrown Grass & Light Underbrush',
        labelEs: 'Pasto Alto y Maleza Ligera',
        descriptionEn: 'Tall weeds, palmetto regrowth, pasture mowing & fence-line clearing',
        descriptionEs: 'Pasto alto, palmetto ligero, limpieza de potreros y linderos',
        fixedRates: {
          '0.25': [950, 1150],
          '0.50': [1150, 1450],
          '1.00': [1550, 1950],
          '2.00': [2800, 3550],
        },
        perAcreRange: [1350, 1750],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Dense Scrub, Palmetto & Mulching',
        labelEs: 'Matorral Denso, Palmetto y Trituración',
        descriptionEn: 'Saw palmetto, wax myrtle, saplings, forestry mulching & rough grading',
        descriptionEs: 'Palmetto denso, arbustos, trituración forestal y nivelación',
        fixedRates: {
          '0.25': [1150, 1400],
          '0.50': [1400, 1800],
          '1.00': [2050, 2600],
          '2.00': [3800, 4750],
        },
        perAcreRange: [1800, 2300],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Stumps & Site Prep',
        labelEs: 'Arboleda Densa, Tocones y Excavación',
        descriptionEn: 'Thick wooded lots, root & stump extraction, dirt grading & pad prep',
        descriptionEs: 'Lotes boscosos densos, extracción de raíces y tocones y nivelación',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2600, 3350],
          '2.00': [4900, 6200],
        },
        perAcreRange: [2350, 3050],
      },
    ],
    addons: [
      {
        id: 'driveway',
        icon: 'shovel',
        price: 650,
        labelEn: 'Driveway Cut-In, Culvert & Limerock Prep',
        labelEs: 'Acceso Vehicular, Alcantarilla y Grava',
        descriptionEn: 'Clear driveway path, set drainage grade & prep rock or limerock base',
        descriptionEs: 'Apertura de acceso, nivelación de drenaje y preparación de base',
      },
      {
        id: 'grading',
        icon: 'truck',
        price: 550,
        labelEn: 'Finish Dirt Grading & House Pad Prep',
        labelEs: 'Nivelación Final y Plataforma de Obra',
        descriptionEn: 'Level building pads, spread fill dirt & shape drainage swales cleanly',
        descriptionEs: 'Nivelación de plataforma, tendido de relleno y drenaje pluvial',
      },
      {
        id: 'bushhog',
        icon: 'wrench',
        price: 400,
        labelEn: 'Fence Line & Perimeter Clearing',
        labelEs: 'Limpieza de Linderos y Cercas',
        descriptionEn: 'Clear overgrown property lines, pasture boundaries & trail corridors',
        descriptionEs: 'Despeje de linderos de propiedad, perímetros de finca y brechas',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 475,
        labelEn: 'Root Raking & Stump Extraction',
        labelEs: 'Rastrillado de Raíces y Tocones',
        descriptionEn: 'Dig out stubborn stumps & root systems for clean mowing or building',
        descriptionEs: 'Extracción de tocones y raíces para dejar el terreno listo',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Family-Owned · Lecanto & Citrus County, FL · Call (352) 628-4061',
        es: 'Empresa Familiar · Lecanto y Citrus County, FL · Tel. (352) 628-4061',
      },
      licensedLabel: {
        en: 'Family-Owned & Dependable · Citrus County, FL',
        es: 'Empresa Familiar y Confiable · Citrus County, FL',
      },
      spanishBadge: {
        en: 'Free On-Site Estimates',
        es: 'Presupuestos Gratis en Sitio',
      },
      subheadline: {
        en: 'Professional land clearing, forestry mulching, underbrush removal, dirt grading, driveway prep, and site clearing serving Lecanto, Crystal River, Inverness, Homosassa, and all of Citrus County, FL.',
        es: 'Limpieza profesional de terrenos, trituración forestal, desmonte de maleza, nivelación de tierra, accesos vehiculares y preparación de lotes en Lecanto, Crystal River, Inverness, Homosassa y todo Citrus County, FL.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Área de Servicio',
      },
      formTitle: {
        en: 'Get a Free Property Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Tell us about your lot in Lecanto or Citrus County and Stokes Land Services will follow up promptly.',
        es: 'Cuéntanos sobre tu terreno en Lecanto o Citrus County y Stokes Land Services te responderá pronto.',
      },
    },
    estimator: {
      kicker: {
        en: 'Clear, Upfront Land Pricing',
        es: 'Precios Claros y Transparentes',
      },
      title: {
        en: 'Citrus County Land Clearing & Mulching Estimator',
        es: 'Calculadora de Desmonte y Trituración en Citrus County',
      },
      subtitle: {
        en: 'Estimate residential lot clearing, forestry mulching, dirt grading, or driveway prep in seconds.',
        es: 'Presupuesta limpieza de lotes, trituración forestal, nivelación o preparación de accesos en segundos.',
      },
      bulkDiscountBadge: {
        en: '5+ Acres Volume Discount',
        es: 'Descuento por Volumen 5+ Acres',
      },
      disclaimer: {
        en: 'Final pricing depends on brush density, tree size, soil conditions, and property access verified during your free on-site walkthrough.',
        es: 'El precio final depende de la densidad de maleza, tamaño de árboles, suelo y acceso verificados en tu visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Estimate',
        es: 'Fija Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Save this estimate so Stephen & Austin Stokes can review your property and confirm availability.',
        es: 'Guarda este rango para que nuestro equipo revise tu propiedad y confirme disponibilidad.',
      },
    },
    calendar: {
      kicker: {
        en: 'Direct Field Scheduling',
        es: 'Agenda Tu Visita',
      },
      title: {
        en: 'Schedule an On-Site Property Evaluation',
        es: 'Agenda Tu Evaluación en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient arrival window and we will walk your land in Lecanto or Citrus County with you one-on-one.',
        es: 'Elige tu horario disponible y recorremos tu terreno en Lecanto o Citrus County contigo.',
      },
    },
    services: {
      kicker: {
        en: 'Full-Scope Land Capabilities',
        es: 'Servicios Especializados',
      },
      title: {
        en: 'Land Clearing, Mulching & Earthwork Services',
        es: 'Limpieza de Terrenos, Trituración y Movimiento de Tierra',
      },
      subtitle: {
        en: 'From selective forestry mulching and residential lot clearing to root raking, driveway preparation, and finish grading — built for Florida terrain across Citrus County.',
        es: 'Desde trituración forestal selectiva y desmonte residencial hasta extracción de raíces, preparación de accesos y nivelación final en todo Citrus County.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Citrus County Project Showcase',
        es: 'Galería de Proyectos Reales',
      },
      title: {
        en: 'Stokes Land Services Crew & Results',
        es: 'Nuestro Equipo y Resultados en Campo',
      },
      subtitle: {
        en: 'Real clearing transformations, forestry mulching, driveway cut-ins, and finished properties across Lecanto, Crystal River, Inverness, and Homosassa.',
        es: 'Proyectos reales de limpieza de lotes, trituración forestal, apertura de accesos y nivelación en Lecanto, Crystal River, Inverness y Homosassa.',
      },
    },
    reviews: {
      kicker: {
        en: 'Built on Local Reputation',
        es: 'Respaldados en Citrus County',
      },
      title: {
        en: 'Trusted Across Lecanto & Citrus County',
        es: 'La Confianza de Propietarios en Citrus County',
      },
      subtitle: {
        en: 'Homeowners, horse properties, and builders count on Stokes Land Services for honest estimates, clean finishes, and dependable equipment work.',
        es: 'Propietarios, ranchos y constructores confían en Stokes Land Services por presupuestos honestos, acabados limpios y puntualidad.',
      },
      leaveReviewNote: {
        en: 'Based in Lecanto, FL · View or leave a review on our Google Business Profile.',
        es: 'Ubicados en Lecanto, FL · Consulta o deja tu reseña en nuestro Perfil de Google.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Mulching & Grading FAQ',
        es: 'Preguntas Sobre Limpieza y Nivelación',
      },
      subtitle: {
        en: 'Answers to common questions about forestry mulching, lot clearing, stump removal, driveway prep, and Citrus County service coverage.',
        es: 'Respuestas claras sobre trituración forestal, desmonte de lotes, extracción de tocones, accesos y zonas de servicio.',
      },
    },
    footer: {
      tagline: {
        en: 'Stokes Land Services LLC — Family-owned land clearing, forestry mulching, dirt grading, stump removal, and site preparation serving Lecanto & Citrus County, FL.',
        es: 'Stokes Land Services LLC — Empresa familiar de limpieza de terrenos, trituración forestal, nivelación, extracción de tocones y preparación de sitios en Lecanto y Citrus County, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Wendy with Stokes Land Services in Lecanto, FL. Ask me for an instant land clearing or mulching estimate, service area info, or book a free on-site property walkthrough!",
      welcomeEs:
        '¡Hola! Soy Wendy de Stokes Land Services en Lecanto, FL. Pregúntame por estimados de desmonte o trituración, zonas de servicio o agenda una evaluación gratuita en tu terreno.',
      extraInstructions:
        'You are Wendy, the friendly bilingual Virtual Assistant for Stokes Land Services LLC. Headquarters: 4255 W Whippoorwill St, Lecanto, FL 34461. Owners / Management: Stephen L. Stokes, Austin T. Stokes & Robin L. Stokes. Phone: (352) 628-4061. Google Profile: https://share.google/KZwo3TwyOvfmd51po. Facebook: https://www.facebook.com/StokesLandServices. Hours: Monday–Saturday 7:00 AM–6:00 PM (Sunday by appointment). Service Area: Lecanto, Crystal River, Inverness, Homosassa, Beverly Hills, Hernando, Dunnellon & surrounding Citrus County, FL communities. Services: Land clearing, forestry mulching, underbrush & palmetto removal, dirt grading & house pad preparation, driveway cut-ins & culvert prep, root raking & stump extraction, fence-line & pasture clearing. Minimum mobilization fee is $950; 5+ acres receive a 12% bulk discount. IMPORTANT CHAT FORMAT: Keep every chat bubble short (1–2 brief sentences) and split replies into 2–3 separate short bubbles using `|||` instead of one long block of text.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Homesite Prep',
      titleEs: 'Limpieza de Terrenos y Lotes',
      summaryEn:
        'Complete clearing of overgrown residential lots, heavy brush, saw palmetto, and nuisance trees so your Citrus County property is clean, accessible, and ready to build.',
      summaryEs:
        'Limpieza completa de lotes residenciales invadidos, matorral denso, palmetto y árboles indeseados para dejar tu terreno en Citrus County limpio y listo para construir.',
      highlightsEn: [
        'Residential lots, acreage tracts & new builds',
        'Selective preservation of healthy live oaks & pines',
        'Clean site turnover ready for grading or fencing',
      ],
      highlightsEs: [
        'Lotes residenciales, fincas y terrenos de obra',
        'Conservación selectiva de robles y pinos saludables',
        'Entrega limpia lista para nivelación o cercado',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'wheat',
      titleEn: 'Forestry Mulching & Underbrush Clearing',
      titleEs: 'Trituración Forestal y Maleza',
      summaryEn:
        'High-efficiency forestry mulching that turns thick underbrush, palmetto, and saplings into nutrient-rich natural mulch right on site—no burn piles or hauling fees.',
      summaryEs:
        'Trituración forestal eficiente que convierte maleza densa, palmetto y arbustos en mantillo orgánico natural sin quemas ni costos extra de acarreo.',
      highlightsEn: [
        'Zero burn piles & erosion-protecting mulch layer',
        'Ideal for wooded lots, trails & wildlife corridors',
        '12% volume discount on 5+ acre tracts',
      ],
      highlightsEs: [
        'Sin pilas de quema y con protección contra erosión',
        'Ideal para lotes arbolados, brechas y linderos',
        '12% de descuento en terrenos de 5+ acres',
      ],
    },
    {
      id: 'grading-earthwork',
      number: '03',
      icon: 'layers',
      titleEn: 'Dirt Work, Grading & Pad Leveling',
      titleEs: 'Nivelación de Tierra y Plataformas',
      summaryEn:
        'Precision grading, fill dirt spreading, and drainage pitching to prepare level house pads, barn foundations, yards, and outbuilding sites across Citrus County.',
      summaryEs:
        'Nivelación precisa, tendido de relleno y control de pendientes para preparar losas de vivienda, establos, patios y bodegas en todo Citrus County.',
      highlightsEn: [
        'Level house, shop & barn pad preparation',
        'Proper slope pitching for Florida rain runoff',
        'Smooth finish grading ready for sod or rock',
      ],
      highlightsEs: [
        'Plataformas niveladas para casas y talleres',
        'Pendientes correctas para desagüe pluvial',
        'Acabado fino listo para pasto o grava',
      ],
    },
    {
      id: 'driveways-culverts',
      number: '04',
      icon: 'shovel',
      titleEn: 'Driveway Cut-Ins & Culvert Prep',
      titleEs: 'Accesos Vehiculares y Alcantarillas',
      summaryEn:
        'Clearing and shaping reliable driveway access corridors, roadside swales, and drainage culvert paths so trucks and vehicles enter your property cleanly.',
      summaryEs:
        'Apertura y conformación de caminos de acceso, cunetas laterales y cruces con alcantarilla para entradas firmes y libres de encharcamientos.',
      highlightsEn: [
        'Driveway clearing, shaping & limerock prep',
        'Roadside swale & culvert drainage alignment',
        'Heavy-equipment access paths for builders',
      ],
      highlightsEs: [
        'Apertura, perfilado y base de piedra caliza',
        'Alineación de cunetas y drenaje de entrada',
        'Accesos firmes para maquinaria y obra',
      ],
    },
    {
      id: 'stumps-roots',
      number: '05',
      icon: 'disc',
      titleEn: 'Stump Removal & Root Raking',
      titleEs: 'Extracción de Tocones y Raíces',
      summaryEn:
        'Complete digging and extraction of stubborn stumps, root balls, and buried brush debris so you can mow, grade, or pour concrete safely without obstructions.',
      summaryEs:
        'Extracción completa de tocones, raíces profundas y restos vegetales para que puedas cortar pasto, nivelar o colar concreto sin obstáculos.',
      highlightsEn: [
        'Full root-ball & surface root clearing',
        'Eliminates trip hazards & mower damage',
        'Thorough cleanup & debris consolidation',
      ],
      highlightsEs: [
        'Limpieza profunda de raíces superficiales',
        'Elimina riesgos para podadoras y vehículos',
        'Consolidación y retiro ordenado de material',
      ],
    },
    {
      id: 'pasture-fencelines',
      number: '06',
      icon: 'wrench',
      titleEn: 'Fence Lines, Pastures & Property Cleanup',
      titleEs: 'Linderos, Potreros y Limpieza General',
      summaryEn:
        'Reclaiming overgrown pastures, opening tight fence-line corridors, and handling storm debris cleanup with dependable service from a local Lecanto family crew.',
      summaryEs:
        'Recuperación de potreros invadidos, despeje de líneas de cerca y limpieza de restos tras tormentas con atención directa de nuestra familia en Lecanto.',
      highlightsEn: [
        'Clean perimeter paths ready for new fencing',
        'Storm debris & fallen timber cleanup',
        'Direct, honest local service at (352) 628-4061',
      ],
      highlightsEs: [
        'Brechas limpias listas para instalar cercas',
        'Limpieza de ramas y árboles caídos por tormentas',
        'Atención directa y honesta al (352) 628-4061',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'stokes-gallery-1',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6rDE2ACwP968gHGD9wMVrG8DgNJTSOseYMjhIgYhuiIxNTP2szAo5UhoG5zYKvjSShq9RICEG1ZYtWYOpkxLTcNiUp1cAHKm7rseMAxEpU0vqvsJLWOnvCLOxXoo5kXuRMexFT_K_AKHA=s1360-w1360-h1020-rw',
      titleEn: 'Citrus County Land Clearing & Site Prep',
      titleEs: 'Limpieza de Terreno en Citrus County',
      locationEn: 'Lecanto, FL',
      locationEs: 'Lecanto, FL',
      captionEn:
        'Full lot clearing and brush removal in Lecanto transforming overgrown Florida scrub into clean, usable acreage.',
      captionEs:
        'Limpieza integral de lote y retiro de maleza en Lecanto transformando terreno denso en espacio aprovechable.',
    },
    {
      id: 'stokes-gallery-2',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb73gYl8GoxyHD56F_k_sdGEMp3wwYnolYqXtHNQc2ECSViY4-T-gvlOC1ufXN883yXF_wYo2iCE47CuGWGDmQhhfmLHidchLUThtKz2B71UgKf7nhzgZ4WXKz3Z7mlUkfNtUjpQK4CjvXzh=s1360-w1360-h1020-rw',
      titleEn: 'Forestry Mulching & Underbrush Control',
      titleEs: 'Trituración Forestal y Control de Maleza',
      locationEn: 'Crystal River, FL',
      locationEs: 'Crystal River, FL',
      captionEn:
        'Selective underbrush and palmetto clearing preserving mature shade trees while opening clean sightlines across the lot.',
      captionEs:
        'Desmonte selectivo de maleza y palmetto conservando árboles maduros mientras se abre visibilidad completa.',
    },
    {
      id: 'stokes-gallery-3',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5Ekw36uvycAwRpRTLM4j7RTpcQrUfrtLTlpvKadqvoOHal8JbexMzPZkRRMDCaHp_b4ozo5KyGETNvoMT0tCWrZucwTfh33nCYUR24yU7On0B0GX5sq3off1dmE9AAGeuZkvlKhjut_qI_=s1360-w1360-h1020-rw',
      titleEn: 'Heavy Equipment Clearing & Grading',
      titleEs: 'Maquinaria Pesada y Nivelación',
      locationEn: 'Inverness, FL',
      locationEs: 'Inverness, FL',
      captionEn:
        'Precision earthwork and clearing leaving smooth, build-ready ground for residential construction and outbuildings.',
      captionEs:
        'Movimiento de tierra y limpieza de precisión dejando el suelo nivelado y listo para construcción residencial.',
    },
    {
      id: 'stokes-gallery-4',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6rwDTAJ034ru31tTjUep3QLJSP-TsB0MaFCmRGgBQ_I_lfyNW1ZjToFgO-A5Jqy2bqKMFAMNAty21A_xF0CwniPrQZW6pn3ibf3TF7b6Sg3XoXQY1GoZJjRm5q2lFU-gGguv9gnlV3-7Q=s1360-w1360-h1020-rw',
      titleEn: 'Wooded Acreage Opening & Cleanup',
      titleEs: 'Apertura de Terrenos Arbolados',
      locationEn: 'Homosassa, FL',
      locationEs: 'Homosassa, FL',
      captionEn:
        'Clearing dense palmetto and scrub brush cleanly between healthy pines for an open, park-like Florida homestead.',
      captionEs:
        'Limpieza cuidadosa de palmetto y matorral entre pinos saludables para lograr un terreno amplio y despejado.',
    },
    {
      id: 'stokes-gallery-5',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7rhAJOI72M7Uku9QIYRDugrjr4FZXByReGJHl1yXnI_KLmIGEyTESnZxprf9GeqXYgG0YWWWcWaJHuH_qWzM45snPcIXKa1ozEb6jZ0OruRZFbO9r5WfNcNSurwfzdsytTJSZcidoOWRWX=s1360-w1360-h1020-rw',
      titleEn: 'Driveway Corridor & Access Preparation',
      titleEs: 'Apertura y Preparación de Acceso',
      locationEn: 'Beverly Hills, FL',
      locationEs: 'Beverly Hills, FL',
      captionEn:
        'Opening and grading a clean entry drive and turnaround pad with proper slope for drainage and heavy vehicles.',
      captionEs:
        'Conformación y nivelación de camino de entrada y patio de maniobras con pendiente adecuada de drenaje.',
    },
    {
      id: 'stokes-gallery-6',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb69fI64OSE4eiNf5kV0UHIOIUi0aMaTc7FhVzGBlTFz8OvtTOsiRGCnqPGC-79sMEoO0Hg8_MRqCQyytWeW2PTr6oBlA0xcidxEn3ddPtreWnMQfnb6BYWmH8PSlw6M-hlZkIURw0guRas=s1360-w1360-h1020-rw',
      titleEn: 'Root Raking & Finish Lot Prep',
      titleEs: 'Rastrillado de Raíces y Acabado',
      locationEn: 'Hernando, FL',
      locationEs: 'Hernando, FL',
      captionEn:
        'Removing surface roots, stumps, and brush debris to deliver a clean, even soil surface ready for building or sod.',
      captionEs:
        'Retiro de raíces superficiales, tocones y restos vegetales para entregar una superficie pareja y lista para obra.',
    },
    {
      id: 'stokes-gallery-7',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4_zo5XHD-rwcT2RJ1FWLmGf8V0IWxmttk56YLp0jYvaMlBeoM6QWLGel0LaKi1oVvHRpH95zxES5z_XZi45VzX3hc_CiQA6TsguV6SGrUuki1_nN0-GQlTJfiIwAU3dlljo_np_J8D9n5Y=s1360-w1360-h1020-rw',
      titleEn: 'Pasture Reclamation & Fence-Line Work',
      titleEs: 'Recuperación de Potrero y Linderos',
      locationEn: 'Dunnellon, FL',
      locationEs: 'Dunnellon, FL',
      captionEn:
        'Reclaiming overgrown pastureland and clearing perimeter fence lines cleanly for horses, livestock, and equipment access.',
      captionEs:
        'Recuperación de potreros invadidos y despeje limpio de linderos para ganado, cercas y paso de maquinaria.',
    },
    {
      id: 'stokes-gallery-8',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4qmxS_Jm5tHe_AUKVs4RfGnF1BD5YvYW9xZk4YlQD8n3xGdNxdf5FoXvjPb8mR8ojyNcozTaj9N3cnpVaKNdzhuc3oBGqtptNohd7oAblbCqDm35GCFPNR82-bwecrKDjteVw0tiLGlTYw=s1360-w1360-h1020-rw',
      titleEn: 'Residential Homesite Grading & Leveling',
      titleEs: 'Nivelación de Lote Residencial',
      locationEn: 'Lecanto, FL',
      locationEs: 'Lecanto, FL',
      captionEn:
        'Smooth dirt grading and house pad preparation completed on schedule across Citrus County.',
      captionEs:
        'Nivelación uniforme de tierra y preparación de plataforma residencial terminada en tiempo y forma.',
    },
    {
      id: 'stokes-gallery-9',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7NsLn-qsXzlgpLy_042Xq5ICrZdMQOF-Kj0kHgNbZMSDHQ5AlEWLz3tLTkjxWwA32ABDOjgTB7S4gcqf0QRfE0F5q0EdPH79iKv8n6K5Mz93y6oG8r6eZZlDjfeRxZiuY3oB2Sich9_U5m=s1360-w1360-h1020-rw',
      titleEn: 'Complete Brush & Timber Transformation',
      titleEs: 'Transformación Completa de Terreno',
      locationEn: 'Citrus County, FL',
      locationEs: 'Citrus County, FL',
      captionEn:
        'Before-and-after land transformation delivering clean access, neat ground finish, and long-term property value.',
      captionEs:
        'Transformación completa entregando acceso despejado, suelo limpio y mayor plusvalía para la propiedad.',
    },
  ],
  reviews: [
    {
      id: 'rev-lecanto-lot',
      author: 'Lecanto Property Owner',
      location: 'Lecanto, FL',
      rating: 5,
      dateEn: 'Local Project Highlight',
      dateEs: 'Proyecto Local Destacado',
      textEn:
        'Stokes Land Services cleared our overgrown Lecanto parcel right on schedule. Great communication, fair pricing, and the lot looked spotless when they finished.',
      textEs:
        'Stokes Land Services limpió nuestra parcela en Lecanto justo a tiempo. Excelente comunicación, precio justo y el terreno quedó impecable.',
    },
    {
      id: 'rev-crystal-river-mulching',
      author: 'Crystal River Homeowner',
      location: 'Crystal River, FL',
      rating: 5,
      dateEn: 'Local Project Highlight',
      dateEs: 'Proyecto Local Destacado',
      textEn:
        'They mulched thick palmetto and underbrush while keeping all our big live oaks untouched. No messy burn piles and ready to enjoy immediately.',
      textEs:
        'Trituraron todo el palmetto y la maleza densa sin dañar nuestros robles grandes. Sin pilas de quema y listo para aprovecharse al instante.',
    },
    {
      id: 'rev-inverness-pad',
      author: 'Inverness Builder Client',
      location: 'Inverness, FL',
      rating: 5,
      dateEn: 'Local Project Highlight',
      dateEs: 'Proyecto Local Destacado',
      textEn:
        'Dependable crew for homesite clearing, root raking, and pad grading. Every builder wants a site crew that shows up when promised and leaves clean grades.',
      textEs:
        'Equipo muy confiable para desmonte, rastrillado de raíces y nivelación de plataformas. Cumplen con lo prometido y entregan terreno limpio.',
    },
    {
      id: 'rev-homosassa-driveway',
      author: 'Homosassa Acreage Owner',
      location: 'Homosassa, FL',
      rating: 5,
      dateEn: 'Local Project Highlight',
      dateEs: 'Proyecto Local Destacado',
      textEn:
        'Cut in our driveway corridor, cleared the fence lines, and leveled the front yard cleanly. Easy to reach and honest from walk-through to finish.',
      textEs:
        'Abrieron nuestro camino de acceso, despejaron los linderos y emparejaron el frente con gran cuidado. Trato directo y honesto de principio a fin.',
    },
    {
      id: 'rev-beverly-hills-stumps',
      author: 'Beverly Hills Landowner',
      location: 'Beverly Hills, FL',
      rating: 5,
      dateEn: 'Local Project Highlight',
      dateEs: 'Proyecto Local Destacado',
      textEn:
        'Pulled stubborn stumps and cleared years of heavy brush on our lot. Honest local family business that takes pride in doing the job right.',
      textEs:
        'Retiraron tocones difíciles y años de maleza acumulada en nuestro lote. Empresa familiar honesta que se esmera en hacer bien el trabajo.',
    },
    {
      id: 'rev-hernando-pasture',
      author: 'Hernando Ranch Owner',
      location: 'Hernando, FL',
      rating: 5,
      dateEn: 'Local Project Highlight',
      dateEs: 'Proyecto Local Destacado',
      textEn:
        'Opened up our back acreage and fence lines quickly so we could get new fencing installed right away. Highly recommend Stephen, Austin, and the crew.',
      textEs:
        'Despejaron la parte trasera de nuestra finca y los linderos rápidamente para poder instalar la cerca nueva. Totalmente recomendados.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does Stokes Land Services LLC serve?',
      questionEs: '¿Qué zonas atiende Stokes Land Services LLC?',
      answerEn:
        'We are based in Lecanto, FL (4255 W Whippoorwill St) and serve Lecanto, Crystal River, Inverness, Homosassa, Beverly Hills, Hernando, Dunnellon, and surrounding Citrus County & Nature Coast communities.',
      answerEs:
        'Estamos ubicados en Lecanto, FL (4255 W Whippoorwill St) y atendemos Lecanto, Crystal River, Inverness, Homosassa, Beverly Hills, Hernando, Dunnellon y todo Citrus County.',
    },
    {
      id: 'faq-hours',
      questionEn: 'What are your hours and how do I schedule a free estimate?',
      questionEs: '¿Cuáles son sus horarios y cómo agendo un presupuesto gratis?',
      answerEn:
        'Our crew operates Monday through Saturday from 7:00 AM to 6:00 PM (Sunday by appointment). You can pick an arrival window on our live calendar above, chat with Wendy, or call us directly at (352) 628-4061.',
      answerEs:
        'Trabajamos de lunes a sábado de 7:00 AM a 6:00 PM (domingos con cita previa). Puedes elegir tu horario en el calendario arriba, hablar con Wendy o llamarnos directo al (352) 628-4061.',
    },
    {
      id: 'faq-mulching-vs-clearing',
      questionEn: 'What is the difference between forestry mulching and traditional land clearing?',
      questionEs: '¿Cuál es la diferencia entre trituración forestal y desmonte tradicional?',
      answerEn:
        'Forestry mulching grinds brush, palmetto, and small trees into a protective ground mulch layer with no burn piles or haul-off fees—great for selective clearing and wooded acreage. Traditional clearing removes roots and stumps down to bare dirt for house pads and foundations.',
      answerEs:
        'La trituración forestal convierte maleza, palmetto y árboles pequeños en mantillo natural sin quemas ni acarreos; es ideal para lotes arbolados. El desmonte tradicional extrae raíces y tocones hasta suelo firme para construir plataformas y cimientos.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How is pricing calculated and do you offer multi-acre discounts?',
      questionEs: '¿Cómo calculan el precio y ofrecen descuentos por volumen?',
      answerEn:
        'Pricing depends on acreage, brush/tree density, and add-ons like driveway prep, dirt grading, or stump extraction. Our minimum mobilization fee is $950, and tracts of 5+ acres automatically receive a 12% bulk discount. All estimates are confirmed free on-site.',
      answerEs:
        'El costo depende de los acres, densidad de vegetación y adicionales como accesos, nivelación o extracción de tocones. La movilización mínima es de $950 y los terrenos de 5+ acres reciben 12% de descuento. Confirmamos todo gratis en sitio.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 950;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 950;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 950;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
