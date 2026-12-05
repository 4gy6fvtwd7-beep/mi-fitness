// =====================================================================
//  DATOS DEL PLAN — este es el único archivo que hay que cambiar cada mes.
//  Para el menú nuevo: edita MENU (y COMPRAS / DOMINGO si cambian) y sube
//  APP_VERSION para que el teléfono descargue la versión nueva.
// =====================================================================

const APP_VERSION = "1.1.0";

const PLAN = {
  inicio: "2026-12-07",     // primer lunes del plan
  meta: "2027-12-31",       // fecha límite
  kcal: 2700,               // objetivo inicial (se ajusta en la Revisión semanal)
  proteina: 180,            // g mínimo al día
  grasa: 75,
  carbos: 320,
  aguaMeta: 3.5,            // litros
  suenoMeta: 7.5,           // horas
  creatina: "3–5 g de creatina monohidratada",
};

// ---------------- HORARIO DEL DÍA ----------------
const HORARIO = [
  { id: "desayuno", hora: "5:30",  titulo: "Desayuno",  tipo: "comida" },
  { id: "merienda", hora: "9:15",  titulo: "Merienda (fría)", tipo: "comida" },
  { id: "almuerzo", hora: "15:00", titulo: "Almuerzo",  tipo: "comida" },
  { id: "gym",      hora: "18:00", titulo: "Gym",       tipo: "gym" },
  { id: "cena",     hora: "20:00", titulo: "Cena",      tipo: "comida" },
  { id: "prep",     hora: "20:45", titulo: "Merienda de mañana lista + bolsas a la nevera", tipo: "habito" },
];

// ---------------- RUTINA (torso / pierna, 4 días) ----------------
// dia: 0=domingo ... 6=sábado. descanso en segundos.
const RUTINA = {
  TA: { nombre: "Torso A", dia: 1, ejercicios: [
    { id: "press_pecho_maq", n: "Press de pecho en máquina, agarre neutro", s: 3, r: [6, 10], d: 150,
      alt: ["Press de pecho en Smith con muñequera rígida", "Aperturas en máquina (pec deck)"] },
    { id: "jalon_neutro", n: "Jalón al pecho, agarre neutro, con correas", s: 3, r: [8, 12], d: 150,
      alt: ["Jalón a una mano en polea con correa", "Pullover en polea con cuerda"] },
    { id: "press_incl_maq", n: "Press inclinado en máquina", s: 2, r: [8, 12], d: 120,
      alt: ["Aperturas inclinadas en polea con tobilleras", "Press inclinado en Smith con muñequera"] },
    { id: "remo_apoyo", n: "Remo en máquina con apoyo en el pecho, agarre neutro", s: 3, r: [8, 12], d: 120,
      alt: ["Remo en polea baja con correas", "Remo a una mano en máquina con correa"] },
    { id: "lat_polea", n: "Elevaciones laterales en polea con tobillera", s: 3, r: [12, 20], d: 75,
      alt: ["Elevaciones laterales en máquina (apoyo en el brazo)"] },
    { id: "triceps_cuerda", n: "Tríceps en polea con cuerda", s: 2, r: [10, 15], d: 75,
      alt: ["Extensión de tríceps en máquina", "Tríceps en polea con tobillera (sin agarre)"] },
    { id: "curl_martillo_cuerda", n: "Curl martillo en polea con cuerda", s: 2, r: [10, 15], d: 75,
      alt: ["Curl en máquina predicador", "Curl en polea con tobillera (sin agarre)"] },
  ]},
  PA: { nombre: "Pierna A", dia: 2, ejercicios: [
    { id: "hack", n: "Sentadilla hack (o prensa)", s: 3, r: [6, 10], d: 180,
      alt: ["Prensa de piernas", "Sentadilla en Smith"] },
    { id: "rdl_mancuernas", n: "Peso muerto rumano con mancuernas y correas", s: 3, r: [8, 10], d: 150,
      alt: ["Peso muerto rumano en Smith con correas", "Extensión de espalda a 45° con disco al pecho"] },
    { id: "ext_cuad", n: "Extensión de cuádriceps", s: 2, r: [10, 15], d: 90,
      alt: ["Prensa a una pierna"] },
    { id: "femoral_sentado", n: "Curl femoral sentado", s: 3, r: [10, 15], d: 90,
      alt: ["Curl femoral acostado"] },
    { id: "gemelos_maq", n: "Gemelos en máquina", s: 3, r: [10, 15], d: 75,
      alt: ["Gemelos en la prensa"] },
    { id: "crunch_maq", n: "Crunch en máquina", s: 3, r: [10, 15], d: 75,
      alt: ["Crunch inverso en banco", "Crunch en el suelo con disco en el pecho"] },
  ]},
  TB: { nombre: "Torso B", dia: 4, ejercicios: [
    { id: "press_hombro_maq", n: "Press de hombro en máquina, agarre neutro", s: 3, r: [6, 10], d: 150,
      alt: ["Press de hombro en Smith con muñequera rígida", "Elevaciones laterales extra en máquina"] },
    { id: "remo_polea_baja", n: "Remo en polea baja sentado, agarre neutro, con correas", s: 3, r: [8, 12], d: 150,
      alt: ["Remo en máquina con apoyo en el pecho", "Remo a una mano en máquina con correa"] },
    { id: "press_pecho_b", n: "Press de pecho inclinado o plano en máquina", s: 3, r: [8, 12], d: 120,
      alt: ["Aperturas en máquina (pec deck)", "Press en Smith con muñequera"] },
    { id: "pullover_polea", n: "Jalón o pullover en polea (otra variante)", s: 2, r: [10, 15], d: 90,
      alt: ["Jalón a una mano en polea con correa"] },
    { id: "pec_deck", n: "Aperturas en máquina (pec deck)", s: 2, r: [12, 15], d: 75,
      alt: ["Cruce de poleas con tobilleras"] },
    { id: "lat_maq", n: "Elevaciones laterales en máquina", s: 2, r: [12, 20], d: 75,
      alt: ["Elevaciones laterales en polea con tobillera"] },
    { id: "curl_maq", n: "Curl de bíceps en máquina", s: 2, r: [10, 15], d: 75,
      alt: ["Curl en polea con tobillera (sin agarre)"] },
    { id: "triceps_maq", n: "Tríceps en máquina (fondos sentado)", s: 2, r: [10, 15], d: 75,
      alt: ["Tríceps en polea con cuerda", "Tríceps en polea con tobillera"] },
  ]},
  PB: { nombre: "Pierna B", dia: 6, ejercicios: [
    { id: "prensa", n: "Prensa de piernas", s: 3, r: [8, 12], d: 180,
      alt: ["Sentadilla hack", "Sentadilla en Smith"] },
    { id: "hip_thrust", n: "Hip thrust en máquina o Smith", s: 3, r: [8, 12], d: 150,
      alt: ["Patada de glúteo en polea con tobillera", "Puente de glúteo con disco"] },
    { id: "bulgara_smith", n: "Zancada búlgara en Smith", s: 2, r: [8, 12], d: 120, porPierna: true,
      alt: ["Prensa a una pierna", "Zancada búlgara sin peso en las manos"] },
    { id: "femoral_acostado", n: "Curl femoral acostado", s: 3, r: [10, 15], d: 90,
      alt: ["Curl femoral sentado"] },
    { id: "gemelos_sentado", n: "Gemelos sentado", s: 3, r: [12, 20], d: 75,
      alt: ["Gemelos en máquina de pie", "Gemelos en la prensa"] },
    { id: "elev_piernas", n: "Elevación de piernas en silla romana (apoyo de antebrazos)", s: 3, r: [10, 15], d: 75,
      alt: ["Crunch inverso en banco"] },
  ]},
};

// ---------------- MENÚ DEL MES ----------------
// Cada semana se come LO MISMO los 7 días (menos ollas). La semana siguiente cambian las recetas.
// items: [alimento, cantidad, kcal, proteína g]
const DESAYUNO = { nombre: "Huevos revueltos con pan y café con leche", hora: "5:30", items: [
  ["Huevos revueltos con aceite en spray", "3 huevos", 215, 19],
  ["Pan de molde tostado", "3 rebanadas", 210, 9],
  ["Guineo", "1", 105, 1],
  ["Café con leche descremada, endulzado con Splenda o stevia (0 kcal)", "1 taza de leche (8 oz)", 85, 8],
]};
const MERIENDA_ATUN = { nombre: "Sándwich de atún + batido de whey", hora: "9:15", items: [
  ["Pan de molde", "2 rebanadas", 140, 6],
  ["Atún en agua, escurrido", "1 lata de 5 oz", 120, 26],
  ["Mayonesa light", "1 cucharada", 55, 0],
  ["Whey sabor chocolate o vainilla (ya viene dulce) con agua fría", "1 cacito", 120, 24],
  ["Guineo", "1", 105, 1],
]};
const MERIENDA_SARDINA = { nombre: "Sándwich de sardinas + batido de whey", hora: "9:15", items: [
  ["Pan de molde", "2 rebanadas", 140, 6],
  ["Sardinas en salsa de tomate, con limón y cebolla", "1 lata de 3,75 oz", 170, 20],
  ["Whey sabor chocolate o vainilla (ya viene dulce) con agua fría", "1 cacito", 120, 24],
  ["Guineo", "1", 105, 1],
]};

const MENU = {
  mes: 1,
  titulo: "Mes 1",
  desde: "2026-12-07",
  proximoCambio: "inicios de enero 2027",
  semanas: [
    { nombre: "Semana 1: pollo al mojo y cerdo encebollado",
      comidas: [
        DESAYUNO, MERIENDA_ATUN,
        { nombre: "Pechuga al mojo con arroz, frijoles y maduro", hora: "15:00", items: [
          ["Pechuga de pollo a la plancha, adobada con mojo", "1 bolsa de 7 oz cruda", 240, 45],
          ["Arroz blanco", "1½ taza cocido (½ taza crudo)", 310, 6],
          ["Frijoles negros de lata", "½ taza", 115, 8],
          ["Plátano maduro en la freidora de aire", "½ maduro", 110, 1],
          ["Ensalada de repollo y zanahoria con limón", "1 plato", 30, 1],
        ]},
        { nombre: "Cerdo encebollado con papa y vegetales", hora: "20:00", items: [
          ["Bistec de lomo de cerdo a la plancha con cebolla", "1 bolsa de 7 oz cruda", 280, 42],
          ["Papa al microondas", "1 grande", 280, 7],
          ["Vegetales mixtos congelados", "1 taza", 50, 2],
          ["Aceite", "1 cucharadita", 40, 0],
        ]},
      ],
      cocina: [
        "Almuerzo (15 min): maduro a la freidora de aire 12 min a 400 °F. Pechuga a la plancha 5–6 min por lado. El arroz lo deja hecho la arrocera; los frijoles se calientan 1 min en el microondas.",
        "Cena (12 min): bistec y cebolla a la plancha 4 min por lado. Mientras, la papa pinchada 8 min al microondas y los vegetales 4 min.",
      ]},
    { nombre: "Semana 2: arroz con pollo y tortilla de papa",
      comidas: [
        DESAYUNO, MERIENDA_SARDINA,
        { nombre: "Arroz con pollo con maduro", hora: "15:00", items: [
          ["Pechuga de pollo en cubos", "1 bolsa de 7 oz cruda", 240, 45],
          ["Arroz amarillo (con sazón con achiote)", "½ taza crudo (1½ taza cocido)", 310, 6],
          ["Chícharos y zanahoria congelados", "½ taza", 60, 4],
          ["Aceite", "1 cucharadita", 40, 0],
          ["Plátano maduro en la freidora de aire", "½ maduro", 110, 1],
          ["Ensalada de repollo y zanahoria con limón", "1 plato", 30, 1],
        ]},
        { nombre: "Tortilla de papa con pan", hora: "20:00", items: [
          ["Huevos", "5 huevos", 360, 30],
          ["Papa en cubos", "1 mediana", 160, 4],
          ["Aceite", "1 cucharadita", 40, 0],
          ["Pan de molde", "2 rebanadas", 140, 6],
          ["Ensalada de repollo y zanahoria", "1 plato", 15, 1],
        ]},
      ],
      cocina: [
        "Almuerzo (25 min, 1 sola olla): sofríe los cubos de pollo con el aceite y el sazón, echa el arroz, 1 taza de agua y los chícharos. Tapa a fuego bajo 18 min. El maduro va a la freidora mientras tanto.",
        "Cena (15 min): papa en cubos 5 min al microondas, luego a la sartén con los 5 huevos batidos, 8–10 min.",
      ]},
    { nombre: "Semana 3: fricasé de pollo y cerdo al mojo con boniato",
      comidas: [
        DESAYUNO, MERIENDA_ATUN,
        { nombre: "Fricasé de pollo con papa, arroz y frijoles", hora: "15:00", items: [
          ["Pechuga en trozos guisada en salsa de tomate", "1 bolsa de 7 oz cruda", 240, 45],
          ["Papa en trozos (en el guiso)", "1 mediana", 160, 4],
          ["Salsa de tomate + cebolla y ajo", "¼ taza", 25, 1],
          ["Aceite", "1 cucharadita", 40, 0],
          ["Arroz blanco", "1 taza cocido (⅓ taza crudo)", 205, 4],
          ["Frijoles negros de lata", "½ taza", 115, 8],
        ]},
        { nombre: "Cerdo al mojo con boniato y vegetales", hora: "20:00", items: [
          ["Bistec de lomo de cerdo al mojo a la plancha", "1 bolsa de 7 oz cruda", 280, 42],
          ["Boniato al microondas", "1 grande", 250, 4],
          ["Vegetales mixtos congelados", "1 taza", 50, 2],
          ["Aceite", "1 cucharadita", 40, 0],
        ]},
      ],
      cocina: [
        "Almuerzo (25 min, 1 sola olla): sofríe cebolla y ajo, añade el pollo, la papa, la salsa de tomate y ½ taza de agua. Tapa 20 min a fuego medio. El arroz lo deja hecho la arrocera.",
        "Cena (12 min): bistec a la plancha 4 min por lado. El boniato pinchado 8–10 min al microondas y los vegetales 4 min.",
      ]},
    { nombre: "Semana 4: pollo en salsa criolla y pechuga empanizada",
      comidas: [
        DESAYUNO, MERIENDA_SARDINA,
        { nombre: "Pollo en salsa criolla con arroz, frijoles y maduro", hora: "15:00", items: [
          ["Pechuga en salsa criolla (tomate, cebolla y ají)", "1 bolsa de 7 oz cruda", 280, 46],
          ["Aceite", "1 cucharadita", 40, 0],
          ["Arroz blanco", "1½ taza cocido (½ taza crudo)", 310, 6],
          ["Frijoles negros de lata", "½ taza", 115, 8],
          ["Plátano maduro en la freidora de aire", "½ maduro", 110, 1],
        ]},
        { nombre: "Pechuga empanizada al horno con papa y vegetales", hora: "20:00", items: [
          ["Pechuga empanizada (pan rallado) al horno o freidora de aire", "1 bolsa de 7 oz cruda", 280, 46],
          ["Papa al microondas", "1 grande", 280, 7],
          ["Vegetales mixtos congelados", "1 taza", 50, 2],
        ]},
      ],
      cocina: [
        "Almuerzo (20 min, 1 sartén): sofríe el tomate, la cebolla y el ají con el aceite, añade la pechuga en tiras y tapa 12 min. El arroz lo deja hecho la arrocera.",
        "Cena (20 min): pasa la pechuga por pan rallado y a la freidora de aire 12–14 min a 400 °F. La papa 8 min al microondas y los vegetales 4 min.",
      ]},
  ],
  nota: "Res una vez al mes: el domingo que quieras, cambia la cena por picadillo con 7 oz de carne molida 93/7 (300 kcal, 42 g de proteína). El domingo también puedes hacer tu comida libre, mejor hecha en casa.",
  intercambios: [
    { grupo: "Proteína (40–50 g)", opciones: ["1 bolsa de 7 oz de pechuga", "1 bolsa de 7 oz de lomo de cerdo", "2 latas de atún en agua (5 oz)", "2 latas de sardinas", "6 huevos (36 g, más calorías)"] },
    { grupo: "Carbohidrato (~300 kcal)", opciones: ["1½ taza de arroz cocido", "1 papa grande", "1 boniato grande", "4 rebanadas de pan", "1 maduro entero + ½ taza de arroz"] },
    { grupo: "Fruta (~100 kcal)", opciones: ["1 guineo", "1 manzana grande", "1 naranja grande", "1 taza de piña"] },
    { grupo: "Grasa (~40–50 kcal)", opciones: ["1 cucharadita de aceite", "1 cucharada de mayonesa light", "¼ de aguacate pequeño"] },
    { grupo: "Endulzar", opciones: ["Splenda o stevia: 0 kcal", "Si usas azúcar: 1 cucharadita = 16 kcal (máximo 2 al día)"] },
  ],
};

// ---------------- COMPRAS: una lista por semana (Presidente) ----------------
// [producto, cantidad exacta, para qué, precio aprox.]
const BASE_SEMANA = [
  ["Huevos", "1 cartón de 30", "21 para los desayunos", "$7–9"],
  ["Pan de molde", "2 paquetes (~20 rebanadas c/u)", "Desayunos y meriendas (35 rebanadas)", "$5–6"],
  ["Guineos", "14", "1 en el desayuno y 1 en la merienda", "$3"],
  ["Leche descremada", "½ galón", "Café con leche (1 taza al día)", "$2,50–3"],
  ["Limones y ajo", "4 limones, 1 cabeza de ajo", "Adobos y aliño", "$2"],
];
const COMPRAS = {
  tienda: "Presidente (carne al peso, paquetes pequeños)",
  semanas: [
    { costo: "$60–70", items: [
      ["Pechuga de pollo sin hueso ni piel", "3,25 lb", "7 bolsas de 7 oz (almuerzos)", "$8–10"],
      ["Lomo de cerdo sin hueso (pide bistecs finos)", "3,25 lb", "7 bolsas de 7 oz (cenas)", "$8–9"],
      ["Atún en agua (5 oz)", "7 latas", "Meriendas", "$7"],
      ["Arroz blanco", "1 bolsa de 2 lb", "Almuerzos", "$2–2,50"],
      ["Frijoles negros de lata (15,5 oz)", "2 latas", "Almuerzos", "$2"],
      ["Plátanos maduros", "4", "½ por almuerzo", "$2,50"],
      ["Papas", "7 grandes", "Cenas", "$4"],
      ["Vegetales mixtos congelados", "2 bolsas de 16 oz", "Cenas", "$4"],
      ["Cebollas", "3", "Encebollado", "$1,50"],
      ["Repollo pequeño y zanahoria", "1 repollo, 1 lb de zanahoria", "Ensalada del almuerzo", "$3"],
      ...BASE_SEMANA,
    ]},
    { costo: "$55–65", items: [
      ["Pechuga de pollo sin hueso ni piel", "3,25 lb", "7 bolsas de 7 oz (almuerzos)", "$8–10"],
      ["Huevos (extra para las tortillas)", "1 cartón de 30 más (2 en total)", "35 para las tortillas", "$7–9"],
      ["Sardinas en salsa de tomate", "7 latas", "Meriendas", "$7–9"],
      ["Arroz blanco", "1 bolsa de 2 lb", "Arroz con pollo", "$2–2,50"],
      ["Sazón con achiote", "1 cajita", "Arroz con pollo", "$1,50"],
      ["Chícharos y zanahoria congelados", "1 bolsa de 16 oz", "Arroz con pollo", "$1,50"],
      ["Plátanos maduros", "4", "½ por almuerzo", "$2,50"],
      ["Papas", "7 medianas", "Tortillas", "$3"],
      ["Pan de molde (extra para la cena)", "1 paquete más (3 en total)", "14 rebanadas para las cenas", "$2,50"],
      ["Cebolla", "1", "Tortilla", "$0,50"],
      ["Repollo pequeño y zanahoria", "1 repollo, 1 lb de zanahoria", "Ensaladas", "$3"],
      ...BASE_SEMANA,
    ]},
    { costo: "$60–70", items: [
      ["Pechuga de pollo sin hueso ni piel", "3,25 lb", "7 bolsas de 7 oz (almuerzos)", "$8–10"],
      ["Lomo de cerdo sin hueso (pide bistecs finos)", "3,25 lb", "7 bolsas de 7 oz (cenas)", "$8–9"],
      ["Atún en agua (5 oz)", "7 latas", "Meriendas", "$7"],
      ["Arroz blanco", "1 bolsa de 2 lb", "Almuerzos", "$2–2,50"],
      ["Frijoles negros de lata (15,5 oz)", "2 latas", "Almuerzos", "$2"],
      ["Papas", "7 medianas", "Fricasé", "$3"],
      ["Salsa de tomate (8 oz)", "2 latas", "Fricasé", "$2"],
      ["Boniatos", "7 grandes", "Cenas", "$6–7"],
      ["Vegetales mixtos congelados", "2 bolsas de 16 oz", "Cenas", "$4"],
      ["Cebollas", "2", "Fricasé", "$1"],
      ...BASE_SEMANA,
    ]},
    { costo: "$60–70", items: [
      ["Pechuga de pollo sin hueso ni piel", "6,25 lb", "14 bolsas de 7 oz (almuerzos y cenas)", "$15–19"],
      ["Sardinas en salsa de tomate", "7 latas", "Meriendas", "$7–9"],
      ["Arroz blanco", "1 bolsa de 2 lb", "Almuerzos", "$2–2,50"],
      ["Frijoles negros de lata (15,5 oz)", "2 latas", "Almuerzos", "$2"],
      ["Plátanos maduros", "4", "½ por almuerzo", "$2,50"],
      ["Tomates, cebollas y 1 ají", "4 tomates, 3 cebollas, 1 ají", "Salsa criolla", "$4"],
      ["Pan rallado", "1 lata pequeña", "Empanizado", "$2"],
      ["Papas", "7 grandes", "Cenas", "$4"],
      ["Vegetales mixtos congelados", "2 bolsas de 16 oz", "Cenas", "$4"],
      ...BASE_SEMANA,
    ]},
  ],
  deVezEnCuando: [
    ["Whey sabor chocolate o vainilla 5 lb + creatina monohidratada 500 g", "Whey ~10 semanas, creatina ~4 meses", "$70–95"],
    ["Despensa: mojo, adobo, comino, aceite en spray, aceite, mayonesa light, Splenda o stevia", "Cuando se acabe", "$15–18"],
  ],
};

// ---------------- DOMINGO: PREPARACIÓN (40 min), por semana ----------------
const DOMINGO = [
  [
    "Pesa y embolsa la carne: 7 bolsas de pechuga con mojo y 7 de cerdo con adobo y cebolla, de 7 oz crudas cada una.",
    "Aplana las bolsas y congélalas, menos las 2 del lunes (pásalas a la nevera).",
    "Ralla el repollo y la zanahoria (aguanta 3–4 días cerrado).",
    "Haz la merienda del lunes y deja el cacito de whey en el shaker seco.",
  ],
  [
    "Corta la pechuga en cubos y haz 7 bolsas de 7 oz con un poco de sazón y ajo.",
    "Aplana las bolsas y congélalas, menos la del lunes (pásala a la nevera).",
    "Ralla el repollo y la zanahoria (aguanta 3–4 días cerrado).",
    "Haz la merienda del lunes y deja el cacito de whey en el shaker seco.",
  ],
  [
    "Corta la pechuga en trozos y haz 7 bolsas de 7 oz con ajo y comino. Haz 7 bolsas de cerdo de 7 oz con mojo.",
    "Aplana las bolsas y congélalas, menos las 2 del lunes (pásalas a la nevera).",
    "Pica la cebolla para el fricasé de la semana y guárdala en un recipiente cerrado.",
    "Haz la merienda del lunes y deja el cacito de whey en el shaker seco.",
  ],
  [
    "Haz 14 bolsas de pechuga de 7 oz: 7 en tiras para la salsa criolla (almuerzo) y 7 enteras para empanizar (cena).",
    "Aplana las bolsas y congélalas, menos las 2 del lunes (pásalas a la nevera).",
    "Pica el tomate, la cebolla y el ají de la salsa criolla (aguanta 4 días en la nevera).",
    "Haz la merienda del lunes y deja el cacito de whey en el shaker seco.",
  ],
];

// ---------------- APRENDE (consejos basados en evidencia) ----------------
const TIPS = [
  { t: "Proteína: lo que manda es el total del día", d: "1,6–2,2 g por kg al día maximiza el músculo. Repartirla en 4 comidas de 40–60 g funciona igual de bien.", f: "Morton et al. 2018 (metaanálisis); ISSN 2017" },
  { t: "Mira el promedio semanal, no el peso del día", d: "El peso cambia 1–3 lb de un día a otro por agua, sal y comida. La tendencia de la semana es la que cuenta.", f: "Consenso práctico; Helms et al. 2014" },
  { t: "Ritmo ideal: 0,5–1 % del peso por semana", d: "Bajar más rápido aumenta la pérdida de músculo y fuerza. Lento y constante gana.", f: "Helms et al. 2014 (revisión); Garthe et al. 2011" },
  { t: "Dormir poco te hace perder músculo", d: "En déficit, dormir 5,5 h en vez de 8,5 h hizo que gran parte del peso perdido fuera músculo en vez de grasa. Mínimo 7 h.", f: "Nedeltcheva et al. 2010" },
  { t: "Creatina: 3–5 g todos los días", d: "Es el suplemento con más evidencia para fuerza y músculo. No hace falta fase de carga ni tomarla a una hora concreta.", f: "ISSN, posición sobre creatina (Kreider et al. 2017)" },
  { t: "No hace falta llegar al fallo", d: "Terminar las series a 1–2 repeticiones del fallo da casi el mismo músculo con menos fatiga. Perfecto con tu trabajo físico.", f: "Refalo et al. 2023 (metaanálisis)" },
  { t: "Progresión doble", d: "Cuando hagas el tope de reps en todas las series, sube el peso lo mínimo y vuelve al mínimo de reps. La app te lo avisa.", f: "Método estándar de entrenadores; Schoenfeld 2010" },
  { t: "Volumen: 10–20 series por músculo a la semana", d: "Más series dan más músculo hasta cierto punto. Empezamos bajo y subimos cada 4 semanas si te recuperas bien.", f: "Schoenfeld et al. 2017; Pelland et al. 2024" },
  { t: "Cada músculo 2 veces por semana", d: "Entrenar cada músculo dos veces a la semana da mejores resultados que una sola vez con el mismo volumen.", f: "Schoenfeld et al. 2016 (metaanálisis)" },
  { t: "No existe quemar grasa en una zona", d: "Hacer abdominales no quema la grasa del abdomen. La grasa baja de todo el cuerpo, y el abdomen bajo suele ser lo último.", f: "Vispute et al. 2011; Ramírez-Campillo et al. 2013" },
  { t: "Tu trabajo cuenta como cardio", d: "El movimiento diario (NEAT) es una gran parte del gasto. Por eso no añadimos cardio por ahora.", f: "Levine 2002; von Loeffelholz 2018" },
  { t: "Agua y sal si sudas mucho", d: "Con trabajo físico y calor necesitas 3,5–4,5 L. Perder un 2 % del peso en sudor ya baja el rendimiento.", f: "ACSM, posición sobre hidratación (Sawka et al. 2007)" },
  { t: "Cuidado con la cafeína por la tarde", d: "La cafeína mejora el rendimiento, pero tomada menos de 6 h antes de dormir empeora el sueño. Entrenas a las 18:00 y duermes a las 21:30: mejor sin pre-entreno.", f: "ISSN sobre cafeína (Guest et al. 2021); Drake et al. 2013" },
  { t: "El alcohol frena la recuperación", d: "Beber mucho después de entrenar reduce la síntesis de proteína muscular, aunque comas proteína.", f: "Parr et al. 2014" },
  { t: "Ser constante gana a ser perfecto", d: "Lo que más predice el resultado es cumplir el plan durante meses. Una comida libre no arruina nada; lo que importa es volver al plan.", f: "Dansinger et al. 2005; Gardner et al. 2018" },
  { t: "Mide la grasa con cinta: método de la Marina", d: "Cintura a la altura del ombligo, relajado, y cuello justo debajo de la nuez. Tiene un error de ±3–4 %, pero es muy útil para ver la tendencia.", f: "Hodgdon y Beckett 1984 (US Navy)" },
];

// Avisos de la muñeca
const MUNECA = {
  reglas: [
    "Muñeca recta y agarre neutro siempre.",
    "Usa correas en jalones, remos y peso muerto rumano para que la mano no cargue el peso.",
    "Evita por ahora: curl con barra, press banca con barra, fondos en paralelas, flexiones con la palma plana, sentadilla frontal y colgarte de la barra.",
    "Molestia hasta 3/10 vale si al día siguiente no está peor. Si pasa de 3, cambia el ejercicio.",
    "Consulta a un fisioterapeuta o terapeuta de mano antes de cargar pesado.",
  ],
};
