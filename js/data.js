/**
 * ALIMEN-TEC | Catálogo base de 30 ingredientes y 20 recetas preventivas
 */
(function (global) {
  'use strict';

  var EDUCATIONAL_MESSAGES = [
    'Revisa el alimento antes de usarlo: verifica su aspecto, olor y conservación; una fecha no garantiza que sea seguro.',
    'Usa primero lo que ya tienes: prioriza ingredientes próximos a vencer y compra solo lo que te falte.',
    'Cuida la higiene: lava, manipula y cocina bien los alimentos para evitar riesgos sanitarios.',
    'Atento a alergias y porciones: los datos nutricionales son aproximados y orientativos, no reemplazan a un profesional.'
  ];

  var DEFAULT_INGREDIENTS = [
    {
      id: 'ing-papa',
      name: 'Papa',
      category: 'Verduras y Hortalizas',
      unit: 'Unidad / kg',
      nutrition: 'Carbohidratos complejos, potasio, vitamina C y vitamina B6.',
      safety: 'Conservar en lugar fresco, oscuro y ventilado; descartar partes verdes o brotes.',
      available: true,
      priority: false
    },
    {
      id: 'ing-zanahoria',
      name: 'Zanahoria',
      category: 'Verduras y Hortalizas',
      unit: 'Unidad / g',
      nutrition: 'Betacarotenos (provitamina A), fibra y antioxidantes para la salud visual.',
      safety: 'Lavar y cepillar bajo chorro de agua antes de pelar o rallar; refrigerar en bolsa perforada.',
      available: true,
      priority: false
    },
    {
      id: 'ing-cebolla',
      name: 'Cebolla',
      category: 'Verduras y Hortalizas',
      unit: 'Unidad',
      nutrition: 'Compuestos azufrados, quercetina antioxidante y fibra prebiótica.',
      safety: 'Almacenar en lugar seco y ventilado; si está cortada, refrigerar en envase hermético máx. 48 h.',
      available: true,
      priority: false
    },
    {
      id: 'ing-ajo',
      name: 'Ajo',
      category: 'Grasas Saludables y Condimentos',
      unit: 'Diente / cabeza',
      nutrition: 'Alicina y compuestos bioactivos de apoyo cardiovascular e inmunológico.',
      safety: 'Guardar en sitio seco y aireado; evitar uso si presenta moho o reblandecimiento.',
      available: true,
      priority: false
    },
    {
      id: 'ing-lentejas',
      name: 'Lentejas',
      category: 'Cereales y Legumbres',
      unit: 'Taza / g',
      nutrition: 'Proteína vegetal, fibra soluble, hierro, folato y zinc.',
      safety: 'Revisar que estén limpias y sin moho ni insectos; guardar en frasco hermético seco.',
      available: true,
      priority: false
    },
    {
      id: 'ing-arroz',
      name: 'Arroz',
      category: 'Cereales y Legumbres',
      unit: 'Taza / g',
      nutrition: 'Energía de fácil asimilación y vitaminas del complejo B.',
      safety: 'Conservar crudo en envase seco; una vez cocido, no dejar más de 2 horas a temperatura ambiente.',
      available: true,
      priority: false
    },
    {
      id: 'ing-huevo',
      name: 'Huevo',
      category: 'Proteínas',
      unit: 'Unidad',
      nutrition: 'Proteína de alto valor biológico, colina, vitamina D y vitamina B12.',
      safety: 'Verificar frescura y cáscara intacta; cocinar completamente (>70 °C) para evitar salmonela.',
      available: true,
      priority: true
    },
    {
      id: 'ing-tomate',
      name: 'Tomate',
      category: 'Verduras y Hortalizas',
      unit: 'Unidad',
      nutrition: 'Licopeno antioxidante, vitamina C y potasio.',
      safety: 'Lavar y desinfectar antes de cortar; consumir pronto si está muy maduro.',
      available: true,
      priority: false
    },
    {
      id: 'ing-pollo',
      name: 'Pollo',
      category: 'Proteínas',
      unit: 'g / presa',
      nutrition: 'Proteína magra de alta calidad, niacina (B3) y fósforo.',
      safety: 'Refrigerar <= 4 °C; usar tabla exclusiva para carne cruda y cocinar a 74 °C internos.',
      available: true,
      priority: true
    },
    {
      id: 'ing-aceite',
      name: 'Aceite',
      category: 'Grasas Saludables y Condimentos',
      unit: 'Cucharada / ml',
      nutrition: 'Ácidos grasos esenciales y vehículo para vitaminas liposolubles (A, D, E, K).',
      safety: 'Mantener bien tapado en lugar oscuro y fresco; evitar sobrecalentarlo hasta que humee.',
      available: true,
      priority: false
    },
    {
      id: 'ing-sal',
      name: 'Sal',
      category: 'Grasas Saludables y Condimentos',
      unit: 'Pizca / cdta',
      nutrition: 'Sodio y yodo (en sal yodada) en cantidades moderadas para equilibrio hidroelectrolítico.',
      safety: 'Guardar en salero seco y hermético; usar con moderación para cuidar la presión arterial.',
      available: true,
      priority: false
    },
    {
      id: 'ing-leche',
      name: 'Leche',
      category: 'Lácteos y Fermentados',
      unit: 'Taza / ml',
      nutrition: 'Calcio biodisponible, proteína láctea, riboflavina (B2) y vitamina D.',
      safety: 'Mantener refrigerada (< 4 °C) una vez abierta; verificar olor y fecha antes de usar.',
      available: false,
      priority: false
    },
    {
      id: 'ing-queso',
      name: 'Queso',
      category: 'Lácteos y Fermentados',
      unit: 'g / tajada',
      nutrition: 'Calcio, fósforo y proteína láctea concentrada.',
      safety: 'Conservar siempre refrigerado en envase cerrado; descartar si presenta moho no propio.',
      available: false,
      priority: false
    },
    {
      id: 'ing-espinaca',
      name: 'Espinaca',
      category: 'Verduras y Hortalizas',
      unit: 'Manojo / taza',
      nutrition: 'Folato, hierro vegetal, vitamina K, luteína y fibra.',
      safety: 'Lavar y desinfectar hoja por hoja bajo agua corriente; consumir dentro de pocos días.',
      available: true,
      priority: true
    },
    {
      id: 'ing-manzana',
      name: 'Manzana',
      category: 'Frutas',
      unit: 'Unidad',
      nutrition: 'Fibra soluble (pectina), vitamina C y polifenoles antioxidantes.',
      safety: 'Lavar bien la cáscara antes de consumir o picar; refrigerar para prolongar crocancia.',
      available: false,
      priority: false
    },
    {
      id: 'ing-platano',
      name: 'Plátano',
      category: 'Frutas',
      unit: 'Unidad',
      nutrition: 'Potasio, vitamina B6 y carbohidratos de rápida disponibilidad.',
      safety: 'Mantener en lugar fresco y ventilado; evitar si presenta moho o fermentación.',
      available: true,
      priority: false
    },
    {
      id: 'ing-pan',
      name: 'Pan',
      category: 'Cereales y Legumbres',
      unit: 'Rebanada / unidad',
      nutrition: 'Carbohidratos energéticos y fibra (mayor en versiones integrales).',
      safety: 'Guardar en bolsa o panera cerrada; desechar completo si aparece cualquier punto de moho.',
      available: false,
      priority: false
    },
    {
      id: 'ing-harina',
      name: 'Harina',
      category: 'Cereales y Legumbres',
      unit: 'Cucharada / taza',
      nutrition: 'Carbohidratos complejos y aporte energético base para preparaciones.',
      safety: 'Almacenar en envase hermético seco; cocinar siempre completamente antes de ingerir.',
      available: false,
      priority: false
    },
    {
      id: 'ing-camote',
      name: 'Camote',
      category: 'Verduras y Hortalizas',
      unit: 'Unidad',
      nutrition: 'Betacarotenos, fibra dietética, potasio y energía de absorción gradual.',
      safety: 'Cepillar bien la cáscara para retirar tierra antes de sancochar u hornear.',
      available: false,
      priority: false
    },
    {
      id: 'ing-choclo',
      name: 'Choclo',
      category: 'Cereales y Legumbres',
      unit: 'Mazorca / taza',
      nutrition: 'Carbohidratos complejos, fibra insoluble, luteína y vitaminas B.',
      safety: 'Lavar antes de desgranar; mantener refrigerado si está fresco y cocer bien.',
      available: false,
      priority: false
    },
    {
      id: 'ing-zapallo',
      name: 'Zapallo',
      category: 'Verduras y Hortalizas',
      unit: 'g / trozo',
      nutrition: 'Vitamina A (carotenoides), vitamina C, fibra suave y bajo aporte calórico.',
      safety: 'Lavar la corteza antes de cortar; refrigerar trozos sobrantes envueltos hasta 4 días.',
      available: false,
      priority: false
    },
    {
      id: 'ing-arveja',
      name: 'Arveja',
      category: 'Cereales y Legumbres',
      unit: 'Taza / g',
      nutrition: 'Proteína vegetal, fibra, vitamina C, vitamina K y folato.',
      safety: 'Lavar bien antes de cocer; mantener refrigerada hasta su preparación.',
      available: false,
      priority: false
    },
    {
      id: 'ing-limon',
      name: 'Limón',
      category: 'Frutas',
      unit: 'Unidad',
      nutrition: 'Vitamina C que mejora la absorción de hierro vegetal y ácido cítrico.',
      safety: 'Lavar la piel antes de cortar o exprimir para evitar transferir suciedad al jugo.',
      available: true,
      priority: false
    },
    {
      id: 'ing-atun',
      name: 'Atún en conserva',
      category: 'Proteínas',
      unit: 'Lata',
      nutrition: 'Proteína de alto valor biológico, ácidos grasos omega-3 y selenio.',
      safety: 'Revisar que la lata no esté abollada, hinchada ni oxidada; refrigerar en envase no metálico si sobra.',
      available: false,
      priority: false
    },
    {
      id: 'ing-quinua',
      name: 'Quinua',
      category: 'Cereales y Legumbres',
      unit: 'Taza / g',
      nutrition: 'Proteína vegetal completa (todos los aminoácidos esenciales), fibra, hierro y magnesio.',
      safety: 'Lavar exhaustivamente frotando bajo agua corriente hasta eliminar espuma (saponinas).',
      available: false,
      priority: false
    },
    {
      id: 'ing-avena',
      name: 'Avena',
      category: 'Cereales y Legumbres',
      unit: 'Taza / g',
      nutrition: 'Fibra soluble (betaglucanos) que ayuda a regular colesterol y glucemia.',
      safety: 'Conservar en frasco hermético lejos de la humedad y el calor.',
      available: true,
      priority: false
    },
    {
      id: 'ing-culantro',
      name: 'Culantro',
      category: 'Verduras y Hortalizas',
      unit: 'Rama / taza',
      nutrition: 'Antioxidantes aromáticos, vitamina K y vitamina A.',
      safety: 'Lavar y desinfectar muy bien las ramas y hojas antes de licuar o picar.',
      available: true,
      priority: false
    },
    {
      id: 'ing-aji',
      name: 'Ají amarillo',
      category: 'Grasas Saludables y Condimentos',
      unit: 'Unidad / pasta',
      nutrition: 'Vitamina C, capsaicina y carotenoides antioxidantes.',
      safety: 'Lavar bien antes de desvenar; lavar manos y utensilios tras manipularlo.',
      available: false,
      priority: false
    },
    {
      id: 'ing-frejol',
      name: 'Frejol canario',
      category: 'Cereales y Legumbres',
      unit: 'Taza / g',
      nutrition: 'Proteína vegetal, fibra dietética, hierro, potasio y ácido fólico.',
      safety: 'Remojar desde la noche anterior desechando el agua de remojo y cocer hasta ablandar.',
      available: false,
      priority: false
    },
    {
      id: 'ing-yuca',
      name: 'Yuca',
      category: 'Verduras y Hortalizas',
      unit: 'Trozo / g',
      nutrition: 'Carbohidratos energéticos libres de gluten, vitamina C y manganeso.',
      safety: 'Descartar piezas con vetas oscuras o sabor amargo; cocinar siempre completamente.',
      available: false,
      priority: false
    }
  ];

  var DEFAULT_RECIPES = [
    {
      id: 'rec-1-lentejas-verduras',
      name: 'Guiso de lentejas con verduras',
      category: 'Almuerzo',
      time: 35,
      servings: 4,
      ingredientIds: ['ing-lentejas', 'ing-papa', 'ing-zanahoria', 'ing-cebolla', 'ing-ajo', 'ing-tomate', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Lavar y cortar las verduras.',
        'Sofreír cebolla y ajo en aceite.',
        'Agregar lentejas y verduras, cubrir con agua.',
        'Cocinar a fuego medio hasta que las lentejas estén tiernas.',
        'Salpimentar al gusto.'
      ],
      macros: { calories: 280, protein: 15, carbs: 40, fat: 7 },
      nutrition: 'Combina proteína vegetal y fibra soluble de las lentejas con betacarotenos y potasio de las verduras, favoreciendo saciedad y salud digestiva.',
      safety: [
        'Lavar bien todas las verduras.',
        'Cocinar completamente para eliminar gérmenes.',
        'Revisar que las lentejas estén en buen estado (sin moho).'
      ],
      allergens: 'Ninguno relevante.'
    },
    {
      id: 'rec-2-tortilla-papa-zanahoria',
      name: 'Tortilla de papa y zanahoria',
      category: 'Desayuno',
      time: 20,
      servings: 2,
      ingredientIds: ['ing-papa', 'ing-zanahoria', 'ing-huevo', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Pelar y rallar papa y zanahoria.',
        'Batir los huevos y mezclar con las verduras ralladas.',
        'Cocinar en sartén con aceite hasta dorar.'
      ],
      macros: { calories: 250, protein: 10, carbs: 30, fat: 8 },
      nutrition: 'Aporta energía moderada junto con proteína completa del huevo y vitamina A proveniente de la zanahoria.',
      safety: [
        'Verificar frescura del huevo.',
        'Cocinar bien para evitar riesgos de salmonela.'
      ],
      allergens: 'Huevo.'
    },
    {
      id: 'rec-3-sopa-verduras-huevo',
      name: 'Sopa de verduras con huevo',
      category: 'Cena',
      time: 25,
      servings: 2,
      ingredientIds: ['ing-huevo', 'ing-zanahoria', 'ing-cebolla', 'ing-papa', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Lavar y cortar verduras.',
        'Cocinar verduras en agua con sal hasta tiernas.',
        'Batir el huevo y agregar en forma de hilo mientras se revuelve.'
      ],
      macros: { calories: 200, protein: 12, carbs: 25, fat: 5 },
      nutrition: 'Preparación ligera, hidratante y de fácil digestión con aporte equilibrado de proteínas y micronutrientes.',
      safety: [
        'Cocinar completamente.',
        'Utilizar huevos frescos.'
      ],
      allergens: 'Huevo.'
    },
    {
      id: 'rec-4-arroz-pollo-verduras',
      name: 'Arroz con pollo y verduras',
      category: 'Almuerzo',
      time: 35,
      servings: 4,
      ingredientIds: ['ing-arroz', 'ing-pollo', 'ing-zanahoria', 'ing-cebolla', 'ing-ajo', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Pimiento (opcional)'],
      steps: [
        'Sofreír cebolla, ajo y pimiento en aceite.',
        'Agregar pollo y dorar.',
        'Añadir arroz y verduras picadas, cubrir con agua.',
        'Cocinar a fuego medio hasta que el arroz esté listo.'
      ],
      macros: { calories: 350, protein: 25, carbs: 45, fat: 9 },
      nutrition: 'Plato completo con alta densidad proteica para mantenimiento muscular y energía sostenida para actividades diarias.',
      safety: [
        'Cocinar pollo completamente para evitar bacterias.',
        'Lavar verduras antes de usar.'
      ],
      allergens: 'Ninguno relevante.'
    },
    {
      id: 'rec-5-ensalada-espinaca-manzana',
      name: 'Ensalada fresca de espinaca y manzana',
      category: 'Colación',
      time: 10,
      servings: 2,
      ingredientIds: ['ing-espinaca', 'ing-manzana', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Limón (opcional)'],
      steps: [
        'Lavar espinaca y cortar manzana en cubos.',
        'Mezclar y aderezar con limón, aceite y sal al gusto.'
      ],
      macros: { calories: 120, protein: 3, carbs: 15, fat: 5 },
      nutrition: 'Baja en calorías y rica en fibra soluble, vitamina C, folato y antioxidantes vegetales.',
      safety: [
        'Lavar muy bien las hojas de espinaca.'
      ],
      allergens: 'Ninguno relevante.'
    },
    {
      id: 'rec-6-sandwich-queso-tomate',
      name: 'Sándwich básico de queso y tomate',
      category: 'Desayuno',
      time: 8,
      servings: 1,
      ingredientIds: ['ing-pan', 'ing-queso', 'ing-tomate'],
      optionalIngredients: ['Mayonesa o mostaza (opcional)'],
      steps: [
        'Cortar tomate en rodajas.',
        'Colocar queso y tomate entre dos rebanadas de pan.',
        'Añadir mayonesa o mostaza si se desea.'
      ],
      macros: { calories: 280, protein: 12, carbs: 30, fat: 10 },
      nutrition: 'Opción práctica con calcio y proteína láctea del queso junto al licopeno antioxidante del tomate fresco.',
      safety: [
        'Usar ingredientes frescos y en buen estado.'
      ],
      allergens: 'Lácteos, gluten (pan).'
    },
    {
      id: 'rec-7-saltado-pollo-verduras',
      name: 'Saltado de pollo con verduras',
      category: 'Almuerzo',
      time: 25,
      servings: 2,
      ingredientIds: ['ing-pollo', 'ing-cebolla', 'ing-tomate', 'ing-papa', 'ing-ajo', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Culantro (opcional)'],
      steps: [
        'Cortar el pollo en tiras y sazonar con ajo y sal.',
        'Dorar las papas en bastones en sartén con poco aceite o sancocharlas.',
        'Saltear el pollo a fuego alto, añadir cebolla en gajos y tomate en tiras por 2 minutos.',
        'Integrar las papas y espolvorear culantro picado.'
      ],
      macros: { calories: 340, protein: 26, carbs: 36, fat: 9 },
      nutrition: 'Alto aporte de proteína magra con cocción rápida que ayuda a conservar vitaminas y textura de los vegetales.',
      safety: [
        'Evitar contaminación cruzada usando tablas distintas para pollo crudo y verduras.',
        'Cocinar bien el pollo.'
      ],
      allergens: 'Ninguno relevante.'
    },
    {
      id: 'rec-8-guiso-quinua-queso',
      name: 'Guiso de quinua con queso y verduras',
      category: 'Almuerzo',
      time: 30,
      servings: 3,
      ingredientIds: ['ing-quinua', 'ing-papa', 'ing-zanahoria', 'ing-arveja', 'ing-cebolla', 'ing-ajo', 'ing-queso', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Leche (opcional)'],
      steps: [
        'Lavar la quinua frotándola bien bajo el chorro de agua hasta que no salga espuma.',
        'Hacer un aderezo con cebolla y ajo en aceite; agregar quinua, papa en cubos, zanahoria, arvejas y agua.',
        'Cocinar a fuego medio por 20 minutos hasta que reviente el grano.',
        'Añadir queso fresco en cubos y un chorrito de leche al final.'
      ],
      macros: { calories: 330, protein: 14, carbs: 48, fat: 8 },
      nutrition: 'Fuente sobresaliente de aminoácidos esenciales de la quinua combinados con calcio del queso y fibra de las verduras.',
      safety: [
        'Lavar exhaustivamente la quinua para eliminar saponinas.',
        'Mantener el queso refrigerado hasta su uso.'
      ],
      allergens: 'Lácteos.'
    },
    {
      id: 'rec-9-locro-zapallo-choclo',
      name: 'Locro de zapallo con choclo y queso',
      category: 'Almuerzo',
      time: 30,
      servings: 3,
      ingredientIds: ['ing-zapallo', 'ing-papa', 'ing-choclo', 'ing-cebolla', 'ing-ajo', 'ing-queso', 'ing-leche', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Culantro (opcional)'],
      steps: [
        'Sofreír cebolla y ajo en aceite.',
        'Incorporar zapallo y papa en trozos junto con choclo desgranado y un poco de agua.',
        'Cocinar tapado hasta que el zapallo se deshaga y espese.',
        'Agregar queso en cubos, leche y culantro picado antes de servir.'
      ],
      macros: { calories: 290, protein: 11, carbs: 44, fat: 7 },
      nutrition: 'Rico en carotenoides antioxidantes del zapallo, energía compleja y calcio lácteo con moderado contenido graso.',
      safety: [
        'Lavar bien el zapallo y el choclo antes de cortar.',
        'Consumir en el día o refrigerar rápidamente por contener lácteos.'
      ],
      allergens: 'Lácteos.'
    },
    {
      id: 'rec-10-causa-atun',
      name: 'Causa rápida de atún',
      category: 'Almuerzo',
      time: 25,
      servings: 3,
      ingredientIds: ['ing-papa', 'ing-atun', 'ing-cebolla', 'ing-limon', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Ají amarillo (opcional)', 'Huevo (opcional)'],
      steps: [
        'Sancochar las papas, pelarlas y prensarlas aún tibias con aceite, jugo de limón, sal y pasta de ají amarillo.',
        'Mezclar el atún escurrido con cebolla picada fina y limón.',
        'Armar capas de papa prensada con el relleno de atún y decorar con huevo sancochado.'
      ],
      macros: { calories: 310, protein: 19, carbs: 38, fat: 8 },
      nutrition: 'Aporta proteínas de pescado azul y ácidos grasos omega-3 junto a potasio y vitamina C del limón.',
      safety: [
        'Revisar que la lata de atún no esté abollada ni oxidada.',
        'Mantener refrigerada si no se consume de inmediato.'
      ],
      allergens: 'Pescado, huevo (opcional).'
    },
    {
      id: 'rec-11-revuelto-espinaca-huevo',
      name: 'Revuelto de espinaca con huevo y papa',
      category: 'Desayuno',
      time: 20,
      servings: 2,
      ingredientIds: ['ing-espinaca', 'ing-huevo', 'ing-papa', 'ing-cebolla', 'ing-ajo', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Sancochar la papa en cubos pequeños; lavar y picar la espinaca.',
        'Sofreír cebolla y ajo, añadir la espinaca hasta que reduzca su volumen.',
        'Agregar las papas y los huevos batidos, removiendo hasta que cuajen por completo.'
      ],
      macros: { calories: 240, protein: 13, carbs: 24, fat: 9 },
      nutrition: 'Desayuno o cena balanceada rica en luteína, folato y proteína completa para mantener saciedad prolongada.',
      safety: [
        'Desinfectar hoja por hoja la espinaca.',
        'Asegurar cocción completa del huevo.'
      ],
      allergens: 'Huevo.'
    },
    {
      id: 'rec-12-arroz-tapado-atun',
      name: 'Arroz tapado de atún y verduras',
      category: 'Almuerzo',
      time: 25,
      servings: 3,
      ingredientIds: ['ing-arroz', 'ing-atun', 'ing-cebolla', 'ing-tomate', 'ing-zanahoria', 'ing-ajo', 'ing-huevo', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Preparar un aderezo con cebolla, ajo, tomate y zanahoria rallada en aceite.',
        'Incorporar el atún escurrido, huevo duro picado y sal al gusto.',
        'Servir en un molde colocando una base de arroz cocido, el relleno al centro y otra capa de arroz encima.'
      ],
      macros: { calories: 360, protein: 21, carbs: 49, fat: 8 },
      nutrition: 'Combina proteínas marinas y de huevo con carbohidratos energéticos y antioxidantes de tomate y zanahoria.',
      safety: [
        'No reutilizar arroz guardado fuera de refrigeración por más de 2 horas.',
        'Escurrir bien la conserva.'
      ],
      allergens: 'Pescado, huevo.'
    },
    {
      id: 'rec-13-seco-pollo-frejoles',
      name: 'Seco de pollo con frejoles y arroz',
      category: 'Almuerzo',
      time: 45,
      servings: 4,
      ingredientIds: ['ing-pollo', 'ing-frejol', 'ing-culantro', 'ing-cebolla', 'ing-ajo', 'ing-zanahoria', 'ing-arveja', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Ají amarillo (opcional)'],
      steps: [
        'Remojar los frejoles desde la noche anterior y sancocharlos hasta que estén suaves.',
        'Licuar el culantro con un poco de agua. Sofreír cebolla, ajo y ají amarillo; dorar el pollo.',
        'Agregar el culantro licuado, zanahoria en rodajas, arvejas y cocinar a fuego medio por 25 minutos.',
        'Servir acompañado de los frejoles guisados.'
      ],
      macros: { calories: 410, protein: 29, carbs: 48, fat: 10 },
      nutrition: 'Comida principal de alto valor proteico (animal + legumbre), rica en hierro, fibra dietética y vitamina K.',
      safety: [
        'Lavar y desinfectar bien las ramas de culantro.',
        'Verificar cocción interna del pollo.'
      ],
      allergens: 'Ninguno relevante.'
    },
    {
      id: 'rec-14-sopa-criolla-pollo',
      name: 'Sopa criolla ligera de pollo y verduras',
      category: 'Cena',
      time: 30,
      servings: 3,
      ingredientIds: ['ing-pollo', 'ing-papa', 'ing-zanahoria', 'ing-zapallo', 'ing-cebolla', 'ing-ajo', 'ing-tomate', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Sofreír cebolla, ajo y tomate picado en una olla con poco aceite.',
        'Agregar presas pequeñas de pollo, agua y dejar hervir 15 minutos.',
        'Añadir papa, zanahoria y zapallo en cubos; cocinar hasta que estén tiernos.'
      ],
      macros: { calories: 260, protein: 20, carbs: 28, fat: 7 },
      nutrition: 'Plato reconfortante bajo en grasas saturadas con buen aporte de proteínas magras y carotenoides.',
      safety: [
        'Retirar la piel del pollo para reducir grasa saturada.',
        'Servir bien caliente.'
      ],
      allergens: 'Ninguno relevante.'
    },
    {
      id: 'rec-15-solterito-queso-choclo',
      name: 'Ensalada cocida tipo solterito de queso y choclo',
      category: 'Almuerzo',
      time: 20,
      servings: 3,
      ingredientIds: ['ing-choclo', 'ing-queso', 'ing-tomate', 'ing-cebolla', 'ing-zanahoria', 'ing-arveja', 'ing-limon', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Sancochar el choclo desgranado, la zanahoria en cubos y las arvejas; dejar enfriar.',
        'Picar cebolla en cuadraditos (lavarla para quitar el picor), tomate y queso fresco en cubos.',
        'Mezclar todo y aliñar con jugo de limón, aceite y sal.'
      ],
      macros: { calories: 270, protein: 12, carbs: 34, fat: 9 },
      nutrition: 'Ensalada completa y colorida con fibra variada, calcio del queso fresco y vitamina C.',
      safety: [
        'Enfriar los vegetales cocidos antes de mezclar con el queso fresco para evitar proliferación bacteriana.'
      ],
      allergens: 'Lácteos.'
    },
    {
      id: 'rec-16-torrejas-verduras',
      name: 'Torrejas de verduras con harina y huevo',
      category: 'Cena',
      time: 20,
      servings: 2,
      ingredientIds: ['ing-zanahoria', 'ing-espinaca', 'ing-cebolla', 'ing-huevo', 'ing-harina', 'ing-ajo', 'ing-aceite', 'ing-sal'],
      optionalIngredients: [],
      steps: [
        'Rallar la zanahoria y picar finamente la espinaca y la cebolla.',
        'Mezclar con huevo batido, harina, ajo molido y sal hasta lograr una masa espesa.',
        'Freír por cucharadas en sartén con poco aceite hasta dorar por ambos lados.'
      ],
      macros: { calories: 245, protein: 9, carbs: 31, fat: 9 },
      nutrition: 'Forma práctica de incorporar vegetales verdes y anaranjados junto con energía moderada.',
      safety: [
        'Lavar bien las hojas verdes.',
        'Escurrir el exceso de aceite sobre papel absorbente.'
      ],
      allergens: 'Huevo, gluten (harina).'
    },
    {
      id: 'rec-17-avena-manzana-leche',
      name: 'Desayuno tibio de avena con manzana y leche',
      category: 'Desayuno',
      time: 12,
      servings: 1,
      ingredientIds: ['ing-avena', 'ing-manzana', 'ing-leche'],
      optionalIngredients: ['Harina (opcional)'],
      steps: [
        'Lavar y picar la manzana en cubos pequeños (con cáscara para aprovechar la fibra).',
        'Hervir la manzana en agua con la avena durante 8 a 10 minutos moviendo constantemente.',
        'Retirar del fuego y añadir la leche tibia antes de servir.'
      ],
      macros: { calories: 230, protein: 8, carbs: 41, fat: 4 },
      nutrition: 'Rico en fibra soluble (betaglucanos y pectina) para regular el colesterol y brindar saciedad matinal.',
      safety: [
        'No hervir la leche en exceso para evitar derrames y conservar nutrientes.',
        'Almacenar la avena en envase cerrado y seco.'
      ],
      allergens: 'Lácteos, gluten (avena).'
    },
    {
      id: 'rec-18-panqueques-platano-avena',
      name: 'Panqueques caseros de plátano y avena',
      category: 'Desayuno',
      time: 15,
      servings: 2,
      ingredientIds: ['ing-platano', 'ing-avena', 'ing-huevo', 'ing-aceite'],
      optionalIngredients: ['Leche (opcional)'],
      steps: [
        'Triturar un plátano maduro con tenedor hasta hacerlo puré.',
        'Mezclar con huevo batido, avena (o harina) y un chorrito de leche.',
        'Cocinar pequeñas porciones en sartén antiadherente engrasada a fuego bajo.'
      ],
      macros: { calories: 265, protein: 10, carbs: 42, fat: 6 },
      nutrition: 'Endulzados naturalmente con plátano maduro; aportan potasio, fibra y proteína sin azúcares añadidos.',
      safety: [
        'Aprovechar plátanos muy maduros (sin hongos ni fermentación).',
        'Cocinar completamente por ambos lados.'
      ],
      allergens: 'Huevo, gluten (avena), lácteos (opcional).'
    },
    {
      id: 'rec-19-yuca-salsa-criolla',
      name: 'Yuca sancochada con salsa criolla y huevo duro',
      category: 'Desayuno',
      time: 25,
      servings: 2,
      ingredientIds: ['ing-yuca', 'ing-cebolla', 'ing-tomate', 'ing-limon', 'ing-culantro', 'ing-huevo', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Ají amarillo (opcional)'],
      steps: [
        'Pelar y lavar la yuca; sancochar en agua con sal hasta que esté suave y retirar la fibra central.',
        'Sancochar los huevos por 10 minutos y pelar.',
        'Preparar salsa criolla con cebolla en pluma lavada, tomate en tiras, culantro, limón, aceite y sal, y servir sobre la yuca y el huevo.'
      ],
      macros: { calories: 315, protein: 9, carbs: 54, fat: 7 },
      nutrition: 'Fuente energética libre de gluten complementada con proteína del huevo y antioxidantes frescos de la salsa criolla.',
      safety: [
        'Descartar yucas con vetas oscuras o sabor amargo.',
        'Cocinar completamente la yuca antes de consumir.'
      ],
      allergens: 'Huevo.'
    },
    {
      id: 'rec-20-camote-revuelto-tomate',
      name: 'Camote al horno o sancochado con revuelto de tomate y cebolla',
      category: 'Cena',
      time: 25,
      servings: 2,
      ingredientIds: ['ing-camote', 'ing-huevo', 'ing-tomate', 'ing-cebolla', 'ing-aceite', 'ing-sal'],
      optionalIngredients: ['Culantro (opcional)'],
      steps: [
        'Lavar bien los camotes y sancocharlos con cáscara hasta que estén tiernos; luego pelar y cortar en rodajas.',
        'Sofreír cebolla y tomate picados en aceite; agregar los huevos batidos y sal al gusto.',
        'Servir el revuelto acompañado de las rodajas de camote.'
      ],
      macros: { calories: 295, protein: 11, carbs: 45, fat: 7 },
      nutrition: 'Combinación de energía de absorción gradual y betacarotenos del camote con proteína completa y licopeno.',
      safety: [
        'Cepillar la piel del camote antes de sancochar para retirar tierra.',
        'Verificar frescura de los huevos.'
      ],
      allergens: 'Huevo.'
    }
  ];

  global.ALIMENTEC_DATA = {
    EDUCATIONAL_MESSAGES: EDUCATIONAL_MESSAGES,
    DEFAULT_INGREDIENTS: DEFAULT_INGREDIENTS,
    DEFAULT_RECIPES: DEFAULT_RECIPES
  };
})(window);
