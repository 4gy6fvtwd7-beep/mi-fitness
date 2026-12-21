// =====================================================================
//  DATOS DEL PLAN — este es el único archivo que hay que cambiar cada mes.
//  Para el menú nuevo: edita MENU (y COMPRAS / DOMINGO si cambian) y sube
//  APP_VERSION para que el teléfono descargue la versión nueva.
// =====================================================================

const APP_VERSION = "1.18.1";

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
  press_pecho_maq: "Pecho", press_incl_maq: "Pecho", press_pecho_b: "Pecho", pec_deck: "Pecho", press_declinado: "Pecho",
  jalon_neutro: "Espalda", remo_apoyo: "Espalda", remo_polea_baja: "Espalda", pullover_polea: "Espalda",
  lat_polea: "Hombro", lat_maq: "Hombro", press_hombro_maq: "Hombro",
  triceps_cuerda: "Tríceps", triceps_sobre_cabeza: "Tríceps", triceps_maq: "Tríceps", curl_martillo_cuerda: "Bíceps", curl_manc: "Bíceps",
  hack: "Cuádriceps", ext_cuad: "Cuádriceps", prensa: "Cuádriceps", bulgara_smith: "Cuádriceps",
  rdl_mancuernas: "Femoral", femoral_sentado: "Femoral", femoral_acostado: "Femoral", hip_thrust: "Glúteo",
  gemelos_maq: "Gemelos", gemelos_sentado: "Gemelos", crunch_maq: "Abdomen", elev_piernas: "Abdomen",
};

// Cardio suave al final del torso (nunca después de la pierna ni corriendo). Wilson 2012; Schumann 2022 (metaanálisis, 43 estudios)
// Desde el 4/1/2027 (si te recuperas bien): cardio 25 min y 4 series en press de pecho y jalón
const PROGRESION_DESDE = "2027-01-04";
const cardioTxt = (k) => `Cardio suave: bici o caminadora inclinada, ${k >= PROGRESION_DESDE ? 25 : 20} min, a un ritmo en el que puedas hablar. Nada de correr.`;
const RUTINA = {
  TA: { nombre: "Torso A", dia: 1, cardio: true, ejercicios: [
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
  PA: { nombre: "Pierna A", dia: 3, rir: "2–3", ejercicios: [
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
  TB: { nombre: "Torso B", dia: 5, cardio: true, ejercicios: [
    { id: "press_hombro_maq", n: "Press de hombro en máquina, agarre neutro", s: 3, r: [6, 10], d: 150,
      alt: ["Press de hombro en Smith con muñequera rígida", "Elevaciones laterales extra en máquina"] },
    { id: "remo_polea_baja", n: "Remo en polea baja sentado, agarre neutro, con correas", s: 3, r: [8, 12], d: 150,
      alt: ["Remo en máquina con apoyo en el pecho", "Remo a una mano en máquina con correa"] },
    { id: "press_pecho_b", n: "Press de pecho plano en máquina, agarre neutro", s: 3, r: [8, 12], d: 120,
      alt: ["Aperturas en máquina (pec deck)", "Press en Smith con muñequera"] },
    { id: "pullover_polea", n: "Jalón o pullover en polea (otra variante)", s: 2, r: [10, 15], d: 90,
      alt: ["Jalón a una mano en polea con correa"] },
    { id: "press_declinado", n: "Press declinado en máquina, agarre neutro (pecho bajo)", s: 3, r: [8, 12], d: 120,
      alt: ["Press declinado en Smith con muñequera rígida", "Aperturas en máquina (pec deck)"] },
    { id: "lat_maq", n: "Elevaciones laterales en máquina", s: 2, r: [12, 20], d: 75,
      alt: ["Elevaciones laterales en polea con tobillera"] },
    { id: "curl_manc", n: "Curl de bíceps con mancuernas (sentado, muñeca recta)", s: 2, r: [10, 15], d: 75,
      alt: ["Curl martillo con mancuernas (si molesta la muñeca)", "Curl de bíceps en máquina", "Curl en polea con tobillera (sin agarre)"] },
    { id: "triceps_maq", n: "Tríceps en máquina (fondos sentado)", s: 2, r: [10, 15], d: 75,
      alt: ["Tríceps en polea con cuerda", "Tríceps en polea con tobillera"] },
  ]},
  PB: { nombre: "Pierna B", dia: 0, rir: "2–3", ejercicios: [
    { id: "prensa", n: "Prensa de piernas", s: 3, r: [8, 12], d: 180,
      alt: ["Sentadilla hack", "Sentadilla en Smith"] },
    { id: "hip_thrust", n: "Hip thrust en máquina o Smith", s: 3, r: [8, 12], d: 150,
      alt: ["Patada de glúteo en polea con tobillera", "Puente de glúteo con disco"] },
    { id: "bulgara_smith", n: "Zancada búlgara en Smith (pie de atrás sobre un banco)", s: 2, r: [8, 12], d: 120, porPierna: true,
      alt: ["Prensa a una pierna", "Zancada búlgara sin peso en las manos"] },
    { id: "femoral_acostado", n: "Curl femoral acostado", s: 3, r: [10, 15], d: 90,
      alt: ["Curl femoral sentado"] },
    { id: "gemelos_sentado", n: "Gemelos sentado", s: 3, r: [12, 20], d: 75,
      alt: ["Gemelos en máquina de pie", "Gemelos en la prensa"] },
    { id: "elev_piernas", n: "Elevación de piernas en silla romana (apoyo de antebrazos)", s: 3, r: [10, 15], d: 75,
      alt: ["Crunch inverso en banco"] },
  ]},
};
// Brazos (pedido por David el 21/12/2026): bíceps y tríceps a 3 series desde ya; tríceps sobre la cabeza
// en el Torso A desde el 22/12 (el 21/12 pudo haber anotado ya la cuerda hacia abajo).
// Desde el 4/1/2027 (si te recuperas bien): press de pecho y jalón a 4 series.
// El historial de cada ejercicio se guarda por su id, así que lo anterior no se toca.
(() => {
  const d = new Date(), hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const k = RUTINA.TA.ejercicios.findIndex((e) => e.id === "triceps_cuerda");
  if (hoy >= "2026-12-22" && k >= 0) RUTINA.TA.ejercicios[k] = { id: "triceps_sobre_cabeza", n: "Extensión de tríceps sobre la cabeza con cuerda en polea", s: 2, r: [10, 15], d: 75,
    alt: ["Tríceps en polea con cuerda (si te molesta la muñeca)", "Extensión de tríceps en máquina", "Tríceps en polea con tobillera (sin agarre)"] };
  const brazos = ["curl_martillo_cuerda", "curl_manc", "triceps_cuerda", "triceps_sobre_cabeza", "triceps_maq"];
  const empuje = hoy >= PROGRESION_DESDE ? ["press_pecho_maq", "jalon_neutro"] : [];
  Object.values(RUTINA).forEach((r) => r.ejercicios.forEach((e) => {
    if (hoy >= "2026-12-21" && brazos.includes(e.id)) e.s = 3;
    if (empuje.includes(e.id)) { e.s = 4; e.nota = "Desde el 4/1 son 4 series. Si llegas muy cansado o la fuerza baja, haz 3."; }
  }));
})();

// ---------------- MENÚ DEL MES ----------------
// Solo alimentos sencillos, en gramos. Cada semana se come LO MISMO los 7 días.
// Valores por porción calculados con USDA FoodData Central (aprox., ±10 % según la marca).
// items: [alimento, cantidad, kcal, proteína g]
const A = {
  huevosDuros: ["Huevos duros", "3", 216, 19],
  panDesayuno: ["Pan integral", "3 rebanadas", 180, 9],
  guineo: ["Platanito", "120 g (sin cáscara)", 105, 1],
  cafe: ["Café con leche descremada y Splenda", "240 ml de leche", 83, 8],
  panMerienda: ["Pan integral", "2 rebanadas", 120, 6],
  atun: ["Atún en agua", "1 lata (5 oz)", 100, 22],
  mayo: ["Mayonesa light", "15 g", 50, 0],
  sardinas: ["Sardinas", "1 lata (3,75 oz)", 185, 21],
  whey: ["Whey con agua", "30 g", 120, 24],
  pechuga: ["Pechuga", "200 g (crudo)", 240, 45],
  contramuslo: ["Contramuslo", "180 g (crudo, sin grasa visible)", 220, 35],
  cerdo: ["Cerdo", "200 g (crudo)", 270, 43],
  arroz: ["Arroz", "125 g (crudo)", 456, 9],
  frijoles: ["Frijoles negros", "120 g", 110, 7],
  lentejas: ["Lentejas", "130 g (⅓ de lata)", 100, 6],
  vegAlm: ["Vegetales", "100 g", 30, 2],
  tomate: ["Tomate", "100 g", 18, 1],
  cebolla: ["Cebolla", "20 g", 8, 0],
  cilantro: ["Cilantro", "5 g", 1, 0],
  limon: ["Limón", "½", 4, 0],
  mostaza: ["Mostaza", "10 g", 7, 0],
  picante: ["Salsa picante", "a gusto", 0, 0],
  oliva5: ["Aceite de oliva", "5 g", 44, 0],
  oliva10: ["Aceite de oliva", "10 g", 88, 0],
  papa: ["Papa", "350 g (crudo)", 270, 7],
  boniato: ["Boniato", "315 g (crudo)", 270, 5],
  vegetales: ["Vegetales", "150 g", 45, 3],
  // Compra extra del 14/12/2026 (semana 2: martes 15 a sábado 19)
  manzana: ["Manzana", "1 (~180 g)", 94, 0],
  pavo: ["Pavo molido 93/7", "180 g (crudo)", 270, 34],
  papaRoja: ["Papa roja", "350 g (crudo)", 245, 6],
  brocoli: ["Brócoli fresco", "100 g", 34, 3],
  resMolida: ["Res molida 93/7", "200 g (crudo)", 304, 42],
  arroz100: ["Arroz", "100 g (crudo)", 365, 7],
  sriracha: ["Sriracha", "a gusto", 0, 0],
  salmon: ["Salmón Bumble Bee", "1 lata", 100, 20],
  fudge: ["HC Fudge Bar (postre)", "1", 90, 3],
  // Garbanzos de lata escurridos (USDA: 139 kcal y 7 g P por 100 g): 75 g = mismas kcal que 130 g de lentejas
  garbanzos: ["Garbanzos", "75 g (escurridos, ⅓ de lata)", 104, 5],
};
const DES = { nombre: "Desayuno", hora: "5:30", items: [A.huevosDuros, A.panDesayuno, A.guineo, A.cafe] };
const MER_ATUN = { nombre: "Merienda: sándwich de atún + whey", hora: "9:15", items: [A.panMerienda, A.atun, A.mayo, A.whey] };
const MER_SARD = { nombre: "Merienda: sándwich de sardinas + whey", hora: "9:15", items: [A.panMerienda, A.sardinas, A.whey] };
// sabor = true: pico de gallo en el almuerzo y mostaza + salsa picante en la cena (semanas 2–4)
function semana(nombre, carbCena, merienda, sabor = false, leg = "lentejas", prot = "pechuga") {
  return { nombre, carbCena, merienda, sabor, leg, prot,
    comidas: [
      DES,
      merienda === "atun" ? MER_ATUN : MER_SARD,
      { nombre: `Almuerzo: ${prot}, ${carbCena}, vegetales y ${sabor ? "pico de gallo" : "tomate"}`, hora: "15:00", items: [A[prot], A[carbCena], A.vegAlm, A.tomate, ...(sabor ? [A.cebolla, A.cilantro, A.limon] : []), A.oliva5, A.guineo] },
      { nombre: `Cena: cerdo${sabor ? " con mostaza" : ""}, arroz, ${leg} y vegetales`, hora: "20:00", items: [A.cerdo, A.arroz, A[leg], A.vegetales, A.oliva10, ...(sabor ? [A.mostaza, A.picante] : [])] },
    ] };
}
// Semana 2 tal como se compró el viernes 11/12 (solo para la lista de Compras de esa semana)
const S2_COMPRA = semana("Semana 2", "boniato", "sardinas", true, "lentejas", "contramuslo");
// Semana 2 real (compra extra del lunes 14/12): pavo, papa roja, brócoli, manzana, res molida, salmón y HC Fudge Bar
const SEM2 = { nombre: "Semana 2: pavo y papa roja al almuerzo, res molida a la cena, merienda de salmón", carbCena: "papa", merienda: "salmon", sabor: false, leg: "garbanzos",
  prot: "pavo", carne: "res", arrozG: 100, brocoli: true, fruta: "manzana", sriracha: true, postre: true, sinTomate: true,
  comidas: [
    { nombre: "Desayuno", hora: "5:30", items: [A.huevosDuros, A.panDesayuno, A.manzana, A.cafe] },
    { nombre: "Merienda: sándwich de salmón + whey", hora: "9:15", items: [A.panMerienda, A.salmon, A.whey] },
    { nombre: "Almuerzo: pavo molido, papa roja, vegetales y brócoli", hora: "15:00", items: [A.pavo, A.papaRoja, A.vegAlm, A.brocoli, A.oliva5, A.manzana] },
    { nombre: "Cena: res molida, arroz, garbanzos y vegetales + postre", hora: "20:00", items: [A.resMolida, A.arroz100, A.garbanzos, A.vegetales, A.sriracha, A.oliva10, A.fudge] },
  ] };
const MENU = {
  mes: 1,
  titulo: "Mes 1",
  inicio: "2026-12-07",     // lunes en que empieza este menú (cámbialo con cada menú nuevo)
  forzar: { "2026-12-20": 2 }, // domingo 20/12 ya come de la cocina del sábado (semana 3)
  desde: "2026-12-07",
  proximoCambio: "inicios de enero 2027",
  semanas: [
    semana("Semana 1: almuerzo con papa, merienda de atún", "papa", "atun"),
    SEM2,
    semana("Semana 3: almuerzo con papa y pico de gallo, merienda de atún", "papa", "atun", true),
    semana("Semana 4: almuerzo con boniato y pico de gallo, merienda de sardinas", "boniato", "sardinas", true),
  ],
  nota: "Res una vez al mes: un sábado, cambia el cerdo de la cena por 200 g de carne molida de res 93/7 (300 kcal, 42 g de proteína). Ese día también puedes hacer tu comida libre.",
  porQue: [
    ["Calorías: unas 2.670–2.740 al día", "Tu gasto estimado es de ~3.350 kcal (fórmula Mifflin-St Jeor por tu trabajo físico y las pesas). Un déficit del ~20 % baja grasa sin perder músculo.", "Helms et al. 2014; ISSN 2017"],
    ["Proteína: unos 200 g al día", "Entre 1,6 y 2,2 g por kg protege y construye músculo en déficit. Cada comida trae 35–60 g, por encima de los ~0,4 g/kg por comida recomendados.", "Morton et al. 2018; Schoenfeld y Aragon 2018; ISSN 2017"],
    ["Grasa: unos 60–65 g al día (≈20–22 %)", "El mínimo recomendado para hormonas y salud es el 20 % de las calorías. Viene sobre todo de los huevos, el cerdo, el pescado y el aceite de oliva en crudo (grasa insaturada, la más recomendada).", "ACSM, Academia de Nutrición y Dietistas de Canadá (Thomas et al. 2016)"],
    ["Carbohidratos: unos 320 g al día", "Tu trabajo es físico y entrenas pesado: los carbohidratos (arroz, papa, boniato, pan, platanito) son tu combustible y mejoran el rendimiento.", "ACSM 2016; Escobar et al. 2016"],
    ["Fibra: unos 30 g al día", "Frijoles, vegetales, papa o boniato y platanitos dan la fibra recomendada para la saciedad y la digestión.", "Institute of Medicine; Reynolds et al. 2019 (Lancet)"],
    ["Endulzantes sin calorías", "Splenda y stevia están aprobados por la FDA. Cambiar azúcar por endulzante ayuda un poco a controlar el peso. La OMS (2023) no los recomienda como estrategia principal, así que úsalos con moderación (café y leche).", "Rogers et al. 2016; Laviada-Molina et al. 2020; OMS 2023"],
    ["Vegetales en el almuerzo y la cena", "100 g de vegetales y 1 tomate al mediodía y 150 g de vegetales en la cena: unas 3 porciones al día más la fruta. Más fibra, vitaminas y saciedad con muy pocas calorías.", "OMS; Aune et al. 2017; Reynolds et al. 2019"],
    ["Aceite en spray para cocinar", "El spray marca \"0 kcal\" porque una ráfaga de 1/3 de segundo tiene menos de 5 kcal. Usado así, apenas suma. Si echas mucho rato, sí suma.", "Etiquetado FDA (21 CFR 101.9)"],
    ["Cocina grande 3 veces por semana", "Cocinas martes, jueves y sábado (días sin gym). Lo más viejo que comes tiene 3 días: dentro de los 3–4 días que aguantan la carne y la papa cocinadas en la nevera. El arroz va en los tápers de cena: enfríalo rápido y a la nevera en menos de 1 hora. Los huevos duros aguantan 7 días.", "USDA, tabla de conservación en frío"],
  ],
  intercambios: [
    { grupo: "Proteína (≈45 g)", opciones: ["200 g crudos de pechuga", "200 g crudos de lomo de cerdo", "2 latas de atún en agua", "2 latas de sardinas"] },
    { grupo: "Vegetales (casi sin calorías)", opciones: ["150 g de vegetales congelados", "150 g de brócoli congelado", "150 g de habichuelas (judías verdes) congeladas", "Repollo, lechuga, tomate o pepino"] },
    { grupo: "Carbohidrato (≈300 kcal)", opciones: ["100 g de arroz crudo", "350 g de papa cruda", "315 g de boniato crudo", "4 rebanadas de pan"] },
    { grupo: "Fruta (≈100 kcal)", opciones: ["1 platanito", "1 manzana grande", "1 naranja grande"] },
  ],
};

// ---------------- PREPARACIÓN (sin recetas: qué hacer y en cuántas porciones) ----------------
// {P} = la proteína de la semana, {C} = papa o boniato, {M} = merienda
const PREP = {
  // Cocina grande 3 veces por semana (martes, jueves y sábado: días sin gym). Máx. 5 tápers a la vez.
  // Lo más viejo que se come tiene 3 días: dentro de los 3–4 días que aguanta la comida cocinada en la nevera.
  desde: "2026-12-12",
  sabado: [
    "Carne: 14 bolsitas de 200 g (crudo): 7 de pechuga (P) y 7 de cerdo (C).",
    "Al congelador: pechuga 4 bolsitas + cerdo 4 bolsitas.",
    "COCINA TODO JUNTO:",
    "• Pechuga: 3 bolsitas (600 g)",
    "• Cerdo: 3 bolsitas (600 g)",
    "• {CC}: 1.050 g (crudo)",
    "• Vegetales: 750 g",
    "• Arroz: {ARROZx3} g (crudo)",
    "• {LEGx3}",
    "• Huevos: 12",
    "SEPARA TU CENA DE HOY: 1 táper de cena igual que los de abajo.",
    "3 TÁPERS DE ALMUERZO, DOMINGO A MARTES:",
    "• {P1}",
    "• {CC}: ⅓ del total ({CG} g crudo cada uno)",
    "• Vegetales: 100 g",
    "{BROCL}",
    "2 TÁPERS DE CENA, DOMINGO Y LUNES:",
    "• Cerdo: 1 bolsita (200 g crudo)",
    "• Arroz: ⅓ del total ({ARROZ} g crudo cada uno)",
    "• {LEG1}",
    "• Vegetales: 150 g",
    "{MOSTAZAL}",
    "{SRIRACHAL}",
    "AL SERVIR (NO VA EN EL TÁPER):",
    "• Almuerzo: aceite de oliva 5 g{TOMATE2} + {FRUTA}",
    "• Cena: aceite de oliva 10 g{POSTRE}",
  ],
  lunes: [
    "Del congelador a la nevera: pechuga 2 bolsitas + cerdo 2 bolsitas (para la cocina de mañana).",
  ],
  martes: [
    "COCINA TODO JUNTO:",
    "• Pechuga: 2 bolsitas (400 g)",
    "• Cerdo: 2 bolsitas (400 g)",
    "• {CC}: 700 g (crudo)",
    "• Vegetales: 500 g",
    "• Arroz: {ARROZx2} g (crudo)",
    "• {LEGx2}",
    "• Huevos: 9",
    "SEPARA TU CENA DE HOY: 1 táper de cena igual que los de abajo.",
    "2 TÁPERS DE ALMUERZO, MIÉRCOLES Y JUEVES:",
    "• {P1}",
    "• {CC}: ½ del total ({CG} g crudo cada uno)",
    "• Vegetales: 100 g",
    "{BROCL}",
    "1 TÁPER DE CENA, MIÉRCOLES:",
    "• Cerdo: 1 bolsita (200 g crudo)",
    "• Arroz: ½ del total ({ARROZ} g crudo cada uno)",
    "• {LEG1}",
    "• Vegetales: 150 g",
    "{MOSTAZAL}",
    "{SRIRACHAL}",
    "AL SERVIR (NO VA EN EL TÁPER):",
    "• Almuerzo: aceite de oliva 5 g{TOMATE2} + {FRUTA}",
    "• Cena: aceite de oliva 10 g{POSTRE}",
  ],
  miercoles: [
    "Del congelador a la nevera: pechuga 2 bolsitas + cerdo 2 bolsitas (para la cocina de mañana).",
  ],
  jueves: [
    "COCINA TODO JUNTO:",
    "• Pechuga: 2 bolsitas (400 g)",
    "• Cerdo: 2 bolsitas (400 g)",
    "• {CC}: 700 g (crudo)",
    "• Vegetales: 500 g",
    "• Arroz: {ARROZx2} g (crudo)",
    "• {LEGx2}",
    "SEPARA TU CENA DE HOY: 1 táper de cena igual que los de abajo.",
    "2 TÁPERS DE ALMUERZO, VIERNES Y SÁBADO:",
    "• {P1}",
    "• {CC}: ½ del total ({CG} g crudo cada uno)",
    "• Vegetales: 100 g",
    "{BROCL}",
    "1 TÁPER DE CENA, VIERNES:",
    "• Cerdo: 1 bolsita (200 g crudo)",
    "• Arroz: ½ del total ({ARROZ} g crudo cada uno)",
    "• {LEG1}",
    "• Vegetales: 150 g",
    "{MOSTAZAL}",
    "{SRIRACHAL}",
    "AL SERVIR (NO VA EN EL TÁPER):",
    "• Almuerzo: aceite de oliva 5 g{TOMATE2} + {FRUTA}",
    "• Cena: aceite de oliva 10 g{POSTRE}",
  ],
  // Semana de cambio (8 al 12 de diciembre de 2026): [título, pasos] por fecha
  transicion: {
    "2026-12-08": ["Hoy: cocina grande", [
      "Descongela rápido (bolsa cerrada en agua fría, 30–45 min): cerdo 3 bolsitas + pechuga 3 bolsitas.",
      "COCINA TODO JUNTO:",
      "• Cerdo: 4 bolsitas (800 g)",
      "• Pechuga: 4 bolsitas (800 g)",
      "• Papa: 1.400 g (crudo)",
      "• Vegetales: 1.000 g",
      "• Arroz: {ARROZ} g (crudo)",
      "• {LEG}",
      "SEPARA TU CENA DE ESTA NOCHE: cerdo 1 bolsita + vegetales 150 g + el arroz + {leg} + aceite de oliva 10 g.",
      "LO DEMÁS EN TÁPERS:",
      "• 4 de almuerzo (miércoles a sábado): pechuga 1 bolsita + papa ¼ del total + vegetales 100 g",
      "• 3 de cena (miércoles a viernes): cerdo 1 bolsita + vegetales 150 g",
    ]],
    "2026-12-09": ["Hoy", ["Huevos: hierve 12."]],
    "2026-12-10": ["Hoy: del congelador a la nevera", ["Cerdo 1 bolsita + pechuga 1 bolsita (para cocinar mañana)."]],
    "2026-12-11": ["Hoy: compra y cocina grande", [
      "Carne de esta compra: res 600 g (para hoy) + contramuslos (haz bolsitas de 180 g) + cerdo 2 bolsitas de 200 g.",
      "Al congelador: contramuslo 4 bolsitas (si te falta una, usa la pechuga que te queda) + cerdo 4 bolsitas.",
      "COCINA TODO JUNTO:",
      "• Contramuslo: 3 bolsitas (540 g)",
      "• Res: 600 g (3 bistecs)",
      "• Boniato: 945 g (crudo)",
      "• Vegetales: 750 g",
      "• Arroz: 375 g (crudo)",
      "• Lentejas: 390 g (1 lata, escurrida)",
      "3 TÁPERS DE ALMUERZO, DOMINGO A MARTES:",
      "• Contramuslo: 1 bolsita (180 g crudo)",
      "• Boniato: ⅓ del total (315 g crudo cada uno)",
      "• Vegetales: 100 g",
      "3 TÁPERS DE CENA, SÁBADO A LUNES:",
      "• Res: 200 g (1 bistec)",
      "• Arroz: ⅓ del total (125 g crudo cada uno)",
      "• Lentejas: 130 g (⅓ de lata)",
      "• Vegetales: 150 g",
      "AL SERVIR (NO VA EN EL TÁPER):",
      "• Almuerzo: aceite de oliva 5 g + tomate 100 g (+ cebolla 20 g + cilantro 5 g + limón ½ desde el lunes) + platanito 120 g",
      "• Cena: aceite de oliva 10 g",
    ]],
    "2026-12-12": ["Hoy: descanso", ["Nada que cocinar: la compra y la cocina grande ya las hiciste ayer."]],
    "2026-12-14": ["Hoy: guarda la compra", [
      "A la nevera (para cocinar mañana): pavo molido 360 g + res molida 400 g.",
      "Al congelador (para el jueves): pavo molido 360 g + res molida 400 g. El miércoles por la noche lo pasas a la nevera.",
    ]],
    // Jueves 17/12: cocinó toda la carne que le quedaba (3 almuerzos y 3 cenas) y cambió lentejas por garbanzos
    "2026-12-17": ["Hoy: cocina grande (3 días)", [
      "COCINA TODO JUNTO:",
      "• Pavo molido: 603 g (1,33 lb)",
      "• Res molida: 608 g (1,34 lb)",
      "• Papa roja: 1.050 g (crudo)",
      "• Vegetales: 750 g",
      "• Brócoli: 300 g",
      "• Arroz: 300 g (crudo)",
      "• Garbanzos: 225 g (escurridos)",
      "3 TÁPERS DE ALMUERZO, VIERNES A DOMINGO:",
      "• Pavo molido: ⅓ del total (unos 200 g crudo)",
      "• Papa roja: ⅓ del total (350 g crudo cada uno)",
      "• Vegetales: 100 g",
      "• Brócoli: 100 g",
      "TU CENA DE HOY + 2 TÁPERS DE CENA, VIERNES Y SÁBADO:",
      "• Res molida: ⅓ del total (unos 200 g crudo)",
      "• Arroz: ⅓ del total (100 g crudo cada uno)",
      "• Garbanzos: 75 g",
      "• Vegetales: 150 g",
      "• Sriracha: a gusto",
      "AL SERVIR (NO VA EN EL TÁPER):",
      "• Almuerzo: aceite de oliva 5 g + manzana 1 (el domingo, platanito 120 g)",
      "• Cena: aceite de oliva 10 g + 1 HC Fudge Bar",
    ]],
    // Sábado 19/12: la cena de hoy y el almuerzo del domingo ya están hechos (del jueves)
    "2026-12-19": ["Hoy: compra y cocina grande (más corta)", [
      "Carne de esta compra: 12 bolsitas de 200 g (crudo): 6 de pechuga y 6 de cerdo.",
      "Al congelador: pechuga 4 bolsitas + cerdo 4 bolsitas.",
      "COCINA TODO JUNTO:",
      "• Pechuga: 2 bolsitas (400 g)",
      "• Cerdo: 2 bolsitas (400 g)",
      "• {CC}: 700 g (crudo)",
      "• Vegetales: 500 g",
      "• Arroz: {ARROZx2} g (crudo)",
      "• {LEGx2}",
      "• Huevos: 12",
      "Tu cena de hoy es el táper de res del jueves: hoy no separas cena.",
      "2 TÁPERS DE ALMUERZO, LUNES Y MARTES:",
      "• {P1}",
      "• {CC}: ½ del total ({CG} g crudo cada uno)",
      "• Vegetales: 100 g",
      "2 TÁPERS DE CENA, DOMINGO Y LUNES:",
      "• Cerdo: 1 bolsita (200 g crudo)",
      "• Arroz: ½ del total ({ARROZ} g crudo cada uno)",
      "• {LEG1}",
      "• Vegetales: 150 g",
      "{MOSTAZAL}",
      "AL SERVIR (NO VA EN EL TÁPER):",
      "• Almuerzo: aceite de oliva 5 g{TOMATE2} + {FRUTA}",
      "• Cena: aceite de oliva 10 g",
    ]],
    "2026-12-20": ["Hoy", ["Almuerzo: el último táper de pavo del jueves + aceite de oliva 5 g + platanito 120 g."]],
    "2026-12-13": ["Hoy: huevos", ["Huevos: deja 9 listos para lunes a miércoles (cuenta los que te quedan y hierve los que falten)."]],
  },
  // Todas las noches (también los días de cocina grande)
  noche: [
    ["Tu cena", [
      "Táper de cena (ya trae carne, arroz, {leg2} y vegetales): caliéntalo.",
      "Aceite de oliva: 10 g.",
      "{POSTREL}",
    ]],
    ["Deja listo lo de mañana", [
      "{TOMATE}",
      "{FRUTAL}",
      "Merienda: pan integral 2 rebanadas + {MERIENDA}.",
      "Whey: 30 g en el shaker, seco.",
    ]],
  ],
  manana: "Desayuno: huevos duros 3 + pan integral 3 rebanadas + platanito 120 g + café con 240 ml de leche y Splenda.",
  almuerzo: "15:00: calienta el táper de almuerzo 2 minutos. Tomate aparte con aceite de oliva 5 g. Platanito de postre.",
  sabor: [
    ["Para la pechuga y el cerdo", "Ajo en polvo, cebolla en polvo, comino, orégano, pimentón (paprika), pimienta, adobo, sazón, mojo criollo de botella, jugo de limón o de naranja agria. Déjalos en la bolsa desde el día de la compra: se marinan solos."],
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
  ["Pan integral", "Paquete doble (2 panes de 20 oz)", "35 rebanadas: desayunos y meriendas", "$6"],
  ["Platanitos", "14 medianos", "120 g sin cáscara cada uno: desayuno y almuerzo", "$3"],
  ["Leche descremada", "½ galón", "240 ml al día", "$2,50–3"],
  ["Arroz blanco", "1 bolsa de 2 lb (907 g)", "875 g para 7 cenas", "$2–2,50"],
  ["Frijoles negros de lata, simples, sin condimentar (15,5 oz; por ejemplo Goya Black Beans)", "4 latas", "7 cenas de 120 g", "$4"],
  ["Vegetales congelados", "1 bolsa de 4 lb (1,8 kg)", "250 g al día: 100 g almuerzo + 150 g cena", "$8,50"],
  ["Tomates", "7 medianos", "1 por almuerzo (≈100 g)", "$3–4"],
  ["Limones", "4", "Tomate y adobo", "$1–2"],
];
const CARNES = [
  ["Pechuga de pollo sin hueso ni piel", "1,4 kg (3,1 lb)", "7 almuerzos de 200 g", "$8–10"],
  ["Lomo de cerdo sin hueso (pide que lo corten en bistecs)", "1,4 kg (3,1 lb)", "7 cenas de 200 g", "$7–9"],
];
// Semana 2 (compra del 11/12/2026): res del mes para 3 cenas + lo que faltaba en el congelador
const CARNES_S2 = [
  ["Contramuslos de pollo sin hueso ni piel", "1,1 kg (2,4 lb)", "6 bolsitas de 180 g (+ la pechuga que te queda)", "$7–9"],
  ["Lomo de cerdo sin hueso (pide que lo corten en bistecs)", "400 g (0,9 lb)", "2 bolsitas de 200 g (con las 2 que tienes)", "$3–4"],
  ["Res: bistec de boliche francés (chuck tender)", "600 g (1,3 lb)", "3 cenas de 200 g (tu res del mes)", "$12–13"],
];
// Semana 3 (compra del 19/12): el jueves 17 cocinó 1 almuerzo y 1 cena de más
const CARNES_S3 = [
  ["Pechuga de pollo sin hueso ni piel", "1,2 kg (2,7 lb)", "6 almuerzos de 200 g", "$7–9"],
  ["Lomo de cerdo sin hueso (pide que lo corten en bistecs)", "1,2 kg (2,7 lb)", "6 cenas de 200 g", "$6–8"],
];
const carb = (c) => c === "papa" ? ["Papas", "2,5 kg (5,5 lb)", "7 almuerzos de 350 g", "$4–5"] : ["Boniatos", "2,2 kg (4,9 lb)", "7 almuerzos de 315 g", "$5–7"];
const mer = (m) => m === "atun" ? ["Atún en agua (5 oz)", "7 latas", "Meriendas", "$7"] : ["Sardinas en salsa de tomate (3,75 oz)", "7 latas", "Meriendas", "$8–10"];
const COMPRAS = {
  tienda: "Presidente (carne al peso, paquetes pequeños)",
  semanas: MENU.semanas.map((w0, i) => [i === 1 ? S2_COMPRA : w0, i]).map(([w, i]) => ({ costo: "$60–70", items: [...(i === 1 ? CARNES_S2 : i === 2 ? CARNES_S3 : CARNES), i === 2 ? ["Papas", "2,1 kg (4,6 lb)", "6 almuerzos de 350 g (el domingo 20 comes pavo del jueves)", "$4–5"] : carb(w.carbCena), mer(w.merienda),
    ...BASE.map((x) => (w.sabor && x[0] === "Limones" ? ["Limones", "8", "½ al día para el pico de gallo + adobo", "$2–3"] : w.leg === "lentejas" && x[0].startsWith("Frijoles") ? (i === 2 ? ["Lentejas de lata, sin sal (por ejemplo Flora; 3 raciones de 130 g por lata)", "2 latas", "6 cenas de 130 g (la del sábado 19 es res del jueves)", "$5–7"] : ["Lentejas de lata, sin sal (por ejemplo Flora; 3 raciones de 130 g por lata)", "3 latas", "7 cenas de 130 g. Si te quedó 1 lata entera de la semana anterior, compra 2", "$7–10"]) : x)),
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
  const g = w.arrozG || (typeof arrozG === "function" ? arrozG() : ARROZ_BASE);
  if (w.leg === "garbanzos") t = t.replace(/\{LEGx(\d)\}/g, (m, n) => `Garbanzos: ${n * 75} g (escurridos)`).replace("{LEG1}", "Garbanzos: 75 g (escurridos)")
    .replace("{leg2}", "garbanzos").replace("{LEGS}", "garbanzos 75 g (escurridos)").replace("{LEGN}", "Garbanzos: 75 g (escurridos).")
    .replaceAll("{LEG}", "Garbanzos: 75 g (escurridos)").replaceAll("{leg}", "los garbanzos");
  return t.replace(/\{ARROZx(\d)\}/g, (m, n) => (g * n).toLocaleString("es-ES"))
    .replace(/\{LEGx(\d)\}/g, (m, n) => (w.leg === "lentejas" ? `Lentejas: ${n * 130} g (escurridas; usa primero lo que quedó abierto en la nevera)` : `Frijoles negros: ${n * 120} g (escurridos)`))
    .replace("{LEG1}", w.leg === "lentejas" ? "Lentejas: 130 g (⅓ de lata)" : "Frijoles negros: 120 g")
    .replace("{leg2}", w.leg === "lentejas" ? "lentejas" : "frijoles")
    .replace("{P1}", w.prot === "contramuslo" ? "Contramuslo: 1 bolsita (180 g crudo)" : "Pechuga: 1 bolsita (200 g crudo)")
    .replace("{CG}", w.carbCena === "boniato" ? "315" : "350")
    .replace("{MOSTAZAL}", w.sabor ? "• Mostaza: 10 g + salsa picante a gusto" : "")
    .replace("{TOMATE2}", w.sinTomate ? "" : w.sabor ? " + tomate 100 g + cebolla 20 g + cilantro 5 g + limón ½" : " + tomate 100 g")
    .replace("{FRUTA}", w.fruta === "manzana" ? "manzana 1 (~180 g)" : "platanito 120 g")
    .replace("{FRUTAL}", w.fruta === "manzana" ? "Manzana: 1 (~180 g)." : "Platanito: 120 g (sin cáscara).")
    .replace("{BROCL}", w.brocoli ? "• Brócoli fresco: 100 g" : "")
    .replace("{SRIRACHAL}", w.sriracha ? "• Sriracha: a gusto" : "")
    .replace("{POSTRE}", w.postre ? " + 1 HC Fudge Bar de postre" : "")
    .replace("{POSTREL}", w.postre ? "Postre: 1 HC Fudge Bar." : "")
    // pavo molido y res molida (semana 2)
    .replace(/Pechuga: (\d) bolsitas \(\d+ g\)/g, (m, n) => (w.prot === "pavo" ? `Pavo molido: ${n} porciones (${n * 180} g)` : m))
    .replace(/pechuga (\d) bolsitas?/g, (m, n) => (w.prot === "pavo" ? `pavo molido ${n * 180} g` : m))
    .replace("Pechuga: 1 bolsita (200 g crudo)", w.prot === "pavo" ? "Pavo molido: 180 g (crudo)" : "Pechuga: 1 bolsita (200 g crudo)")
    .replace(/Cerdo: (\d) bolsitas \(\d+ g\)/g, (m, n) => (w.carne === "res" ? `Res molida: ${n} porciones (${n * 200} g)` : m))
    .replace(/cerdo (\d) bolsitas?/g, (m, n) => (w.carne === "res" ? `res molida ${n * 200} g` : m))
    .replace("Cerdo: 1 bolsita (200 g crudo)", w.carne === "res" ? "Res molida: 200 g (crudo)" : "Cerdo: 1 bolsita (200 g crudo)")
    .replace("Huevos: 9", w.sinTomate ? "Huevos: hierve los que falten para tener 3 por día hasta el sábado" : "Huevos: 9")
    .replace("{LEGS}", w.leg === "lentejas" ? "lentejas 130 g (⅓ de lata)" : "frijoles negros 120 g (media lata)")
    .replace("{C}", w.carbCena).replaceAll("{ARROZC}", g * 3).replaceAll("{ARROZ}", g)
    .replace("{CC}", w.carbCena.charAt(0).toUpperCase() + w.carbCena.slice(1))
    // el boniato tiene más calorías: 315 g por almuerzo en vez de 350 g
    .replace("Boniato: 1.050 g", "Boniato: 945 g").replace("Boniato: 700 g", "Boniato: 630 g")
    .replace("{LEGN}", w.leg === "lentejas" ? "Lentejas: 130 g (⅓ de lata, escurridas)." : "Frijoles negros: 120 g (media lata, escurridos).")
    .replaceAll("{LEG}", w.leg === "lentejas" ? "Lentejas: 130 g (⅓ de lata)" : "Frijoles negros: 120 g").replaceAll("{leg}", w.leg === "lentejas" ? "las lentejas" : "los frijoles")
    .replace(/Pechuga: (\d) bolsitas \(\d+ g\)/g, (m, n) => (w.prot === "contramuslo" ? `Contramuslo: ${n} bolsitas (${n * 180} g)` : m))
    .replace(/pechuga (\d) bolsita/g, (m, n) => (w.prot === "contramuslo" ? `contramuslo ${n} bolsita` : m))
    .replace("{MERIENDA}", w.merienda === "atun" ? "atún 1 lata + mayonesa light 15 g" : w.merienda === "salmon" ? "salmón 1 lata" : "sardinas 1 lata")
    .replace("{MOSTAZA}", w.sabor ? "Mostaza: 10 g + salsa picante a gusto." : "")
    .replace("{MOSTAZA2}", w.sabor ? " Mostaza 10 g + salsa picante." : "")
    .replace("{TOMATE}", w.sinTomate ? "" : w.sabor ? "Aparte: tomate 100 g + cebolla 20 g + cilantro 5 g + limón ½." : "Aparte: tomate 100 g.");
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
