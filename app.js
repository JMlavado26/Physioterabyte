const TOTAL_PREGUNTAS = 20;
const SEGUNDOS_REF_POR_PREGUNTA = 15;

const PERFIL_KEY = "physioterabyte_perfil_v2";
const STATS_KEY = "physioterabyte_stats_v2";
const UNIS_CUSTOM_KEY = "physioterabyte_universidades_custom_v1";
const TEMAS_KEY = "physioterabyte_temas_solicitados_v1";
const PRO_CLICS_KEY = "physioterabyte_pro_clics_v1";

const ORDEN_COMPETENCIA = {
  junior: 1,
  semisenior: 2,
  senior: 3,
  especialista: 4
};

const LISTA_PAISES = [
  "Perú",
  "Alemania",
  "Argentina",
  "Bolivia",
  "Brasil",
  "Canada",
  "Chile",
  "Colombia",
  "Costa Rica",
  "Cuba",
  "Ecuador",
  "El Salvador",
  "Escocia",
  "España",
  "Estados Unidos",
  "Francia",
  "Guatemala",
  "Honduras",
  "Inglaterra",
  "Irlanda",
  "Italia",
  "Japón",
  "México",
  "Nicaragua",
  "Panamá",
  "Paraguay",
  "Portugal",
  "Puerto Rico",
  "República Dominicana",
  "Uruguay",
  "Venezuela"
];

const UNIVERSIDADES_BASE = {
  "Perú": [
    "Universidad Andina del Cusco",
    "Universidad Autónoma de Ica",
    "Universidad Autónoma del Perú",
    "Universidad Católica Sedes Sapientiae",
    "Universidad Cesar Vallejo",
    "Universidad Científica del Sur",
    "Universidad Continental",
    "Universidad Nacional Federico Villarreal",
    "Universidad Nacional Mayor de San Marcos",
    "Universidad Norbert Wiener",
    "Universidad Peruana Cayetano Heredia",
    "Universidad Peruana de Ciencias Aplicadas",
    "Universidad Peruana Los Ándes",
    "Universidad Peruana Unión",
    "Universidad Privada del Norte",
    "Universidad Privada de Tacna",
    "Universidad Privada San Juan Bautista",
    "Universidad San Ignacio de Loyola",
    "Universidad Tecnológica del Perú"
  ],
  "Argentina": [
    "Pontificia Universidad Católica Argentina",
    "Universidad Católica de Salta",
    "Universidad de Buenos Aires",
    "Universidad de Mendoza",
    "Universidad Favaloro",
    "Universidad Maimónides",
    "Universidad Maza",
    "Universidad Nacional Arturo Jauretche",
    "Universidad Nacional de Córdoba",
    "Universidad Nacional de Entre Ríos",
    "Universidad Nacional de la Matanza",
    "Universidad Nacional de Tucumán",
    "Universidad Nacional de Villa Mercedes"
  ],
  "Chile": [
    "Pontificia Universidad Católica de Chile",
    "Universidad Católica de la Santísima Concepción",
    "Universidad Católica del Maule",
    "Universidad de Chile",
    "Universidad de Concepción",
    "Universidad de La Frontera",
    "Universidad de Magallanes",
    "Universidad de Santiago de Chile",
    "Universidad de Talca",
    "Universidad Nacional Andrés Bello"
  ],
  "Colombia": [
    "Pontificia Universidad Javeriana",
    "Universidad Autónoma de Manizales",
    "Universidad de Antioquia",
    "Universidad de La Sabana",
    "Universidad del Rosario",
    "Universidad del Valle",
    "Universidad Manuela Beltrán",
    "Universidad Nacional de Colombia"
  ],
  "España": [
    "Universidad Complutense de Madrid",
    "Universitat de València",
    "Universidad de Sevilla",
    "Universitat Internacional de Catalunya"
  ],
  "México": [
    "Benemérita Universidad Autónoma de Puebla",
    "Instituto Politécnico Nacional",
    "Universidad Anáhuac",
    "Universidad Autónoma de Nuevo León",
    "Universidad de Guadalajara",
    "Universidad del Valle de México",
    "Universidad La Salle",
    "Universidad Marista de Mérida",
    "Universidad Nacional Autónoma de México",
    "Universidad Popular Autónoma del Estado de Puebla"
  ]
};

const ASIGNATURAS_JUNIOR = [
  "Química y Bioquímica",
  "Anatomía humana/funcional",
  "Fisiología general/del ejercicio",
  "Biomecánica básica",
  "Estadística"
];

const ASIGNATURAS_SEMISENIOR_EXTRA = [
  "Fisiopatología",
  "Evaluación Musculoesquelética",
  "Kinesioterapia",
  "Terapia Manual",
  "Agentes Físicos",
  "Rehabilitación Musculoesquelética",
  "Evaluación Cardiorrespiratoria",
  "Rehabilitación Cardiorrespiratoria",
  "Evaluación Neurológica",
  "Rehabilitación Neurológica",
  "Salud Pública básica",
  "Ayudas técnicas",
  "Epidemiología"
];

const ASIGNATURAS_SENIOR_EXTRA = [
  "Casos clínicos de alteraciones musculoesqueléticas/deportivas",
  "Casos clínicos de alteraciones neurológicas",
  "Casos clínicos de alteraciones cardiorrespiratorias/UCI",
  "Salud Pública aplicada",
  "Investigación"
];

const ASIGNATURAS_ESPECIALISTA_EXTRA = [
  "Casos complejos en neurológica",
  "Casos complejos en musculoesquelética/deportiva",
  "Casos complejos en cardiorrespiratoria/UCI",
  "Casos complejos en pediatría",
  "Casos complejos en gerontología",
  "Casos complejos en oncología",
  "Salud pública avanzada",
  "Investigación avanzada"
];

const CONFIG_COMPETENCIAS = {
  Junior: {
    rango: "1° a 4° ciclo",
    ordenJerarquia: 1,
    modosPermitidos: ["bloque_basico", "mixto_basico"],
    asignaturas: [...ASIGNATURAS_JUNIOR]
  },
  Semisenior: {
    rango: "5° a 7° ciclo",
    ordenJerarquia: 2,
    modosPermitidos: [
      "bloque_basico",
      "bloque_intermedio",
      "mixto_basico",
      "mixto_intermedio"
    ],
    asignaturas: [...ASIGNATURAS_JUNIOR, ...ASIGNATURAS_SEMISENIOR_EXTRA]
  },
  Senior: {
    rango: "8° a 10° ciclo",
    ordenJerarquia: 3,
    modosPermitidos: [
      "bloque_basico",
      "bloque_intermedio",
      "bloque_avanzado",
      "mixto_basico",
      "mixto_intermedio",
      "mixto_avanzado"
    ],
    asignaturas: [
      ...ASIGNATURAS_JUNIOR,
      ...ASIGNATURAS_SEMISENIOR_EXTRA,
      ...ASIGNATURAS_SENIOR_EXTRA
    ]
  },
  Especialista: {
    rango: "Especialidad",
    ordenJerarquia: 4,
    modosPermitidos: [
      "bloque_basico",
      "bloque_intermedio",
      "bloque_avanzado",
      "mixto_basico",
      "mixto_intermedio",
      "mixto_avanzado",
      "especialista"
    ],
    asignaturas: [
      ...ASIGNATURAS_JUNIOR,
      ...ASIGNATURAS_SEMISENIOR_EXTRA,
      ...ASIGNATURAS_SENIOR_EXTRA,
      ...ASIGNATURAS_ESPECIALISTA_EXTRA
    ]
  }
};

const configModos = {
  bloque_basico: {
    tipo: "bloque",
    nombre: "Bloque Básico",
    etiquetaSelect: "Bloque Básico (20 × 1 pt)",
    conteoPorBloque: { basico: 20, intermedio: 0, avanzado: 0 },
    puntosPorNivel: { basico: 1, intermedio: 1, avanzado: 1 }
  },
  bloque_intermedio: {
    tipo: "bloque",
    nombre: "Bloque Intermedio",
    etiquetaSelect: "Bloque Intermedio (20 × 1 pt)",
    conteoPorBloque: { basico: 0, intermedio: 20, avanzado: 0 },
    puntosPorNivel: { basico: 1, intermedio: 1, avanzado: 1 }
  },
  bloque_avanzado: {
    tipo: "bloque",
    nombre: "Bloque Avanzado",
    etiquetaSelect: "Bloque Avanzado (20 × 1 pt)",
    conteoPorBloque: { basico: 0, intermedio: 0, avanzado: 20 },
    puntosPorNivel: { basico: 1, intermedio: 1, avanzado: 1 }
  },
  mixto_basico: {
    tipo: "mixto",
    nombre: "Mixto Básico",
    etiquetaSelect: "Mixto Básico (12B·1pt / 6I·2pt / 2A·3pt)",
    conteoPorBloque: { basico: 12, intermedio: 6, avanzado: 2 },
    puntosPorNivel: { basico: 1, intermedio: 2, avanzado: 3 }
  },
  mixto_intermedio: {
    tipo: "mixto",
    nombre: "Mixto Intermedio",
    etiquetaSelect: "Mixto Intermedio (4B·1pt / 12I·2pt / 4A·3pt)",
    conteoPorBloque: { basico: 4, intermedio: 12, avanzado: 4 },
    puntosPorNivel: { basico: 1, intermedio: 2, avanzado: 3 }
  },
  mixto_avanzado: {
    tipo: "mixto",
    nombre: "Mixto Avanzado",
    etiquetaSelect: "Mixto Avanzado (2B·1pt / 6I·2pt / 12A·3pt)",
    conteoPorBloque: { basico: 2, intermedio: 6, avanzado: 12 },
    puntosPorNivel: { basico: 1, intermedio: 2, avanzado: 3 }
  },
  especialista: {
    tipo: "especialista",
    nombre: "Especialista",
    etiquetaSelect: "Especialista (Casos complejos · 2I·2pt / 18A·3pt)",
    conteoPorBloque: { basico: 0, intermedio: 2, avanzado: 18 },
    puntosPorNivel: { basico: 1, intermedio: 2, avanzado: 3 }
  }
};

let perfilUsuario = null;
let pantallaAnterior = "config";
let intervaloCrono = null;
let segundosTranscurridos = 0;
let segundosPreguntaActual = 0;
let ultimoIntentoId = null;
let instanciaGrafico = null;

let estadoSesion = {
  competencia: "Junior",
  modoKey: "bloque_basico",
  modalidadAct: "Individual",
  codigoSala: "",
  asignatura: "todas",
  docenteElegido: "bueno",
  docenteResuelto: "bueno",
  preguntas: [],
  indiceActual: 0,
  respuestas: [],
  tiemposPorPregunta: [],
  marcadasRepaso: []
};

const pantallas = {
  onboarding: document.getElementById("pantalla-onboarding"),
  perfil: document.getElementById("pantalla-perfil"),
  config: document.getElementById("pantalla-config"),
  test: document.getElementById("pantalla-test"),
  resultados: document.getElementById("pantalla-resultados"),
  stats: document.getElementById("pantalla-stats")
};

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function obtenerBancoPreguntas() {
  if (typeof bancoPreguntas !== "undefined" && Array.isArray(bancoPreguntas)) {
    return bancoPreguntas;
  }
  if (typeof preguntasJunior !== "undefined" && Array.isArray(preguntasJunior)) {
    return preguntasJunior;
  }
  return [];
}

function mostrarPantalla(nombre) {
  Object.values(pantallas).forEach((el) => {
    if (el) el.classList.add("hidden");
  });
  if (pantallas[nombre]) {
    pantallas[nombre].classList.remove("hidden");
  }
  actualizarBarraUsuario();
}

function actualizarBarraUsuario() {
  const barra = document.getElementById("barra-usuario");
  const saludo = document.getElementById("saludo-usuario");
  if (!barra) return;
  if (!perfilUsuario) {
    barra.classList.add("hidden");
    return;
  }
  barra.classList.remove("hidden");
  if (saludo) {
    saludo.textContent = `${perfilUsuario.nombre} · ${perfilUsuario.condicion} · ${perfilUsuario.paisResidencia}`;
  }
}

function obtenerAsignaturasNivel(competencia) {
  return CONFIG_COMPETENCIAS[competencia]?.asignaturas || [...ASIGNATURAS_JUNIOR];
}

function actualizarOpcionesSegunCompetencia() {
  const selectComp = document.getElementById("select-competencia");
  if (!selectComp) return;

  const competencia = selectComp.value;
  const cfgComp = CONFIG_COMPETENCIAS[competencia] || CONFIG_COMPETENCIAS.Junior;

  const selectModo = document.getElementById("select-modo");
  if (selectModo) {
    const modoPrevio = selectModo.value;
    selectModo.innerHTML = "";

    cfgComp.modosPermitidos.forEach((modoKey) => {
      const modo = configModos[modoKey];
      if (!modo) return;
      const opt = document.createElement("option");
      opt.value = modoKey;
      opt.textContent = modo.etiquetaSelect;
      selectModo.appendChild(opt);
    });

    selectModo.value = cfgComp.modosPermitidos.includes(modoPrevio)
      ? modoPrevio
      : cfgComp.modosPermitidos[0];
  }

  const selectAsig = document.getElementById("select-asignaturas");
  if (selectAsig) {
    const asigPrevia = selectAsig.value;
    selectAsig.innerHTML = "";

    const optTodas = document.createElement("option");
    optTodas.value = "todas";
    optTodas.textContent = `Todas las asignaturas del nivel (${cfgComp.asignaturas.length})`;
    selectAsig.appendChild(optTodas);

    cfgComp.asignaturas.forEach((asig) => {
      const opt = document.createElement("option");
      opt.value = asig;
      opt.textContent = asig;
      selectAsig.appendChild(opt);
    });

    const valoresValidos = ["todas", ...cfgComp.asignaturas];
    selectAsig.value = valoresValidos.includes(asigPrevia) ? asigPrevia : "todas";
  }
}

function generarCodigoSala() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let sufijo = "";
  for (let i = 0; i < 6; i++) {
    sufijo += chars[Math.floor(Math.random() * chars.length)];
  }
  return `PTB-${sufijo}`;
}

function construirEnlaceInvitacion(codigoSala) {
  const codigoLimpio = (codigoSala || generarCodigoSala()).trim().toUpperCase();
  const url = new URL(window.location.href);
  url.searchParams.set("sala", codigoLimpio);
  return url.toString();
}

function sincronizarSalaGrupal(forzarNuevoCodigo = false) {
  const inputCodigo = document.getElementById("input-codigo-sala");
  const inputEnlace = document.getElementById("input-enlace-sala");
  if (!inputCodigo) return "";

  let codigo = inputCodigo.value.trim().toUpperCase();
  if (forzarNuevoCodigo || !codigo) {
    codigo = generarCodigoSala();
    inputCodigo.value = codigo;
  }

  if (inputEnlace) {
    inputEnlace.value = construirEnlaceInvitacion(codigo);
  }
  return codigo;
}

function inicializarConfiguracionDesdeUrl() {
  const params = new URLSearchParams(window.location.search);
  const salaParam = (params.get("sala") || "").trim().toUpperCase();
  const selectModalidad = document.getElementById("select-modalidad-act");
  const inputCodigo = document.getElementById("input-codigo-sala");
  const campoGrupo = document.getElementById("campo-grupo");

  if (salaParam) {
    if (selectModalidad) selectModalidad.value = "Grupal";
    if (inputCodigo) inputCodigo.value = salaParam;
    if (campoGrupo) campoGrupo.classList.remove("hidden");
    sincronizarSalaGrupal(false);
  } else if (inputCodigo) {
    inputCodigo.value = generarCodigoSala();
    const inputEnlace = document.getElementById("input-enlace-sala");
    if (inputEnlace) {
      inputEnlace.value = construirEnlaceInvitacion(inputCodigo.value);
    }
  }
}

function obtenerCatalogoUniversidades() {
  const custom = JSON.parse(localStorage.getItem(UNIS_CUSTOM_KEY) || "{}");
  const combinado = {};

  const todosLosPaises = new Set([
    ...LISTA_PAISES,
    ...Object.keys(UNIVERSIDADES_BASE),
    ...Object.keys(custom)
  ]);

  todosLosPaises.forEach((pais) => {
    const base = UNIVERSIDADES_BASE[pais] || [];
    const extra = custom[pais] || [];
    combinado[pais] = [...new Set([...base, ...extra])];
  });

  return combinado;
}

function registrarUniversidadEnCatalogo(pais, nombreUni) {
  const limpio = nombreUni.trim();
  if (!pais || !limpio) return;

  const custom = JSON.parse(localStorage.getItem(UNIS_CUSTOM_KEY) || "{}");
  const listaPais = custom[pais] || [];
  const yaExiste =
    (UNIVERSIDADES_BASE[pais] || []).some((u) => u.toLowerCase() === limpio.toLowerCase()) ||
    listaPais.some((u) => u.toLowerCase() === limpio.toLowerCase());

  if (!yaExiste) {
    listaPais.push(limpio);
    custom[pais] = listaPais;
    localStorage.setItem(UNIS_CUSTOM_KEY, JSON.stringify(custom));
  }
}

function poblarSelectPaises(selectEl, seleccionado = "Perú") {
  if (!selectEl) return;
  selectEl.innerHTML = "";
  LISTA_PAISES.forEach((pais) => {
    const opt = document.createElement("option");
    opt.value = pais;
    opt.textContent = pais;
    if (pais === seleccionado) opt.selected = true;
    selectEl.appendChild(opt);
  });
}

function poblarSelectUniversidades(selectUniEl, pais, cajaOtraEl, inputOtraEl, uniSeleccionada = "") {
  if (!selectUniEl) return;
  const catalogo = obtenerCatalogoUniversidades();
  const unis = catalogo[pais] || [];

  selectUniEl.innerHTML = "";
  unis.forEach((uni) => {
    const opt = document.createElement("option");
    opt.value = uni;
    opt.textContent = uni;
    if (uni === uniSeleccionada) opt.selected = true;
    selectUniEl.appendChild(opt);
  });

  const optOtra = document.createElement("option");
  optOtra.value = "__OTRA__";
  optOtra.textContent = "Otra universidad (escribir y agregar)";
  if (uniSeleccionada && !unis.includes(uniSeleccionada)) {
    optOtra.selected = true;
    if (inputOtraEl) inputOtraEl.value = uniSeleccionada;
    if (cajaOtraEl) cajaOtraEl.classList.remove("hidden");
  } else {
    if (inputOtraEl) inputOtraEl.value = "";
    if (cajaOtraEl) cajaOtraEl.classList.add("hidden");
  }
  selectUniEl.appendChild(optOtra);
}

function resolverUniversidadSeleccionada(pais, selectUniEl, inputOtraEl) {
  if (!selectUniEl) return "";
  if (selectUniEl.value === "__OTRA__") {
    const nuevaUni = (inputOtraEl?.value || "").trim();
    if (!nuevaUni) return "";
    registrarUniversidadEnCatalogo(pais, nuevaUni);
    return nuevaUni;
  }
  return selectUniEl.value;
}

function guardarPerfilEnStorage(datos) {
  perfilUsuario = datos;
  localStorage.setItem(PERFIL_KEY, JSON.stringify(datos));
}

function cargarPerfil() {
  actualizarOpcionesSegunCompetencia();
  inicializarConfiguracionDesdeUrl();

  const banco = obtenerBancoPreguntas();
  const avisoBancoEl = document.getElementById("aviso-banco");
  if (avisoBancoEl) {
    avisoBancoEl.textContent =
      `Banco cargado: ${banco.length} preguntas base. Cada nivel filtra su currículo y acumula contenidos previos; cada sesión genera 20 ítems con opciones aleatorizadas y registro de tiempo por pregunta.`;
  }

  const raw = localStorage.getItem(PERFIL_KEY);
  if (!raw) {
    poblarSelectPaises(document.getElementById("onb-pais-residencia"), "Perú");
    poblarSelectPaises(document.getElementById("onb-pais-estudios"), "Perú");
    poblarSelectUniversidades(
      document.getElementById("onb-universidad"),
      "Perú",
      document.getElementById("onb-otra-uni-box"),
      document.getElementById("onb-otra-uni-input")
    );
    mostrarPantalla("onboarding");
    return;
  }
  perfilUsuario = JSON.parse(raw);
  mostrarPantalla("config");
}

function formatearTiempo(seg) {
  const totalSeg = Math.max(0, Math.round(seg));
  const min = String(Math.floor(totalSeg / 60)).padStart(2, "0");
  const rest = String(totalSeg % 60).padStart(2, "0");
  return `${min}:${rest}`;
}

function actualizarTextoCronometro() {
  const el = document.getElementById("indicador-cronometro");
  if (!el) return;
  const segItem = String(segundosPreguntaActual).padStart(2, "0");
  el.textContent = `Tiempo sesión: ${formatearTiempo(segundosTranscurridos)} · Ítem: ${segItem}s`;
}

function iniciarCronometro() {
  detenerCronometro();
  segundosTranscurridos = 0;
  segundosPreguntaActual = 0;
  actualizarTextoCronometro();
  intervaloCrono = setInterval(() => {
    segundosTranscurridos += 1;
    segundosPreguntaActual += 1;
    actualizarTextoCronometro();
  }, 1000);
}

function detenerCronometro() {
  if (intervaloCrono) {
    clearInterval(intervaloCrono);
    intervaloCrono = null;
  }
}

function acumularTiempoPreguntaActual() {
  const idx = estadoSesion.indiceActual;
  estadoSesion.tiemposPorPregunta[idx] =
    (estadoSesion.tiemposPorPregunta[idx] || 0) + segundosPreguntaActual;
  segundosPreguntaActual = 0;
  actualizarTextoCronometro();
}

function ocultarPanelSalidaExamen() {
  document.getElementById("panel-salida-examen")?.classList.add("hidden");
}

function mostrarPanelSalidaExamen() {
  const panel = document.getElementById("panel-salida-examen");
  const texto = document.getElementById("texto-salida-examen");
  if (!panel) return;

  const respondidas = estadoSesion.respuestas.filter((r) => r !== undefined).length;
  const total = estadoSesion.preguntas.length;

  if (texto) {
    texto.textContent =
      `Has respondido ${respondidas} de ${total} preguntas. ¿Cómo deseas proceder con esta evaluación?`;
  }
  panel.classList.remove("hidden");
}

function abandonarExamenSinGuardar() {
  ocultarPanelSalidaExamen();
  detenerCronometro();
  segundosTranscurridos = 0;
  segundosPreguntaActual = 0;

  estadoSesion.preguntas = [];
  estadoSesion.indiceActual = 0;
  estadoSesion.respuestas = [];
  estadoSesion.tiemposPorPregunta = [];
  estadoSesion.marcadasRepaso = [];

  mostrarPantalla("config");
}

function culminarExamenAnticipado() {
  ocultarPanelSalidaExamen();
  acumularTiempoPreguntaActual();
  const chkRepaso = document.getElementById("chk-marcar-repaso");
  if (chkRepaso && estadoSesion.preguntas.length > 0) {
    estadoSesion.marcadasRepaso[estadoSesion.indiceActual] = Boolean(chkRepaso.checked);
  }
  mostrarResultados();
}

// Algoritmo Fisher-Yates sin sesgo para preguntas y opciones
function barajar(array) {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function prepararOpcionesAleatorias(pregunta) {
  const pares = pregunta.opciones.map((texto, idxOriginal) => ({
    texto,
    esCorrecta: idxOriginal === pregunta.respuestaCorrecta
  }));
  const mezcladas = barajar(pares);
  const idxCorrecto = mezcladas.findIndex((item) => item.esCorrecta);
  return {
    opcionesAleatorias: mezcladas.map((item) => item.texto),
    indiceCorrectoAleatorio: idxCorrecto >= 0 ? idxCorrecto : 0
  };
}

function inferirNivelCompetenciaPregunta(pregunta) {
  if (pregunta.nivelCompetencia) {
    return normalizarTexto(pregunta.nivelCompetencia);
  }
  const asigNorm = normalizarTexto(pregunta.asignatura || "");
  if (ASIGNATURAS_ESPECIALISTA_EXTRA.some((a) => normalizarTexto(a) === asigNorm)) {
    return "especialista";
  }
  if (ASIGNATURAS_SENIOR_EXTRA.some((a) => normalizarTexto(a) === asigNorm)) {
    return "senior";
  }
  if (ASIGNATURAS_SEMISENIOR_EXTRA.some((a) => normalizarTexto(a) === asigNorm)) {
    return "semisenior";
  }
  return "junior";
}

function coincideAsignatura(preguntaAsignatura, asignaturaObjetivo) {
  if (!asignaturaObjetivo || asignaturaObjetivo === "todas") return true;
  const pNorm = normalizarTexto(preguntaAsignatura);
  const objNorm = normalizarTexto(asignaturaObjetivo);
  if (!pNorm || !objNorm) return false;
  if (pNorm === objNorm) return true;

  // Permite coincidencia cuando el selector tiene "anatomia humana funcional" y el banco tiene "anatomia" o viceversa
  const tokensObj = objNorm.split(" ").filter((t) => t.length >= 4);
  const tokensP = pNorm.split(" ").filter((t) => t.length >= 4);
  if (tokensObj.length > 0 && tokensP.length > 0) {
    if (pNorm.startsWith(objNorm) || objNorm.startsWith(pNorm)) {
      return true;
    }
  }
  return false;
}

function obtenerPoolAcumulado(competencia, asignatura) {
  const banco = obtenerBancoPreguntas();
  const claveComp = normalizarTexto(competencia || "Junior");
  const ordenLimite =
    CONFIG_COMPETENCIAS[competencia]?.ordenJerarquia ||
    ORDEN_COMPETENCIA[claveComp] ||
    1;
  const asignaturasPermitidasNivel = obtenerAsignaturasNivel(competencia);

  const acumuladoNiveles = banco.filter((p) => {
    const nivelP = inferirNivelCompetenciaPregunta(p);
    const ordenP = ORDEN_COMPETENCIA[nivelP];
    if (ordenP !== undefined) {
      return ordenP <= ordenLimite;
    }
    return asignaturasPermitidasNivel.some((a) => coincideAsignatura(p.asignatura, a));
  });

  if (asignatura === "todas") {
    const filtradasPorNivel = acumuladoNiveles.filter((p) =>
      asignaturasPermitidasNivel.some((a) => coincideAsignatura(p.asignatura, a))
    );
    return filtradasPorNivel.length > 0 ? filtradasPorNivel : acumuladoNiveles;
  }

  const filtradasAsignatura = acumuladoNiveles.filter((p) =>
    coincideAsignatura(p.asignatura, asignatura)
  );

  // Si en el nivel no hubo coincidencias exactas, busca solo dentro de esa misma asignatura en el banco
  if (filtradasAsignatura.length > 0) {
    return filtradasAsignatura;
  }

  return banco.filter((p) => coincideAsignatura(p.asignatura, asignatura));
}

function construirTest(competencia, asignatura, modoKey) {
  const banco = obtenerBancoPreguntas();
  if (!banco.length) return [];

  const esAsignaturaUnica = asignatura && asignatura !== "todas";
  const modo = configModos[modoKey] || configModos.bloque_basico;
  const seleccion = [];
  const poolBase = obtenerPoolAcumulado(competencia, asignatura);

  if (esAsignaturaUnica && poolBase.length === 0) {
    return [];
  }

  const respaldoNivel = esAsignaturaUnica
    ? poolBase
    : obtenerPoolAcumulado(competencia, "todas");

  for (const [bloque, cantidad] of Object.entries(modo.conteoPorBloque)) {
    if (cantidad === 0) continue;

    const bloqueNorm = normalizarTexto(bloque);
    let candidatas = poolBase.filter((p) => normalizarTexto(p.bloque) === bloqueNorm);

    if (candidatas.length < cantidad && !esAsignaturaUnica) {
      const complementoNivel = respaldoNivel.filter(
        (p) =>
          normalizarTexto(p.bloque) === bloqueNorm &&
          !candidatas.some((c) => c.id === p.id)
      );
      candidatas = [...candidatas, ...complementoNivel];
    }

    const baseBloque =
      candidatas.length > 0
        ? candidatas
        : poolBase.length > 0
        ? poolBase
        : esAsignaturaUnica
        ? []
        : banco;

    if (!baseBloque.length) continue;

    for (let i = 0; i < cantidad; i++) {
      const mezclada = barajar(baseBloque);
      const item = mezclada[i % mezclada.length];
      const { opcionesAleatorias, indiceCorrectoAleatorio } = prepararOpcionesAleatorias(item);

      seleccion.push({
        ...item,
        opciones: opcionesAleatorias,
        respuestaCorrecta: indiceCorrectoAleatorio,
        valorPuntos: modo.puntosPorNivel[bloque]
      });
    }
  }

  return barajar(seleccion).slice(0, TOTAL_PREGUNTAS);
}

function renderizarMultimedia(pregunta) {
  const box = document.getElementById("contenedor-multimedia");
  if (!box) return;
  box.innerHTML = "";
  let tieneMedia = false;

  if (pregunta.imagen) {
    const img = document.createElement("img");
    img.src = pregunta.imagen;
    img.alt = pregunta.altImagen || `Recurso visual de ${pregunta.asignatura}`;
    box.appendChild(img);
    tieneMedia = true;
  }

  if (pregunta.audio) {
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = pregunta.audio;
    box.appendChild(audio);
    tieneMedia = true;
  }

  if (pregunta.video) {
    const video = document.createElement("video");
    video.controls = true;
    video.src = pregunta.video;
    box.appendChild(video);
    tieneMedia = true;
  }

  box.classList.toggle("hidden", !tieneMedia);
}

function renderizarPregunta() {
  const idx = estadoSesion.indiceActual;
  const pregunta = estadoSesion.preguntas[idx];
  const total = estadoSesion.preguntas.length;
  if (!pregunta) return;

  ocultarPanelSalidaExamen();
  segundosPreguntaActual = 0;
  actualizarTextoCronometro();

  const indProg = document.getElementById("indicador-progreso");
  if (indProg) indProg.textContent = `Pregunta ${idx + 1} de ${total}`;

  const etiquetaSala =
    estadoSesion.modalidadAct === "Grupal" && estadoSesion.codigoSala
      ? ` · Sala: ${estadoSesion.codigoSala}`
      : "";

  const indEtiq = document.getElementById("indicador-etiquetas");
  if (indEtiq) {
    indEtiq.textContent =
      `${estadoSesion.competencia} · ${estadoSesion.modalidadAct}${etiquetaSala} · ${pregunta.asignatura} · ${String(pregunta.bloque || "").toUpperCase()} (${pregunta.valorPuntos} pt${pregunta.valorPuntos > 1 ? "s" : ""})`;
  }

  const enunciadoEl = document.getElementById("enunciado-pregunta");
  if (enunciadoEl) enunciadoEl.textContent = pregunta.enunciado;

  renderizarMultimedia(pregunta);

  const chkRepaso = document.getElementById("chk-marcar-repaso");
  if (chkRepaso) {
    chkRepaso.checked = Boolean(estadoSesion.marcadasRepaso[idx]);
    chkRepaso.onchange = () => {
      estadoSesion.marcadasRepaso[idx] = chkRepaso.checked;
    };
  }

  const contenedor = document.getElementById("contenedor-opciones");
  const btnSiguiente = document.getElementById("btn-siguiente");
  const respuestaPrevia = estadoSesion.respuestas[idx];

  if (btnSiguiente) {
    btnSiguiente.disabled = respuestaPrevia === undefined;
    btnSiguiente.textContent = idx === total - 1 ? "Finalizar evaluación" : "Siguiente";
  }

  if (contenedor) {
    contenedor.innerHTML = "";
    pregunta.opciones.forEach((textoOp, opIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (respuestaPrevia === opIdx) btn.classList.add("selected");
      btn.textContent = textoOp;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        estadoSesion.respuestas[idx] = opIdx;
        if (btnSiguiente) btnSiguiente.disabled = false;
      });
      contenedor.appendChild(btn);
    });
  }
}

function calcularMetricasProporcion(aciertos, puntajeObtenido, puntajeMaximo, totalEvaluadas, tiempoSegundos) {
  const minutos = Math.max(tiempoSegundos / 60, 1 / 60);
  const aciertosPorMinuto = Number((aciertos / minutos).toFixed(2));
  const puntosPorMinuto = Number((puntajeObtenido / minutos).toFixed(2));

  const tiempoReferencia = Math.max(1, totalEvaluadas * SEGUNDOS_REF_POR_PREGUNTA);
  const precision = puntajeMaximo > 0 ? puntajeObtenido / puntajeMaximo : 0;
  const factorVelocidad = Math.min(1, tiempoReferencia / Math.max(tiempoSegundos, 1));
  const indiceEficacia = Number((precision * (0.65 + 0.35 * factorVelocidad) * 100).toFixed(1));

  return {
    aciertosPorMinuto,
    puntosPorMinuto,
    indiceEficacia
  };
}

function calcularResultado() {
  let puntajeObtenido = 0;
  let puntajeMaximo = 0;
  let aciertos = 0;

  const statsBloque = {
    basico: { aciertos: 0, total: 0 },
    intermedio: { aciertos: 0, total: 0 },
    avanzado: { aciertos: 0, total: 0 }
  };

  const esSalidaAnticipada = estadoSesion.respuestas.some((r) => r === undefined);
  const indicesEvaluados = esSalidaAnticipada
    ? estadoSesion.preguntas
        .map((_, idx) => idx)
        .filter((idx) => estadoSesion.respuestas[idx] !== undefined)
    : estadoSesion.preguntas.map((_, idx) => idx);

  const detalleItems = indicesEvaluados.map((idx) => {
    const p = estadoSesion.preguntas[idx];
    const ptsItem = Number(p.valorPuntos) || 1;
    puntajeMaximo += ptsItem;

    const bloqueKey = normalizarTexto(p.bloque);
    if (!statsBloque[bloqueKey]) {
      statsBloque[bloqueKey] = { aciertos: 0, total: 0 };
    }
    statsBloque[bloqueKey].total += 1;

    const esCorrecta = estadoSesion.respuestas[idx] === p.respuestaCorrecta;
    if (esCorrecta) {
      aciertos += 1;
      puntajeObtenido += ptsItem;
      statsBloque[bloqueKey].aciertos += 1;
    }

    return {
      questionId: p.id || `item_${idx + 1}`,
      enunciado: p.enunciado,
      asignatura: p.asignatura,
      bloque: p.bloque,
      esCorrecta,
      tiempoSegundos: estadoSesion.tiemposPorPregunta[idx] || 0,
      marcadaRepaso: Boolean(estadoSesion.marcadasRepaso[idx])
    };
  });

  const totalEvaluadas = indicesEvaluados.length;
  const totalPlanificadas = estadoSesion.preguntas.length;
  const porcentaje =
    puntajeMaximo > 0 ? Number(((puntajeObtenido / puntajeMaximo) * 100).toFixed(1)) : 0;
  const tiempoPromedioItem =
    totalEvaluadas > 0 ? Number((segundosTranscurridos / totalEvaluadas).toFixed(1)) : 0;

  const proporcion = calcularMetricasProporcion(
    aciertos,
    puntajeObtenido,
    puntajeMaximo,
    totalEvaluadas,
    segundosTranscurridos
  );

  return {
    aciertos,
    total: totalEvaluadas,
    totalPlanificadas,
    esSalidaAnticipada,
    puntajeObtenido,
    puntajeMaximo,
    porcentaje,
    tiempoSegundos: segundosTranscurridos,
    tiempoPromedioItem,
    aciertosPorMinuto: proporcion.aciertosPorMinuto,
    puntosPorMinuto: proporcion.puntosPorMinuto,
    indiceEficacia: proporcion.indiceEficacia,
    statsBloque,
    detalleItems
  };
}

function obtenerBloqueConMenorLogro(statsBloque) {
  const nombres = {
    basico: "básico (Recordar/Comprender)",
    intermedio: "intermedio (Aplicar/Analizar)",
    avanzado: "avanzado (Evaluar/Crear)"
  };

  let bloqueObjetivo = "basico";
  let menorTasa = Infinity;

  ["basico", "intermedio", "avanzado"].forEach((clave) => {
    const datos = statsBloque[clave];
    if (datos && datos.total > 0) {
      const tasa = datos.aciertos / datos.total;
      if (tasa < menorTasa) {
        menorTasa = tasa;
        bloqueObjetivo = clave;
      }
    }
  });

  return nombres[bloqueObjetivo];
}

function generarFeedbackAvatar(docente, resultado) {
  const { porcentaje, tiempoSegundos, aciertosPorMinuto, statsBloque } = resultado;
  const nivelDesempeno = porcentaje >= 80 ? "alto" : porcentaje >= 50 ? "medio" : "bajo";
  const focoBloque = obtenerBloqueConMenorLogro(statsBloque);
  const ritmoTxt = `${aciertosPorMinuto} aciertos/min · ${formatearTiempo(tiempoSegundos)}`;
  const contexto = `En modo ${estadoSesion.modalidadAct} (${ritmoTxt}) y nivel ${estadoSesion.competencia}`;
  const nombre = perfilUsuario?.nombre || "participante";

  if (docente === "bueno") {
    if (nivelDesempeno === "alto") {
      return `¡Muy buen trabajo, ${nombre}! ${contexto} alcanzaste ${porcentaje}%. Mantén ese criterio y como siguiente paso afina el nivel ${focoBloque}.`;
    }
    if (nivelDesempeno === "medio") {
      return `Buen progreso, ${nombre}. ${contexto} obtuviste ${porcentaje}%. Vas por buen camino; reforzar el nivel ${focoBloque} te dará mayor solidez clínica.`;
    }
    return `No te desanimes, ${nombre}. ${contexto} lograste ${porcentaje}%. Todos avanzamos por etapas; empecemos fortaleciendo el nivel ${focoBloque}.`;
  }

  if (nivelDesempeno === "alto") {
    return `No bajes la guardia, ${nombre}: ${contexto} sacaste ${porcentaje}%. El resultado es decente, pero si descuidas el nivel ${focoBloque}, te pasará factura.`;
  }
  if (nivelDesempeno === "medio") {
    return `A medias no alcanza, ${nombre}: ${contexto} quedaste en ${porcentaje}%. Tu punto flaco está en el nivel ${focoBloque} y ahí no puedes dudar.`;
  }
  return `Muy por debajo de lo esperado, ${nombre}: ${contexto} apenas sumaste ${porcentaje}%. Revisa a fondo el nivel ${focoBloque} antes de volver a intentarlo.`;
}

function guardarIntento(resultado) {
  const historial = JSON.parse(localStorage.getItem(STATS_KEY) || "[]");
  const id = `INT_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  ultimoIntentoId = id;

  const registro = {
    id,
    fecha: new Date().toLocaleString("es-PE"),
    usuario: perfilUsuario?.nombre || "Usuario",
    condicion: perfilUsuario?.condicion || "",
    paisResidencia: perfilUsuario?.paisResidencia || "",
    paisEstudios: perfilUsuario?.paisEstudios || "",
    universidad: perfilUsuario?.universidad || "",
    competencia: estadoSesion.competencia,
    modalidadAct: estadoSesion.modalidadAct,
    codigoSala: estadoSesion.modalidadAct === "Grupal" ? estadoSesion.codigoSala : "",
    asignatura: estadoSesion.asignatura,
    modo: configModos[estadoSesion.modoKey]?.nombre || estadoSesion.modoKey,
    docente: estadoSesion.docenteResuelto,
    aciertos: resultado.aciertos,
    total: resultado.total,
    totalPlanificadas: resultado.totalPlanificadas,
    esSalidaAnticipada: resultado.esSalidaAnticipada,
    puntajeObtenido: resultado.puntajeObtenido,
    puntajeMaximo: resultado.puntajeMaximo,
    porcentaje: resultado.porcentaje,
    tiempoSegundos: resultado.tiempoSegundos,
    tiempoPromedioItem: resultado.tiempoPromedioItem,
    aciertosPorMinuto: resultado.aciertosPorMinuto,
    puntosPorMinuto: resultado.puntosPorMinuto,
    indiceEficacia: resultado.indiceEficacia,
    statsBloque: resultado.statsBloque,
    detalleItems: resultado.detalleItems,
    temaSolicitado: ""
  };

  historial.push(registro);
  localStorage.setItem(STATS_KEY, JSON.stringify(historial));
  return registro;
}

function renderizarComparativaGrupal(intentoActual) {
  const box = document.getElementById("bloque-grupal-resultados");
  if (!box) return;

  if (estadoSesion.modalidadAct !== "Grupal") {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }

  const historial = JSON.parse(localStorage.getItem(STATS_KEY) || "[]");
  const participantesSala = historial.filter(
    (h) => h.modalidadAct === "Grupal" && h.codigoSala === intentoActual.codigoSala
  );

  const ordenados = [...participantesSala].sort((a, b) => {
    const ritA = a.aciertosPorMinuto ?? (a.aciertos / Math.max(a.tiempoSegundos / 60, 1 / 60));
    const ritB = b.aciertosPorMinuto ?? (b.aciertos / Math.max(b.tiempoSegundos / 60, 1 / 60));
    const ptsMinA = a.puntosPorMinuto ?? (a.puntajeObtenido / Math.max(a.tiempoSegundos / 60, 1 / 60));
    const ptsMinB = b.puntosPorMinuto ?? (b.puntajeObtenido / Math.max(b.tiempoSegundos / 60, 1 / 60));
    const efA = a.indiceEficacia ?? a.porcentaje;
    const efB = b.indiceEficacia ?? b.porcentaje;

    return ritB - ritA || ptsMinB - ptsMinA || efB - efA || a.tiempoSegundos - b.tiempoSegundos;
  });

  const ganador = ordenados[0] || intentoActual;
  const enlaceSala = construirEnlaceInvitacion(intentoActual.codigoSala);

  const filas = ordenados
    .map((p, i) => {
      const marcaActual = p.id === intentoActual.id ? " (tú)" : "";
      const corona = i === 0 ? " · Ganador por proporción aciertos/puntaje vs. tiempo" : "";
      return `<li><strong>#${i + 1} ${p.usuario}</strong>${marcaActual}${corona}: ${p.aciertos}/${p.total} aciertos (${p.puntajeObtenido} pts) en ${formatearTiempo(p.tiempoSegundos)} · <strong>${p.aciertosPorMinuto} aciertos/min</strong> (${p.puntosPorMinuto} pts/min)</li>`;
    })
    .join("");

  box.classList.remove("hidden");
  box.innerHTML = `
    <strong>Competencia grupal — Sala ${intentoActual.codigoSala}:</strong><br/>
    <span>Ganador actual: <strong>${ganador.usuario}</strong> (${ganador.aciertosPorMinuto} aciertos/min · ${ganador.puntosPorMinuto} pts/min).</span><br/>
    <span class="helper-text">Enlace de invitación: ${enlaceSala}</span>
    <ol style="margin-left: 20px; margin-top: 6px;">${filas}</ol>
  `;
}

function renderizarDetalleTiemposUsuario(resultado) {
  const box = document.getElementById("detalle-tiempos-dificultad");
  if (!box) return;

  if (!resultado.detalleItems.length) {
    box.innerHTML = `
      <strong>Análisis de tiempo de demora y refuerzo:</strong><br/>
      Tiempo total: <strong>${formatearTiempo(resultado.tiempoSegundos)}</strong> · Sin preguntas respondidas para analizar.
    `;
    return;
  }

  const masLentas = [...resultado.detalleItems]
    .sort((a, b) => b.tiempoSegundos - a.tiempoSegundos)
    .slice(0, 3);

  const marcadas = resultado.detalleItems.filter((item) => item.marcadaRepaso).length;

  const listaLentas = masLentas
    .map(
      (item) =>
        `<li><strong>${item.asignatura}</strong> (${item.bloque}) — ${item.tiempoSegundos}s · ${item.esCorrecta ? "Acierto" : "Error"}</li>`
    )
    .join("");

  box.innerHTML = `
    <strong>Análisis de tiempo de demora y refuerzo:</strong><br/>
    Tiempo total: <strong>${formatearTiempo(resultado.tiempoSegundos)}</strong> · Promedio por pregunta: <strong>${resultado.tiempoPromedioItem}s</strong> · Marcadas para repaso: <strong>${marcadas}</strong>
    <ul style="margin-left: 18px; margin-top: 6px;">${listaLentas}</ul>
  `;
}

function mostrarResultados() {
  detenerCronometro();
  const resultado = calcularResultado();

  estadoSesion.docenteResuelto =
    estadoSesion.docenteElegido === "azar"
      ? Math.random() < 0.5
        ? "bueno"
        : "malo"
      : estadoSesion.docenteElegido;

  const intentoGuardado = guardarIntento(resultado);

  const inputTema = document.getElementById("input-tema-solicitado");
  if (inputTema) inputTema.value = "";

  const avisoTemaPro = document.getElementById("aviso-tema-pro");
  if (avisoTemaPro) {
    avisoTemaPro.classList.add("hidden");
    avisoTemaPro.textContent = "";
  }

  const infoSala =
    estadoSesion.modalidadAct === "Grupal"
      ? `<br/><strong>Sala grupal:</strong> ${intentoGuardado.codigoSala} · <strong>Participante:</strong> ${intentoGuardado.usuario}`
      : "";

  const estadoSalidaTxt = resultado.esSalidaAnticipada
    ? ` · <em>Culminado anticipadamente (${resultado.total}/${resultado.totalPlanificadas} respondidas)</em>`
    : "";

  const resPuntaje = document.getElementById("resumen-puntaje");
  if (resPuntaje) {
    resPuntaje.innerHTML = `
      <strong>Puntaje:</strong> ${resultado.puntajeObtenido} / ${resultado.puntajeMaximo} pts (${resultado.porcentaje}%) ·
      <strong>Aciertos:</strong> ${resultado.aciertos}/${resultado.total} ·
      <strong>Tiempo total:</strong> ${formatearTiempo(resultado.tiempoSegundos)} (prom. ${resultado.tiempoPromedioItem}s/ítem)${estadoSalidaTxt}<br/>
      <strong>Proporción tiempo/logro:</strong> ${resultado.aciertosPorMinuto} aciertos/min · ${resultado.puntosPorMinuto} pts/min · Índice eficacia: ${resultado.indiceEficacia}%<br/>
      <strong>Evaluación:</strong> ${estadoSesion.competencia} · ${configModos[estadoSesion.modoKey]?.nombre || estadoSesion.modoKey} · ${estadoSesion.modalidadAct}${infoSala}
    `;
  }

  renderizarComparativaGrupal(intentoGuardado);

  const tarjeta = document.getElementById("tarjeta-avatar");
  if (tarjeta) tarjeta.classList.toggle("malo", estadoSesion.docenteResuelto === "malo");

  const avatarBadge = document.getElementById("avatar-badge");
  if (avatarBadge) {
    avatarBadge.textContent =
      estadoSesion.docenteResuelto === "malo"
        ? "Docente: Profesor Malo"
        : "Docente: Profesor Bueno";
  }

  const mensajeAvatar = document.getElementById("mensaje-avatar");
  if (mensajeAvatar) {
    mensajeAvatar.textContent = generarFeedbackAvatar(estadoSesion.docenteResuelto, resultado);
  }

  const detalleBloques = document.getElementById("detalle-bloques");
  if (detalleBloques) {
    detalleBloques.innerHTML = `
      <strong>Desglose por nivel de complejidad:</strong><br/>
      Básico: ${resultado.statsBloque.basico.aciertos}/${resultado.statsBloque.basico.total} ·
      Intermedio: ${resultado.statsBloque.intermedio.aciertos}/${resultado.statsBloque.intermedio.total} ·
      Avanzado: ${resultado.statsBloque.avanzado.aciertos}/${resultado.statsBloque.avanzado.total}
    `;
  }

  renderizarDetalleTiemposUsuario(resultado);
  mostrarPantalla("resultados");
}

function renderizarGraficoProgresion(historial) {
  const ctx = document.getElementById("grafico-progresion");
  if (!ctx || typeof Chart === "undefined") return;

  if (instanciaGrafico) {
    instanciaGrafico.destroy();
  }

  const etiquetas = historial.map((_, i) => `Intento ${i + 1}`);
  const datosPorcentaje = historial.map((h) => h.porcentaje);

  instanciaGrafico = new Chart(ctx, {
    type: "line",
    data: {
      labels: etiquetas,
      datasets: [
        {
          label: "% de logro por evaluación",
          data: datosPorcentaje,
          borderColor: "#0f766e",
          backgroundColor: "rgba(15, 118, 110, 0.15)",
          tension: 0.25,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: {
            callback: (val) => `${val}%`
          }
        }
      }
    }
  });
}

function renderizarDificultadPreguntas(historial) {
  const contenedor = document.getElementById("analisis-dificultad-preguntas");
  if (!contenedor) return;

  const mapaPreguntas = new Map();

  historial.forEach((intento) => {
    if (!Array.isArray(intento.detalleItems)) return;
    intento.detalleItems.forEach((item) => {
      const clave = item.questionId || item.enunciado;
      if (!mapaPreguntas.has(clave)) {
        mapaPreguntas.set(clave, {
          enunciado: item.enunciado,
          asignatura: item.asignatura,
          bloque: item.bloque,
          veces: 0,
          errores: 0,
          sumaTiempo: 0,
          marcasRepaso: 0
        });
      }
      const acc = mapaPreguntas.get(clave);
      acc.veces += 1;
      if (!item.esCorrecta) acc.errores += 1;
      acc.sumaTiempo += item.tiempoSegundos || 0;
      if (item.marcadaRepaso) acc.marcasRepaso += 1;
    });
  });

  const lista = [...mapaPreguntas.values()].map((p) => ({
    ...p,
    tasaError: p.veces > 0 ? Number(((p.errores / p.veces) * 100).toFixed(1)) : 0,
    tiempoPromedio: p.veces > 0 ? Number((p.sumaTiempo / p.veces).toFixed(1)) : 0
  }));

  if (lista.length === 0) {
    contenedor.innerHTML = "";
    return;
  }

  const topError = [...lista].sort((a, b) => b.tasaError - a.tasaError || b.errores - a.errores).slice(0, 3);
  const topTiempo = [...lista].sort((a, b) => b.tiempoPromedio - a.tiempoPromedio).slice(0, 3);

  const htmlError = topError
    .map(
      (p) =>
        `<li><strong>${p.asignatura}</strong> (${p.bloque}) — ${p.tasaError}% error (${p.errores}/${p.veces}) · prom. ${p.tiempoPromedio}s</li>`
    )
    .join("");

  const htmlTiempo = topTiempo
    .map(
      (p) =>
        `<li><strong>${p.asignatura}</strong> (${p.bloque}) — prom. ${p.tiempoPromedio}s · ${p.tasaError}% error</li>`
    )
    .join("");

  contenedor.innerHTML = `
    <strong>Preguntas con mayor dificultad (error y tiempo de demora):</strong>
    <div class="grid-2" style="margin-top: 6px;">
      <div>
        <span><em>Mayor tasa de error:</em></span>
        <ul style="margin-left: 18px; margin-top: 4px;">${htmlError}</ul>
      </div>
      <div>
        <span><em>Mayor tiempo promedio de demora:</em></span>
        <ul style="margin-left: 18px; margin-top: 4px;">${htmlTiempo}</ul>
      </div>
    </div>
  `;
}

function mostrarEstadisticas() {
  const historial = JSON.parse(localStorage.getItem(STATS_KEY) || "[]");
  const resumenEl = document.getElementById("resumen-general-stats");
  const analisisEl = document.getElementById("analisis-complejidad");
  const historialEl = document.getElementById("historial-intentos");
  const dificultadEl = document.getElementById("analisis-dificultad-preguntas");

  if (historial.length === 0) {
    if (resumenEl) resumenEl.innerHTML = "<p>Aún no hay evaluaciones registradas en este navegador.</p>";
    if (analisisEl) analisisEl.innerHTML = "";
    if (dificultadEl) dificultadEl.innerHTML = "";
    if (historialEl) historialEl.innerHTML = "";
    if (instanciaGrafico) {
      instanciaGrafico.destroy();
      instanciaGrafico = null;
    }
    mostrarPantalla("stats");
    return;
  }

  const promedio = (
    historial.reduce((acc, item) => acc + item.porcentaje, 0) / historial.length
  ).toFixed(1);

  const ritmoPromedio = (
    historial.reduce((acc, item) => acc + (item.aciertosPorMinuto || 0), 0) / historial.length
  ).toFixed(2);

  if (resumenEl) {
    resumenEl.innerHTML = `
      <strong>Evaluaciones realizadas:</strong> ${historial.length} ·
      <strong>Promedio de logro:</strong> ${promedio}% ·
      <strong>Ritmo promedio:</strong> ${ritmoPromedio} aciertos/min
    `;
  }

  const acumBloques = {
    basico: { aciertos: 0, total: 0 },
    intermedio: { aciertos: 0, total: 0 },
    avanzado: { aciertos: 0, total: 0 }
  };

  historial.forEach((h) => {
    if (!h.statsBloque) return;
    ["basico", "intermedio", "avanzado"].forEach((b) => {
      acumBloques[b].aciertos += h.statsBloque[b]?.aciertos || 0;
      acumBloques[b].total += h.statsBloque[b]?.total || 0;
    });
  });

  const formatoBloque = (etiqueta, b) => {
    const pct = b.total > 0 ? ((b.aciertos / b.total) * 100).toFixed(1) : "0.0";
    return `<li><strong>${etiqueta}:</strong> ${b.aciertos} aciertos de ${b.total} preguntas (${pct}%)</li>`;
  };

  if (analisisEl) {
    analisisEl.innerHTML = `
      <strong>Análisis acumulado por nivel de complejidad:</strong>
      <ul style="margin-left: 18px; margin-top: 6px;">
        ${formatoBloque("Básico", acumBloques.basico)}
        ${formatoBloque("Intermedio", acumBloques.intermedio)}
        ${formatoBloque("Avanzado", acumBloques.avanzado)}
      </ul>
    `;
  }

  renderizarDificultadPreguntas(historial);
  renderizarGraficoProgresion(historial);

  if (historialEl) {
    const filas = [...historial]
      .reverse()
      .map(
        (h) => `
        <div class="stat-row">
          <strong>${h.competencia}</strong> · ${h.modo} · ${h.modalidadAct}${h.codigoSala ? ` (${h.codigoSala})` : ""}${h.esSalidaAnticipada ? " · <em>Salida anticipada</em>" : ""}<br/>
          <span>${h.puntajeObtenido}/${h.puntajeMaximo} pts (${h.porcentaje}%) · ${formatearTiempo(h.tiempoSegundos)} · ${h.aciertosPorMinuto || 0} aciertos/min · ${h.fecha}</span>
        </div>`
      )
      .join("");

    historialEl.innerHTML = `<strong>Historial reciente:</strong>${filas}`;
  }

  mostrarPantalla("stats");
}

// Eventos Onboarding
document.getElementById("onb-pais-estudios")?.addEventListener("change", (e) => {
  poblarSelectUniversidades(
    document.getElementById("onb-universidad"),
    e.target.value,
    document.getElementById("onb-otra-uni-box"),
    document.getElementById("onb-otra-uni-input")
  );
});

document.getElementById("onb-universidad")?.addEventListener("change", (e) => {
  document
    .getElementById("onb-otra-uni-box")
    ?.classList.toggle("hidden", e.target.value !== "__OTRA__");
});

document.getElementById("form-onboarding")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("onb-nombre").value.trim();
  const condicion = document.getElementById("onb-condicion").value;
  const paisResidencia = document.getElementById("onb-pais-residencia").value;
  const paisEstudios = document.getElementById("onb-pais-estudios").value;
  const universidad = resolverUniversidadSeleccionada(
    paisEstudios,
    document.getElementById("onb-universidad"),
    document.getElementById("onb-otra-uni-input")
  );
  const errorEl = document.getElementById("onb-error");

  if (!nombre || !paisResidencia || !paisEstudios || !universidad) {
    if (errorEl) {
      errorEl.textContent =
        "Completa tu nombre/nickname, países y universidad de estudios (o escríbela si elegiste 'Otra').";
    }
    return;
  }

  if (errorEl) errorEl.textContent = "";
  guardarPerfilEnStorage({
    nombre,
    condicion,
    paisResidencia,
    paisEstudios,
    universidad
  });
  mostrarPantalla("config");
});

// Eventos Perfil
document.getElementById("btn-abrir-perfil")?.addEventListener("click", () => {
  if (!perfilUsuario) return;
  pantallaAnterior = "config";
  document.getElementById("perf-nombre").value = perfilUsuario.nombre || "";
  document.getElementById("perf-condicion").value = perfilUsuario.condicion || "Estudiante";
  poblarSelectPaises(
    document.getElementById("perf-pais-residencia"),
    perfilUsuario.paisResidencia || "Perú"
  );
  poblarSelectPaises(
    document.getElementById("perf-pais-estudios"),
    perfilUsuario.paisEstudios || "Perú"
  );
  poblarSelectUniversidades(
    document.getElementById("perf-universidad"),
    perfilUsuario.paisEstudios || "Perú",
    document.getElementById("perf-otra-uni-box"),
    document.getElementById("perf-otra-uni-input"),
    perfilUsuario.universidad || ""
  );
  const perfError = document.getElementById("perf-error");
  if (perfError) perfError.textContent = "";
  mostrarPantalla("perfil");
});

document.getElementById("perf-pais-estudios")?.addEventListener("change", (e) => {
  poblarSelectUniversidades(
    document.getElementById("perf-universidad"),
    e.target.value,
    document.getElementById("perf-otra-uni-box"),
    document.getElementById("perf-otra-uni-input")
  );
});

document.getElementById("perf-universidad")?.addEventListener("change", (e) => {
  document
    .getElementById("perf-otra-uni-box")
    ?.classList.toggle("hidden", e.target.value !== "__OTRA__");
});

document.getElementById("form-perfil")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("perf-nombre").value.trim();
  const condicion = document.getElementById("perf-condicion").value;
  const paisResidencia = document.getElementById("perf-pais-residencia").value;
  const paisEstudios = document.getElementById("perf-pais-estudios").value;
  const universidad = resolverUniversidadSeleccionada(
    paisEstudios,
    document.getElementById("perf-universidad"),
    document.getElementById("perf-otra-uni-input")
  );
  const errorEl = document.getElementById("perf-error");

  if (!nombre || !paisResidencia || !paisEstudios || !universidad) {
    if (errorEl) {
      errorEl.textContent =
        "Completa tu nombre/nickname, países y universidad de estudios (o escríbela si elegiste 'Otra').";
    }
    return;
  }

  if (errorEl) errorEl.textContent = "";
  guardarPerfilEnStorage({
    nombre,
    condicion,
    paisResidencia,
    paisEstudios,
    universidad
  });
  mostrarPantalla(pantallaAnterior);
});

document.getElementById("btn-cancelar-perfil")?.addEventListener("click", () => {
  mostrarPantalla(pantallaAnterior);
});

// Eventos Configuración
document.getElementById("select-competencia")?.addEventListener("change", () => {
  actualizarOpcionesSegunCompetencia();
});

document.getElementById("select-modalidad-act")?.addEventListener("change", (e) => {
  const esGrupal = e.target.value === "Grupal";
  document.getElementById("campo-grupo")?.classList.toggle("hidden", !esGrupal);
  if (esGrupal) {
    sincronizarSalaGrupal(false);
  }
});

document.getElementById("input-codigo-sala")?.addEventListener("input", () => {
  sincronizarSalaGrupal(false);
});

document.getElementById("btn-nueva-sala")?.addEventListener("click", () => {
  sincronizarSalaGrupal(true);
  const estado = document.getElementById("estado-enlace-sala");
  if (estado) {
    estado.classList.remove("hidden");
    estado.textContent = "Se generó un nuevo código y enlace de invitación.";
  }
});

document.getElementById("btn-copiar-enlace")?.addEventListener("click", async () => {
  const enlace = document.getElementById("input-enlace-sala")?.value || "";
  const estado = document.getElementById("estado-enlace-sala");
  if (!estado) return;
  try {
    await navigator.clipboard.writeText(enlace);
    estado.classList.remove("hidden");
    estado.textContent = "Enlace de invitación copiado al portapapeles.";
  } catch {
    estado.classList.remove("hidden");
    estado.textContent = "Selecciona y copia el enlace manualmente desde el campo de texto.";
  }
});

document.getElementById("btn-iniciar")?.addEventListener("click", () => {
  const avisoBancoEl = document.getElementById("aviso-banco");
  estadoSesion.competencia = document.getElementById("select-competencia").value;
  estadoSesion.modoKey = document.getElementById("select-modo").value;
  estadoSesion.modalidadAct = document.getElementById("select-modalidad-act").value;
  estadoSesion.codigoSala =
    estadoSesion.modalidadAct === "Grupal" ? sincronizarSalaGrupal(false) : "";
  estadoSesion.asignatura = document.getElementById("select-asignaturas").value;
  estadoSesion.docenteElegido = document.getElementById("select-docente-sesion").value;
  estadoSesion.preguntas = construirTest(
    estadoSesion.competencia,
    estadoSesion.asignatura,
    estadoSesion.modoKey
  );

  if (!estadoSesion.preguntas.length) {
    if (avisoBancoEl) {
      avisoBancoEl.textContent =
        `No se encontraron preguntas para "${estadoSesion.asignatura}" en ${estadoSesion.competencia}. Verifica que estén cargadas en questions.js.`;
    }
    return;
  }

  estadoSesion.indiceActual = 0;
  estadoSesion.respuestas = [];
  estadoSesion.tiemposPorPregunta = [];
  estadoSesion.marcadasRepaso = [];

  renderizarPregunta();
  iniciarCronometro();
  mostrarPantalla("test");
});

document.getElementById("btn-siguiente")?.addEventListener("click", () => {
  acumularTiempoPreguntaActual();
  const chkRepaso = document.getElementById("chk-marcar-repaso");
  estadoSesion.marcadasRepaso[estadoSesion.indiceActual] = Boolean(chkRepaso?.checked);

  if (estadoSesion.indiceActual < estadoSesion.preguntas.length - 1) {
    estadoSesion.indiceActual += 1;
    renderizarPregunta();
  } else {
    mostrarResultados();
  }
});

document.getElementById("btn-salir-examen")?.addEventListener("click", () => {
  if (!estadoSesion.preguntas.length) {
    mostrarPantalla("config");
    return;
  }
  const panel = document.getElementById("panel-salida-examen");
  if (panel && !panel.classList.contains("hidden")) {
    ocultarPanelSalidaExamen();
  } else {
    mostrarPanelSalidaExamen();
  }
});

document.getElementById("btn-confirmar-culminar")?.addEventListener("click", () => {
  culminarExamenAnticipado();
});

document.getElementById("btn-confirmar-abandonar")?.addEventListener("click", () => {
  abandonarExamenSinGuardar();
});

document.getElementById("btn-seguir-examen")?.addEventListener("click", () => {
  ocultarPanelSalidaExamen();
});

document.getElementById("btn-guardar-tema")?.addEventListener("click", () => {
  const inputTema = document.getElementById("input-tema-solicitado");
  const aviso = document.getElementById("aviso-tema-pro");
  const tema = (inputTema?.value || "").trim();

  if (!tema) {
    if (aviso) {
      aviso.classList.remove("hidden");
      aviso.textContent = "Escribe un tema o área antes de registrar.";
    }
    return;
  }

  const temas = JSON.parse(localStorage.getItem(TEMAS_KEY) || "[]");
  temas.push({
    fecha: new Date().toLocaleString("es-PE"),
    condicion: perfilUsuario?.condicion || "",
    paisEstudios: perfilUsuario?.paisEstudios || "",
    competencia: estadoSesion.competencia,
    asignatura: estadoSesion.asignatura,
    tema
  });
  localStorage.setItem(TEMAS_KEY, JSON.stringify(temas));

  const historial = JSON.parse(localStorage.getItem(STATS_KEY) || "[]");
  const idx = historial.findIndex((h) => h.id === ultimoIntentoId);
  if (idx !== -1) {
    historial[idx].temaSolicitado = tema;
    localStorage.setItem(STATS_KEY, JSON.stringify(historial));
  }

  if (aviso) {
    aviso.classList.remove("hidden");
    aviso.textContent = `Tema "${tema}" registrado para el análisis de necesidades del piloto.`;
  }
});

document.getElementById("btn-pro-analisis")?.addEventListener("click", () => {
  const clics = Number(localStorage.getItem(PRO_CLICS_KEY) || "0") + 1;
  localStorage.setItem(PRO_CLICS_KEY, String(clics));

  const aviso = document.getElementById("aviso-tema-pro");
  if (aviso) {
    aviso.classList.remove("hidden");
    aviso.textContent =
      "El análisis clínico detallado por ítem formará parte de las herramientas Pro. Tu interés quedó registrado para priorizarlo.";
  }
});

document.getElementById("btn-nuevo-test")?.addEventListener("click", () => mostrarPantalla("config"));
document.getElementById("btn-ver-stats")?.addEventListener("click", mostrarEstadisticas);
document.getElementById("btn-ir-stats")?.addEventListener("click", mostrarEstadisticas);
document.getElementById("btn-volver-config")?.addEventListener("click", () => mostrarPantalla("config"));
document.getElementById("btn-borrar-stats")?.addEventListener("click", () => {
  localStorage.removeItem(STATS_KEY);
  mostrarEstadisticas();
});

cargarPerfil();