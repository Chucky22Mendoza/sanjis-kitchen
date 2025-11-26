export interface Recipe {
  id: number;
  name: string;
  nameJapanese: string;
  category: 'aperitivo' | 'principal' | 'postre' | 'bebida' | 'guarnicion';
  ingredients: string[];
  instructions: string[];
  image: string;
  chapter?: string;
  context: string;
  difficulty: 'fácil' | 'medio' | 'difícil';
  prepTime: string;
  servings: number;
}

export const recipes: Recipe[] = [
  {
    id: 1,
    name: "Salteado de Atún Elefante",
    nameJapanese: "象本マグロのソテー",
    category: "principal",
    ingredients: [
      "Filete de atún elefante (500g)",
      "Mantequilla (50g)",
      "Ajo (3 dientes)",
      "Vino blanco (100ml)",
      "Jugo de limón",
      "Hierbas frescas (tomillo, perejil)",
      "Sal y pimienta"
    ],
    instructions: [
      "Sazonar el filete de atún con sal y pimienta",
      "Calentar mantequilla en una sartén grande a fuego medio-alto",
      "Agregar ajo picado y saltear hasta que esté fragante",
      "Sellar el atún durante 3-4 minutos por cada lado",
      "Añadir vino blanco y dejar reducir",
      "Finalizar con jugo de limón y hierbas frescas",
      "Servir caliente de inmediato"
    ],
    image: "elephant-tuna",
    chapter: "Capítulo 58",
    context: "Preparado para la tripulación de Sombrero de Paja después de unirse. Uno de los platillos característicos de Sanji que demuestra su experiencia con mariscos.",
    difficulty: "medio",
    prepTime: "25 min",
    servings: 4
  },
  {
    id: 2,
    name: "Pasta de Mariscos",
    nameJapanese: "海鮮パスタ",
    category: "principal",
    ingredients: [
      "Espagueti (400g)",
      "Mariscos mixtos (camarón, calamar, mejillones - 500g)",
      "Tomates cherry (200g)",
      "Ajo (4 dientes)",
      "Vino blanco (150ml)",
      "Aceite de oliva",
      "Albahaca fresca",
      "Hojuelas de chile rojo",
      "Sal"
    ],
    instructions: [
      "Cocer la pasta en agua hirviendo con sal hasta que esté al dente",
      "En una sartén grande, calentar aceite de oliva y saltear ajo",
      "Agregar mariscos y cocinar hasta que estén en su punto",
      "Añadir tomates cherry y vino blanco",
      "Incorporar la pasta cocida",
      "Sazonar con sal y hojuelas de chile",
      "Decorar con albahaca fresca y servir"
    ],
    image: "seafood-pasta",
    chapter: "Capítulo 68",
    context: "Preparado durante el arco del Baratie, demostrando las habilidades italianas de Sanji aprendidas en el restaurante flotante.",
    difficulty: "medio",
    prepTime: "30 min",
    servings: 4
  },
  {
    id: 3,
    name: "Bolas de Arroz Onigiri",
    nameJapanese: "おにぎり",
    category: "guarnicion",
    ingredients: [
      "Arroz japonés de grano corto (3 tazas cocidas)",
      "Hojas de alga nori",
      "Sal",
      "Opciones de relleno: atún con mayonesa, ciruela encurtida, salmón"
    ],
    instructions: [
      "Cocer el arroz y dejar que se enfríe ligeramente",
      "Humedecer las manos y espolvorear con sal",
      "Tomar un puñado de arroz y hacer una hendidura",
      "Agregar el relleno elegido al centro",
      "Formar un triángulo cubriendo el relleno",
      "Envolver con nori",
      "Servir fresco o empacar para más tarde"
    ],
    image: "onigiri",
    chapter: "Capítulo 5",
    context: "Preparado para Luffy al inicio del viaje. Un platillo simple pero lleno de cariño que muestra la dedicación de Sanji.",
    difficulty: "fácil",
    prepTime: "15 min",
    servings: 6
  },
  {
    id: 4,
    name: "Curry Tormenta Aqua Laguna",
    nameJapanese: "アクア・ラグナカレー",
    category: "principal",
    ingredients: [
      "Pollo o res (600g)",
      "Bloques de roux de curry",
      "Papas (3 grandes)",
      "Zanahorias (2 grandes)",
      "Cebollas (2 grandes)",
      "Pasta de ajo y jengibre",
      "Leche de coco (200ml)",
      "Especias (comino, cilantro, cúrcuma)",
      "Arroz para servir"
    ],
    instructions: [
      "Cortar carne y verduras en trozos pequeños",
      "Saltear cebollas, ajo y jengibre hasta dorar",
      "Añadir carne y dorar por todos lados",
      "Agregar verduras y cocinar por 5 minutos",
      "Verter agua y llevar a ebullición",
      "Añadir el roux de curry y la leche de coco",
      "Cocinar a fuego lento 30 minutos hasta espesar",
      "Servir sobre arroz al vapor"
    ],
    image: "curry",
    chapter: "Capítulo 367",
    context: "Preparado durante el arco de Water 7 para mantener caliente a la tripulación durante la tormenta Aqua Laguna.",
    difficulty: "medio",
    prepTime: "60 min",
    servings: 6
  },
  {
    id: 5,
    name: "Mousse de Chocolate",
    nameJapanese: "チョコレートムース",
    category: "postre",
    ingredients: [
      "Chocolate oscuro (200g)",
      "Crema para batir (300ml)",
      "Claras de huevo (3)",
      "Azúcar (50g)",
      "Extracto de vainilla",
      "Cacao en polvo para decorar"
    ],
    instructions: [
      "Derretir chocolate a baño maría y dejar enfriar",
      "Batir la crema hasta picos suaves",
      "En otro tazón, batir claras con azúcar hasta picos firmes",
      "Mezclar el chocolate derretido con la crema batida",
      "Incorporar suavemente las claras",
      "Verter en vasos para servir",
      "Refrigerar por al menos 4 horas",
      "Decorar con cacao en polvo antes de servir"
    ],
    image: "chocolate-mousse",
    chapter: "Capítulo 213",
    context: "Creado para Nami cuando estaba enferma en Alabasta, mostrando la dedicación de Sanji a hacer felices a las mujeres.",
    difficulty: "medio",
    prepTime: "20 min + 4h refrigeración",
    servings: 4
  },
  {
    id: 6,
    name: "Bento Pirata",
    nameJapanese: "海賊弁当",
    category: "principal",
    ingredients: [
      "Arroz al vapor",
      "Pescado o carne a la parrilla",
      "Tamagoyaki (omelet japonés)",
      "Vegetales encurtidos",
      "Edamame",
      "Tomates cherry",
      "Alga nori"
    ],
    instructions: [
      "Cocer arroz y dejar que se enfríe ligeramente",
      "Preparar tamagoyaki enrollando huevo sazonado",
      "Asar el pescado o la carne",
      "Colocar arroz en la caja bento",
      "Añadir proteína, tamagoyaki y vegetales",
      "Decorar con nori y semillas de sésamo",
      "Empacar ajustado para viaje"
    ],
    image: "bento",
    chapter: "Varios capítulos",
    context: "La preparación habitual de Sanji para las aventuras, asegurando que todos coman bien incluso en batalla.",
    difficulty: "fácil",
    prepTime: "35 min",
    servings: 1
  },
  {
    id: 7,
    name: "Cóctel de Sangría",
    nameJapanese: "サングリア",
    category: "bebida",
    ingredients: [
      "Vino tinto (750ml)",
      "Jugo de naranja (200ml)",
      "Brandy (100ml)",
      "Rodajas de naranja",
      "Rodajas de manzana",
      "Rodajas de limón",
      "Rama de canela",
      "Azúcar (2 cucharadas)",
      "Hielo"
    ],
    instructions: [
      "En una jarra grande, combinar vino y brandy",
      "Añadir jugo de naranja y azúcar, mezclar",
      "Agregar todas las frutas y la canela",
      "Refrigerar por al menos 2 horas",
      "Servir con hielo",
      "Decorar con frutas"
    ],
    image: "sangria",
    chapter: "Capítulo 154",
    context: "Servida durante celebraciones en el Merry Go. La bebida especial de Sanji para las victorias de la tripulación.",
    difficulty: "fácil",
    prepTime: "10 min + 2h refrigeración",
    servings: 6
  },
  {
    id: 8,
    name: "Arroz Frito Supremo",
    nameJapanese: "特製チャーハン",
    category: "principal",
    ingredients: [
      "Arroz cocido del día anterior (4 tazas)",
      "Huevos (3)",
      "Camarones (200g)",
      "Chícharos y zanahorias (1 taza)",
      "Cebollines (4)",
      "Salsa de soya (3 cucharadas)",
      "Aceite de sésamo",
      "Ajo (2 dientes)",
      "Sal y pimienta"
    ],
    instructions: [
      "Calentar un wok con aceite a fuego alto",
      "Revolver los huevos y reservar",
      "Saltear camarones hasta que estén rosados",
      "Agregar ajo, chícharos y zanahorias",
      "Añadir arroz y deshacer grumos",
      "Agregar salsa de soya y aceite de sésamo",
      "Incorporar huevos y cebollines",
      "Servir caliente"
    ],
    image: "fried-rice",
    chapter: "Capítulo 234",
    context: "Comida rápida preparada durante el arco de Skypiea cuando los suministros eran escasos pero los ánimos altos.",
    difficulty: "fácil",
    prepTime: "20 min",
    servings: 4
  },
  {
    id: 9,
    name: "Crème Brûlée",
    nameJapanese: "クレームブリュレ",
    category: "postre",
    ingredients: [
      "Crema para batir (500ml)",
      "Yemas de huevo (6)",
      "Azúcar (100g + extra para caramelizar)",
      "Vaina de vainilla (1)",
      "Pizca de sal"
    ],
    instructions: [
      "Precalentar el horno a 150°C (300°F)",
      "Calentar crema con la vaina de vainilla hasta que hierva suavemente",
      "Batir yemas con azúcar hasta que estén pálidas",
      "Añadir la crema caliente poco a poco mientras se bate",
      "Colar y verter en ramequines",
      "Hornear a baño María por 40-45 minutos",
      "Refrigerar por al menos 4 horas",
      "Caramelizar azúcar encima con soplete"
    ],
    image: "creme-brulee",
    chapter: "Capítulo 398",
    context: "Preparado para Robin tras Enies Lobby para celebrar su regreso. Un postre sofisticado que muestra el entrenamiento francés de Sanji.",
    difficulty: "difícil",
    prepTime: "30 min + 4h refrigeración",
    servings: 6
  },
  {
    id: 10,
    name: "Sopa de Miso",
    nameJapanese: "味噌汁",
    category: "aperitivo",
    ingredients: [
      "Caldo dashi (4 tazas)",
      "Pasta de miso (4 cucharadas)",
      "Tofu (200g, en cubos)",
      "Alga wakame",
      "Cebollines (2, en rodajas)",
      "Opcional: champiñones, almejas"
    ],
    instructions: [
      "Llevar el caldo dashi a ebullición suave",
      "Agregar tofu y wakame",
      "Disolver miso en un poco de caldo en un tazón",
      "Añadir mezcla de miso a la sopa (no hervir)",
      "Agregar ingredientes opcionales",
      "Decorar con cebollines",
      "Servir caliente"
    ],
    image: "miso-soup",
    chapter: "Plato diario",
    context: "Comida diaria que Sanji prepara para el desayuno, manteniendo a la tripulación saludable y con energía.",
    difficulty: "fácil",
    prepTime: "15 min",
    servings: 4
  },
  {
    id: 11,
    name: "Takoyaki",
    nameJapanese: "たこ焼き",
    category: "aperitivo",
    ingredients: [
      "Mezcla para takoyaki (200g)",
      "Pulpo en trozos (200g)",
      "Cebollines picados",
      "Jengibre encurtido picado",
      "Salsa para takoyaki",
      "Mayonesa japonesa",
      "Hojuelas de bonito",
      "Aonori (alga en polvo)"
    ],
    instructions: [
      "Preparar la mezcla según instrucciones",
      "Calentar la plancha de takoyaki y engrasar",
      "Llenar los moldes con la mezcla",
      "Agregar pulpo, cebollines y jengibre",
      "Girar las bolitas mientras se cocinan",
      "Cocinar hasta dorar",
      "Cubrir con salsa, mayonesa, bonito y aonori",
      "Servir caliente"
    ],
    image: "takoyaki",
    chapter: "Capítulo 490",
    context: "Preparado durante un festival, recordando el tiempo de Sanji en East Blue.",
    difficulty: "medio",
    prepTime: "30 min",
    servings: 4
  },
  {
    id: 12,
    name: "Parfait de Frutas Tropicales",
    nameJapanese: "トロピカルパフェ",
    category: "postre",
    ingredients: [
      "Helado de vainilla",
      "Crema batida",
      "Mango en cubos",
      "Piña en cubos",
      "Kiwi en rodajas",
      "Fresas",
      "Granola",
      "Miel",
      "Hojas de menta"
    ],
    instructions: [
      "Colocar granola al fondo de un vaso alto",
      "Añadir una bola de helado",
      "Agregar capas de frutas tropicales",
      "Añadir crema batida",
      "Repetir capas",
      "Cubrir con más crema",
      "Decorar con fruta, menta y miel",
      "Servir de inmediato"
    ],
    image: "parfait",
    chapter: "Capítulo 589",
    context: "Creado para Nami y Robin en un día caluroso en el Nuevo Mundo, usando frutas tropicales frescas.",
    difficulty: "fácil",
    prepTime: "15 min",
    servings: 2
  }
];


export const categories = [
  { id: 'all', name: 'Todas las recetas', nameJapanese: '全て' },
  { id: 'aperitivo', name: 'Aperitivos', nameJapanese: '前菜' },
  { id: 'principal', name: 'Platos principales', nameJapanese: 'メイン' },
  { id: 'guarnicion', name: 'Guarniciones', nameJapanese: '副菜' },
  { id: 'postre', name: 'Postres', nameJapanese: 'デザート' },
  { id: 'bebida', name: 'Bebidas', nameJapanese: '飲み物' }
];


export const difficulties = [
  { id: 'all', name: 'Todos los niveles', icon: '👨‍🍳' },
  { id: 'fácil', name: 'Fácil', icon: '⭐' },
  { id: 'medio', name: 'Medio', icon: '⭐⭐' },
  { id: 'difícil', name: 'Difícil', icon: '⭐⭐⭐' }
];
