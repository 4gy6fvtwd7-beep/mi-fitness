// =====================================================================
//  DATOS DEL PLAN — este es el único archivo que hay que cambiar cada mes.
//  Para el menú nuevo: edita MENU (y COMPRAS / DOMINGO si cambian) y sube
//  APP_VERSION para que el teléfono descargue la versión nueva.
// =====================================================================

const APP_VERSION = "1.7.0";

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
  { id: "prep",     hora: "20:30", titulo: "Preparar lo de mañana", tipo: "habito" },
];

// ---------------- RUTINA (torso / pierna, 4 días) ----------------
// dia: 0=domingo ... 6=sábado. descanso en segundos.
// Gramos de arroz crudo de la cena con las calorías del plan (la app lo ajusta si cambias las calorías).
const ARROZ_BASE = 125;

const MUSCULO = {
  press_pecho_maq: "Pecho", press_incl_maq: "Pecho", press_pecho_b: "Pecho", pec_deck: "Pecho",
  jalon_neutro: "Espalda", remo_apoyo: "Espalda", remo_polea_baja: "Espalda", pullover_polea: "Espalda",
  lat_polea: "Hombro", lat_maq: "Hombro", press_hombro_maq: "Hombro",
  triceps_cuerda: "Tríceps", triceps_maq: "Tríceps", curl_martillo_cuerda: "Bíceps", curl_manc: "Bíceps",
  hack: "Cuádriceps", ext_cuad: "Cuádriceps", prensa: "Cuádriceps", bulgara_smith: "Cuádriceps",
  rdl_mancuernas: "Femoral", femoral_sentado: "Femoral", femoral_acostado: "Femoral", hip_thrust: "Glúteo",
  gemelos_maq: "Gemelos", gemelos_sentado: "Gemelos", crunch_maq: "Abdomen", elev_piernas: "Abdomen",
};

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
      alt: ["Curl de bíceps con mancuernas", "Curl martillo con mancuernas", "Curl en máquina predicador", "Curl en polea con tobillera (sin agarre)"] },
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
    { id: "curl_manc", n: "Curl de bíceps con mancuernas (sentado, muñeca recta)", s: 2, r: [10, 15], d: 75,
      alt: ["Curl martillo con mancuernas (si molesta la muñeca)", "Curl de bíceps en máquina", "Curl en polea con tobillera (sin agarre)"] },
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
// Solo alimentos sencillos, en gramos. Cada semana se come LO MISMO los 7 días.
// Valores por porción calculados con USDA FoodData Central (aprox., ±10 % según la marca).
// items: [alimento, cantidad, kcal, proteína g]
const A = {
  huevosDuros: ["Huevos duros", "3 huevos grandes", 216, 19],
  panDesayuno: ["Pan Nature's Own 100% integral", "3 rebanadas (78 g)", 180, 9],
  guineo: ["Guineo", "1 mediano (≈120 g)", 105, 1],
  cafe: ["Café con leche descremada, con Splenda o stevia", "240 ml de leche (1 taza)", 83, 8],
  panMerienda: ["Pan Nature's Own 100% integral", "2 rebanadas (52 g)", 120, 6],
  atun: ["Atún en agua, escurrido", "1 lata de 5 oz (≈110 g)", 100, 22],
  mayo: ["Mayonesa light", "15 g (1 cucharada)", 50, 0],
  sardinas: ["Sardinas en salsa de tomate", "1 lata de 3,75 oz (≈100 g)", 185, 21],
  whey: ["Whey de chocolate o vainilla, con agua fría", "30 g (1 cacito)", 120, 24],
  pechuga: ["Pechuga de pollo a la plancha con aceite en spray (peso crudo)", "200 g", 240, 45],
  cerdo: ["Lomo de cerdo a la plancha con aceite en spray (peso crudo)", "200 g", 270, 43],
  arroz: ["Arroz blanco (peso crudo)", "125 g crudo (≈375 g cocido)", 456, 9],
  frijoles: ["Frijoles negros de lata, escurridos", "120 g", 110, 7],
  vegAlm: ["Vegetales California congelados (brócoli, coliflor, zanahoria), al microondas", "100 g", 30, 2],
  tomate: ["Tomate crudo, con limón", "100 g (1 tomate mediano)", 18, 1],
  pico: ["Pico de gallo: tomate + cebolla + cilantro + limón", "100 g de tomate + 20 g de cebolla + 5 g de cilantro + jugo de ½ limón", 31, 1],
  mostaza: ["Mostaza amarilla y salsa picante (sobre el cerdo)", "10 g de mostaza (2 cucharaditas) + picante a gusto", 7, 0],
  oliva5: ["Aceite de oliva en crudo (sobre el tomate y los vegetales)", "5 g (1 cucharadita)", 44, 0],
  oliva10: ["Aceite de oliva en crudo (sobre los vegetales)", "10 g (2 cucharaditas)", 88, 0],
  papa: ["Papa (peso crudo)", "350 g", 270, 7],
  boniato: ["Boniato (peso crudo)", "350 g", 300, 6],
  vegetales: ["Vegetales California congelados (brócoli, coliflor, zanahoria), al microondas", "150 g", 45, 3],
};
const DES = { nombre: "Desayuno", hora: "5:30", items: [A.huevosDuros, A.panDesayuno, A.guineo, A.cafe] };
const MER_ATUN = { nombre: "Merienda: sándwich de atún + whey", hora: "9:15", items: [A.panMerienda, A.atun, A.mayo, A.whey] };
const MER_SARD = { nombre: "Merienda: sándwich de sardinas + whey", hora: "9:15", items: [A.panMerienda, A.sardinas, A.whey] };
// sabor = true: pico de gallo en el almuerzo y mostaza + salsa picante en la cena (semanas 2–4)
function semana(nombre, carbCena, merienda, sabor = false) {
  return { nombre, carbCena, merienda, sabor,
    comidas: [
      DES,
      merienda === "atun" ? MER_ATUN : MER_SARD,
      { nombre: `Almuerzo: pechuga, ${carbCena}, vegetales y ${sabor ? "pico de gallo" : "tomate"}`, hora: "15:00", items: [A.pechuga, A[carbCena], A.vegAlm, sabor ? A.pico : A.tomate, A.oliva5, A.guineo] },
      { nombre: `Cena: cerdo${sabor ? " con mostaza" : ""}, arroz, frijoles y vegetales`, hora: "20:00", items: [A.cerdo, A.arroz, A.frijoles, A.vegetales, A.oliva10, ...(sabor ? [A.mostaza] : [])] },
    ] };
}
const MENU = {
  mes: 1,
  titulo: "Mes 1",
  inicio: "2026-12-07",     // lunes en que empieza este menú (cámbialo con cada menú nuevo)
  desde: "2026-12-07",
  proximoCambio: "inicios de enero 2027",
  semanas: [
    semana("Semana 1: almuerzo con papa, merienda de atún", "papa", "atun"),
    semana("Semana 2: almuerzo con papa y pico de gallo, merienda de sardinas", "papa", "sardinas", true),
    semana("Semana 3: almuerzo con boniato y pico de gallo, merienda de atún", "boniato", "atun", true),
    semana("Semana 4: almuerzo con boniato y pico de gallo, merienda de sardinas", "boniato", "sardinas", true),
  ],
  nota: "Res una vez al mes: un domingo, cambia el cerdo de la cena por 200 g de carne molida de res 93/7 (300 kcal, 42 g de proteína). Ese día también puedes hacer tu comida libre.",
  porQue: [
    ["Calorías: unas 2.670–2.740 al día", "Tu gasto estimado es de ~3.350 kcal (fórmula Mifflin-St Jeor por tu trabajo físico y las pesas). Un déficit del ~20 % baja grasa sin perder músculo.", "Helms et al. 2014; ISSN 2017"],
    ["Proteína: unos 200 g al día", "Entre 1,6 y 2,2 g por kg protege y construye músculo en déficit. Cada comida trae 35–60 g, por encima de los ~0,4 g/kg por comida recomendados.", "Morton et al. 2018; Schoenfeld y Aragon 2018; ISSN 2017"],
    ["Grasa: unos 60–65 g al día (≈20–22 %)", "El mínimo recomendado para hormonas y salud es el 20 % de las calorías. Viene sobre todo de los huevos, el cerdo, el pescado y el aceite de oliva en crudo (grasa insaturada, la más recomendada).", "ACSM, Academia de Nutrición y Dietistas de Canadá (Thomas et al. 2016)"],
    ["Carbohidratos: unos 320 g al día", "Tu trabajo es físico y entrenas pesado: los carbohidratos (arroz, papa, boniato, pan, guineo) son tu combustible y mejoran el rendimiento.", "ACSM 2016; Escobar et al. 2016"],
    ["Fibra: unos 30 g al día", "Frijoles, vegetales, papa o boniato y guineos dan la fibra recomendada para la saciedad y la digestión.", "Institute of Medicine; Reynolds et al. 2019 (Lancet)"],
    ["Endulzantes sin calorías", "Splenda y stevia están aprobados por la FDA. Cambiar azúcar por endulzante ayuda un poco a controlar el peso. La OMS (2023) no los recomienda como estrategia principal, así que úsalos con moderación (café y leche).", "Rogers et al. 2016; Laviada-Molina et al. 2020; OMS 2023"],
    ["Vegetales en el almuerzo y la cena", "100 g de vegetales y 1 tomate al mediodía y 150 g de vegetales en la cena: unas 3 porciones al día más la fruta. Más fibra, vitaminas y saciedad con muy pocas calorías.", "OMS; Aune et al. 2017; Reynolds et al. 2019"],
    ["Aceite en spray para cocinar", "El spray marca \"0 kcal\" porque una ráfaga de 1/3 de segundo tiene menos de 5 kcal. Usado así, apenas suma. Si echas mucho rato, sí suma.", "Etiquetado FDA (21 CFR 101.9)"],
    ["Comida hecha el día antes", "El almuerzo se cocina la noche anterior y se come en menos de 24 h: muy por debajo de los 3–4 días que aguantan la carne y la papa cocinadas en la nevera. El arroz se cocina y se come esa misma noche. Los huevos duros aguantan 7 días.", "USDA, tabla de conservación en frío"],
  ],
  intercambios: [
    { grupo: "Proteína (≈45 g)", opciones: ["200 g crudos de pechuga", "200 g crudos de lomo de cerdo", "2 latas de atún en agua", "2 latas de sardinas"] },
    { grupo: "Vegetales (casi sin calorías)", opciones: ["150 g de vegetales California congelados", "150 g de brócoli congelado", "150 g de habichuelas (judías verdes) congeladas", "Repollo, lechuga, tomate o pepino"] },
    { grupo: "Carbohidrato (≈300 kcal)", opciones: ["100 g de arroz crudo", "350 g de papa cruda", "350 g de boniato crudo", "4 rebanadas de pan"] },
    { grupo: "Fruta (≈100 kcal)", opciones: ["1 guineo", "1 manzana grande", "1 naranja grande"] },
  ],
};

// ---------------- PREPARACIÓN (sin recetas: qué hacer y en cuántas porciones) ----------------
// {P} = la proteína de la semana, {C} = papa o boniato, {M} = merienda
const PREP = {
  domingo: [
    "Reparte la carne cruda en 14 bolsitas de 200 g: 7 de pechuga (escribe \"P\") y 7 de cerdo (escribe \"C\").",
    "1 P la cocinas esta noche, junto con la {C}: son el almuerzo del lunes.",
    "2 bolsitas a la nevera, crudas y sin congelar: 1 C (cena del lunes) y 1 P (almuerzo del martes).",
    "Las otras 11 al congelador: 5 P y 6 C.",
    "Arroz: pesa 7 porciones de {ARROZ} g crudo (≈{ARROZC} g cocido) y guárdalas en 7 bolsitas zip o taperitos, en la despensa. Cada noche vacías una en la olla sin pesar nada.",
    "Cena de hoy: el cerdo que pasaste a la nevera el sábado (es el último de la semana pasada). Esta primera semana no tienes, así que cena otra cosa.",
    "Esta noche hierve 9 huevos: los desayunos de lunes, martes y miércoles. El miércoles por la noche hierves otros 12 (jueves a domingo). Guárdalos con cáscara en la nevera.",
    "Después haz los pasos 2 a 4 de \"Cada noche\" (tu cena, el táper y la merienda del lunes). Hoy no sacas nada del congelador. Esta primera semana, como cenas otra cosa, cocina solo la pechuga y la {C} del táper.",
  ],
  // Cada noche: [título, [pasos]]
  noche: [
    ["1. Del congelador a la nevera", [
      "1 bolsita de cerdo (C) → tu cena de mañana.",
      "1 bolsita de pechuga (P) → tu almuerzo de pasado mañana.",
      "El sábado saca solo 1 C (la cena del domingo).",
    ]],
    ["2. Pon a cocinar (todo a la vez, ~20 min)", [
      "Olla: 1 porción de arroz del domingo ({ARROZ} g crudo) → tu cena.",
      "Sartén con aceite en spray: la bolsita de cerdo de la nevera (200 g) → tu cena.",
      "En la misma sartén: la bolsita de pechuga de la nevera (200 g) → almuerzo de mañana.",
      "Microondas: 350 g de {C} → almuerzo de mañana.",
      "Microondas: 250 g de vegetales California → 150 g para tu cena y 100 g para mañana.",
      "Solo domingo y miércoles: hierve los huevos (domingo 9, miércoles 12).",
    ]],
    ["3. Sirve tu cena", [
      "El cerdo + el arroz + los 150 g de vegetales.",
      "120 g de frijoles de lata, escurridos y enjuagados (media lata; la otra mitad, tapada en la nevera para mañana).",
      "Por encima: 10 g de aceite de oliva (2 cucharaditas).",
      "{MOSTAZA}",
    ]],
    ["4. Deja listo lo de mañana", [
      "Táper del almuerzo: la pechuga + la {C} + 100 g de vegetales.",
      "{TOMATE}",
      "Junto al táper: 1 guineo.",
      "Merienda: sándwich con 2 rebanadas de pan + {MERIENDA}, envuelto.",
      "Shaker: 30 g de whey, seco. El agua se la echas a las 9:15.",
    ]],
  ],
  manana: "Por la mañana no cocinas: 3 huevos duros, 3 rebanadas de pan, 1 guineo y café con 240 ml de leche y Splenda o stevia.",
  almuerzo: "A las 15:00: calienta el táper 2 minutos. El tomate (o el pico de gallo) va frío, con los 5 g de aceite de oliva por encima. De postre, el guineo.",
  sabor: [
    ["Para la pechuga y el cerdo", "Ajo en polvo, cebolla en polvo, comino, orégano, pimentón (paprika), pimienta, adobo, sazón, mojo criollo de botella, jugo de limón o de naranja agria. Déjalos en la bolsa desde el domingo: se marinan solos."],
    ["Para el arroz", "Cocínalo con 1 cubito de caldo de pollo o 1 sobre de sazón en el agua, o con ajo y una hoja de laurel."],
    ["Para los frijoles", "Comino, orégano, ajo en polvo, un chorrito de vinagre o de mojo, y cebolla picada."],
    ["Para la papa, el boniato y los vegetales", "Sal, pimienta, ajo en polvo, pimentón o cilantro picado. A la papa le va bien el mojo; al boniato, una pizca de canela."],
    ["Para el tomate", "Limón, vinagre, sal y pimienta, y los 5 g de aceite de oliva del almuerzo."],
    ["Salsas casi sin calorías", "Salsa picante, mostaza (≈5 kcal por cucharadita), salsa de soya baja en sodio y salsa de tomate sin azúcar en poca cantidad."],
    ["Ojo con la sal", "El adobo, el sazón y los cubitos llevan mucha sal. Como sudas mucho en el trabajo no es grave, pero úsalos en cantidad normal, no a puñados."],
  ],
};

// ---------------- COMPRAS: una lista exacta por semana (Presidente) ----------------
const BASE = [
  ["Huevos", "2 docenas (24)", "21 desayunos", "$5–6"],
  ["Pan Nature's Own 100% integral", "Paquete doble (2 panes de 20 oz)", "35 rebanadas: desayunos y meriendas", "$6"],
  ["Guineos", "14", "1 en el desayuno y 1 en el almuerzo", "$3"],
  ["Leche descremada", "½ galón", "240 ml al día", "$2,50–3"],
  ["Arroz blanco", "1 bolsa de 2 lb (907 g)", "875 g para 7 cenas", "$2–2,50"],
  ["Frijoles negros de lata, simples, sin condimentar (15,5 oz; por ejemplo Goya Black Beans)", "4 latas", "7 cenas de 120 g", "$4"],
  ["Vegetales California congelados (brócoli, coliflor y zanahoria; Wellsley Farms en BJ's)", "1 bolsa de 4 lb (1,8 kg)", "250 g al día: 100 g almuerzo + 150 g cena", "$8,50"],
  ["Tomates", "7 medianos", "1 por almuerzo (≈100 g)", "$3–4"],
  ["Limones", "4", "Tomate y adobo", "$1–2"],
];
const CARNES = [
  ["Pechuga de pollo sin hueso ni piel", "1,4 kg (3,1 lb)", "7 almuerzos de 200 g", "$8–10"],
  ["Lomo de cerdo sin hueso (pide que lo corten en bistecs)", "1,4 kg (3,1 lb)", "7 cenas de 200 g", "$7–9"],
];
const carb = (c) => c === "papa" ? ["Papas", "2,5 kg (5,5 lb)", "7 almuerzos de 350 g", "$4–5"] : ["Boniatos", "2,5 kg (5,5 lb)", "7 almuerzos de 350 g", "$6–8"];
const mer = (m) => m === "atun" ? ["Atún en agua (5 oz)", "7 latas", "Meriendas", "$7"] : ["Sardinas en salsa de tomate (3,75 oz)", "7 latas", "Meriendas", "$8–10"];
const COMPRAS = {
  tienda: "Presidente (carne al peso, paquetes pequeños)",
  semanas: MENU.semanas.map((w) => ({ costo: "$60–70", items: [...CARNES, carb(w.carbCena), mer(w.merienda),
    ...BASE.map((x) => (w.sabor && x[0] === "Limones" ? ["Limones", "8", "½ al día para el pico de gallo + adobo", "$2–3"] : x)),
    ...(w.sabor ? [["Cebolla", "1 mediana", "Pico de gallo: 20 g al día", "$1"], ["Cilantro", "1 manojo", "Pico de gallo: 5 g al día", "$1"]] : [])] })),
  siempre: "Compra siempre aceite en spray de 0 kcal para cocinar (dura varias semanas).",
  // Cosas que no son de cada semana: se marcan solo cuando las compras. [nombre, detalle, precio aproximado]
  extras: [
    ["Whey de chocolate o vainilla (5 lb)", "Dura unas 10 semanas", "$55–70"],
    ["Creatina monohidratada (500 g)", "Dura unos 4 meses (5 g al día)", "$15–25"],
    ["Aceite en spray 0 kcal", "Para cocinar. Dura unas 3 semanas: que nunca falte", "$4"],
    ["Aceite de oliva (500 ml)", "Solo en crudo. Dura unas 5 semanas", "$6–8"],
    ["Mayonesa light", "Para las semanas de atún. Dura varias semanas", "$3–4"],
    ["Splenda o stevia", "Para el café y lo dulce", "$4–6"],
    ["Café", "Dura varias semanas", "$5–8"],
    ["Mostaza amarilla y salsa picante", "Para el cerdo desde la semana 2. Duran semanas", "$3–5"],
    ["Aliños y especias", "Todo junto: adobo, sazón, sal, pimienta, ajo y cebolla en polvo, comino, orégano, pimentón, mojo criollo, cubitos de caldo. Anota el total de lo que compres ese día.", "$15–20"],
    ["Cosas de una sola vez", "Báscula de cocina, táperes, shaker, bolsas zip de congelador", "$25–30"],
  ],
};
function prepTexto(t, w) {
  const g = typeof arrozG === "function" ? arrozG() : ARROZ_BASE;
  return t.replace("{C}", w.carbCena).replaceAll("{ARROZC}", g * 3).replaceAll("{ARROZ}", g)
    .replace("{MERIENDA}", w.merienda === "atun" ? "1 lata de atún escurrido y 15 g de mayonesa light" : "1 lata de sardinas")
    .replace("{MOSTAZA}", w.sabor ? "Encima del cerdo: 10 g de mostaza y salsa picante a gusto." : "")
    .replace("{TOMATE}", w.sabor ? "Pico de gallo en un recipiente aparte: 100 g de tomate + 20 g de cebolla + 5 g de cilantro, picados, con el jugo de ½ limón y sal." : "Aparte, sin cortar: 1 tomate mediano (≈100 g). Lo cortas al comer.");
}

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
