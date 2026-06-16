(function () {
  "use strict";

  const CYCLES = [
    { id: "primer-ciclo", name: "Primer Ciclo", subjects: ["Álgebra Lineal", "Contabilidad General", "Historia Económica", "Estadística I", "Matemáticas I", "Fundamentos de Programación"] },
    { id: "segundo-ciclo", name: "Segundo Ciclo", subjects: ["Matemáticas II", "Estadística II", "Contabilidad de Costos", "Introducción a la Microeconomía", "Derecho Económico y Empresarial", "Teoría de los Grupos Sociales y del Estado"] },
    { id: "tercer-ciclo", name: "Tercer Ciclo", subjects: ["Medición Económica", "Matemática Financiera", "Microeconomía I", "Estadística III", "Investigación de Mercados", "Historia del Pensamiento Económico"] },
    { id: "cuarto-ciclo", name: "Cuarto Ciclo", subjects: ["Econometría I", "Métodos Dinámicos en Economía", "Macroeconomía I", "Microeconomía II", "Economía Política", "Investigación Económica"] },
    { id: "quinto-ciclo", name: "Quinto Ciclo", subjects: ["Investigación Operativa", "Econometría II", "Finanzas Corporativas I", "Microeconomía III", "Macroeconomía II", "Teoría de Juegos", "Prácticas de Servicio Comunitario"] },
    { id: "sexto-ciclo", name: "Sexto Ciclo", subjects: ["Econometría III", "Crecimiento y Desarrollo", "Economía Internacional", "Finanzas Corporativas II", "Macroeconomía III", "Planificación Económica"] },
    { id: "septimo-ciclo", name: "Séptimo Ciclo", subjects: ["Análisis Multivariante", "Organización Industrial", "Política Económica", "Formulación y Gestión de Proyectos", "Finanzas Internacionales", "Unidad de Integración Curricular I", "Práctica Laboral"] },
    { id: "octavo-ciclo", name: "Octavo Ciclo", subjects: ["Economía Experimental y del Comportamiento", "Diseño y Evaluación de Programas y Políticas Públicas", "Finanzas Públicas", "Evaluación Financiera, Económica y Social de Proyectos", "Fundamentos de Administración", "Unidad de Integración Curricular II"] }
  ];

  const CATEGORIES = [
    { id: "apuntes", label: "Apuntes de clase", short: "AP" },
    { id: "diapositivas", label: "Diapositivas", short: "DP" },
    { id: "guias", label: "Guías de estudio", short: "GE" },
    { id: "ejercicios", label: "Ejercicios resueltos", short: "ER" },
    { id: "examenes", label: "Exámenes anteriores", short: "EX" },
    { id: "lecturas", label: "Libros o lecturas recomendadas", short: "LB" },
    { id: "videos", label: "Videos de clase", short: "VD" },
    { id: "clases-grabadas", label: "Links de clases grabadas", short: "CG" },
    { id: "proyectos", label: "Proyectos o trabajos", short: "PY" },
    { id: "adicional", label: "Material adicional", short: "AD" }
  ];

  window.PortalEconomiaShared = Object.freeze({
    CYCLES,
    CATEGORIES,
    STORAGE_KEY: "repositorio-academico-materiales-v1"
  });
})();
