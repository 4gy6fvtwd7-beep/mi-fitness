// =====================================================================
//  DATOS DEL PLAN — este es el único archivo que hay que cambiar cada mes.
//  Para el menú nuevo: edita MENU (y COMPRAS / DOMINGO si cambian) y sube
//  APP_VERSION para que el teléfono descargue la versión nueva.
// =====================================================================

const APP_VERSION = "1.0.0";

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
  { id: "dormir",   hora: "21:30", titulo: "A dormir",  tipo: "habito" },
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
const MENU = {
  mes: 1,
  titulo: "Mes 1 · Versión económica",
  desde: "2026-12-07",
  proximoCambio: "inicios de enero 2027",
  comidas: {
    desayuno: { nombre: "Desayuno", hora: "5:30", items: [
      ["Huevos revueltos con aceite en spray", "3", 215, 19],
      ["Arepas de harina PAN", "2 (⅔ taza de harina)", 280, 6],
      ["Guineo", "1", 105, 1],
      ["Café con leche descremada", "¾ taza de leche", 65, 6],
    ]},
    meriendaA: { nombre: "Merienda A: sándwich de atún", hora: "9:15", items: [
      ["Pan de molde", "2 rebanadas", 140, 6],
      ["Atún en agua", "1 lata de 5 oz", 120, 26],
      ["Mayonesa light", "1 cda", 55, 0],
      ["Whey con agua fría", "1 cacito", 120, 24],
      ["Guineo", "1", 105, 1],
    ]},
    meriendaB: { nombre: "Merienda B: sándwich de sardinas", hora: "9:15", items: [
      ["Pan de molde", "2 rebanadas", 140, 6],
      ["Sardinas en agua o tomate + limón y cebolla", "1 lata de 3,75 oz", 170, 20],
      ["Whey con agua fría", "1 cacito", 120, 24],
      ["Guineo", "1", 105, 1],
    ]},
    almuerzo: { nombre: "Almuerzo: pechuga con arroz, frijoles y maduro", hora: "15:00", items: [
      ["Pechuga de pollo a la plancha", "1 bolsa de 7 oz cruda", 240, 45],
      ["Arroz blanco", "1½ taza cocido (½ taza crudo)", 310, 6],
      ["Frijoles negros de lata", "½ taza", 115, 8],
      ["Plátano maduro (freidora de aire)", "½", 110, 1],
      ["Ensalada de repollo y zanahoria con limón", "1 plato", 30, 1],
    ]},
    cenaCerdo: { nombre: "Cena: cerdo con papa", hora: "20:00", items: [
      ["Lomo de cerdo a la plancha", "1 bolsa de 7 oz cruda", 280, 42],
      ["Papa al microondas", "1 grande", 280, 7],
      ["Vegetales mixtos congelados", "1 taza", 50, 2],
      ["Aceite", "1 cdta", 40, 0],
    ]},
    cenaTortilla: { nombre: "Cena: tortilla de papa", hora: "20:00", items: [
      ["Huevos", "5", 360, 30],
      ["Papa", "1 mediana", 160, 4],
      ["Aceite", "1 cdta", 40, 0],
      ["Leche descremada", "1 vaso", 85, 8],
      ["Ensalada", "1 plato", 15, 1],
    ]},
    cenaPechuga: { nombre: "Cena: pechuga empanizada al horno con papa", hora: "20:00", items: [
      ["Pechuga de pollo", "1 bolsa de 7 oz cruda", 240, 45],
      ["Papa", "1 grande", 280, 7],
      ["Vegetales mixtos congelados", "1 taza", 50, 2],
      ["Aceite", "1 cdta", 40, 0],
    ]},
    cenaLibre: { nombre: "Cena: comida libre (mejor hecha en casa)", hora: "20:00", items: [
      ["Lo que quieras, con una buena porción de proteína", "1 plato normal", 650, 40],
    ]},
  },
  // 0=domingo ... 6=sábado
  semana: {
    1: { merienda: "meriendaA", adobo: "Al mojo", cena: "cenaCerdo", cenaTexto: "Cerdo encebollado + papa" },
    2: { merienda: "meriendaB", adobo: "Al limón con ajo", cena: "cenaTortilla", cenaTexto: "Tortilla de papa" },
    3: { merienda: "meriendaA", adobo: "Con adobo y comino", cena: "cenaCerdo", cenaTexto: "Cerdo al mojo + papa" },
    4: { merienda: "meriendaB", adobo: "En salsa criolla con tomate y cebolla", cena: "cenaTortilla", cenaTexto: "Tortilla de papa" },
    5: { merienda: "meriendaA", adobo: "Al mojo", cena: "cenaCerdo", cenaTexto: "Cerdo + papa" },
    6: { merienda: "meriendaB", adobo: "Al limón con ajo", cena: "cenaPechuga", cenaTexto: "Pechuga empanizada al horno + papa" },
    0: { merienda: "meriendaA", adobo: "Con adobo", cena: "cenaLibre", cenaTexto: "Comida libre, mejor en casa" },
  },
  nota: "Res una vez al mes: en la semana 3, el almuerzo del miércoles y la cena del jueves son picadillo (1 lb de carne molida 93/7 en 2 bolsas de 7 oz).",
  intercambios: [
    { grupo: "Proteína (40–50 g)", opciones: ["1 bolsa de 7 oz de pechuga", "1 bolsa de 7 oz de lomo de cerdo", "2 latas de atún en agua (5 oz)", "2 latas de sardinas", "6 huevos (36 g, más calorías)"] },
    { grupo: "Carbohidrato (~300 kcal)", opciones: ["1½ taza de arroz cocido", "1 papa grande", "2 arepas", "4 rebanadas de pan", "1 maduro entero + ½ taza de arroz"] },
    { grupo: "Fruta (~100 kcal)", opciones: ["1 guineo", "1 manzana grande", "1 naranja grande", "1 taza de piña"] },
    { grupo: "Grasa (~40–50 kcal)", opciones: ["1 cdta de aceite", "1 cda de mayonesa light", "¼ de aguacate pequeño"] },
    { grupo: "Lácteo", opciones: ["1 vaso de leche descremada", "1 cacito de whey con agua (más proteína)"] },
  ],
};

// ---------------- COMPRAS (1 semana, Presidente) ----------------
const COMPRAS = {
  tienda: "Presidente (carne al peso, paquetes pequeños)",
  costo: "$55–65 a la semana",
  items: [
    ["Pechuga de pollo sin hueso ni piel", "3,5 lb", "8 bolsas de 7 oz", "$9–11"],
    ["Lomo de cerdo sin hueso (pide bistecs finos)", "1,5 lb", "3 bolsas de 7 oz", "$4–5"],
    ["Huevos", "1 cartón de 30", "Desayunos + 2 tortillas", "$7–9"],
    ["Atún en agua (5 oz)", "4 latas", "Meriendas A", "$4–5"],
    ["Sardinas en agua o tomate", "3 latas", "Meriendas B", "$3–5"],
    ["Pan de molde", "1 paquete (~20 rebanadas)", "Meriendas", "$2,50–3"],
    ["Arroz blanco", "1 bolsa de 2 lb", "7 almuerzos", "$2–2,50"],
    ["Frijoles negros de lata (15,5 oz)", "3 latas", "7 almuerzos", "$3"],
    ["Plátanos maduros", "4", "½ por almuerzo", "$2,50"],
    ["Guineos", "14", "Desayuno + merienda", "$3"],
    ["Papas", "4 grandes + 2 medianas", "Cenas + tortillas", "$3"],
    ["Vegetales mixtos congelados", "1 bolsa de 16 oz", "4 cenas", "$2"],
    ["Leche descremada", "½ galón", "Café + tortillas", "$2,50–3"],
    ["Repollo, zanahoria, cebolla, tomate, ajo, limón", "1 repollo peq., 1 lb zanahoria, 2 cebollas, 2 tomates, 1 ajo, 4 limones", "Ensaladas y adobos", "$6"],
    ["Harina PAN (dura 2 semanas)", "1 kg", "14 arepas", "$3"],
  ],
  deVezEnCuando: [
    ["Whey 5 lb + creatina 500 g", "Whey ~10 semanas, creatina ~4 meses", "$70–95"],
    ["Despensa: mojo, adobo, comino, aceite en spray, aceite, mayonesa light", "Cuando se acabe", "$12–15"],
  ],
};

// ---------------- DOMINGO: PREPARACIÓN (40 min) ----------------
const DOMINGO = [
  "Pesa y embolsa la carne: 8 bolsas de pechuga y 3 de cerdo, de 7 oz crudas cada una.",
  "Echa el adobo a cada bolsa y escribe el día con marcador.",
  "Aplana las bolsas y congélalas todas, menos la del almuerzo del lunes.",
  "Ralla el repollo y la zanahoria (aguanta 3–4 días cerrado) y pica la cebolla.",
  "Pasa a la nevera las bolsas del lunes (almuerzo y cena).",
  "Haz la merienda del lunes y deja el cacito de whey en el shaker seco.",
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
