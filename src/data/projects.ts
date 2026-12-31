export interface ProjectArchitectureLayer {
  name: string;
  description: string;
}

export interface ProjectSectionGroup {
  title: string;
  items: string[];
}

export interface ProjectMethodologyStep {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: 'client' | 'portfolio' | 'in-progress';
  label: string;
  description: string;
  shortDescription: string;
  image: string;
  images: string[];
  architectureImages?: string[];
  technologies: string[];
  problem: string;
  solution: string;
  results: string;
  value: string;
  businessInsights: string[];
  limitations: string[];
  objectives?: string[];
  dataSources?: string[];
  architectureLayers?: ProjectArchitectureLayer[];
  implementationGroups?: ProjectSectionGroup[];
  methodologySteps?: ProjectMethodologyStep[];
  verifiedResults?: string[];
  githubUrl?: string;
  dashboardUrl?: string;
  dashboardEmbedUrl?: string;
  featured: boolean;
  status: 'completed' | 'in-progress' | 'planned';
  startDate: string;
  endDate?: string;
  confidentialityNote?: string;
}

export const projects: Project[] = [
  {
    id: 'hamman-analytics-pipeline',
    slug: 'hamman-analytics-pipeline',
    title: 'Hamman Analytics Pipeline',
    shortTitle: 'Hamman Analytics Pipeline',
    category: 'client',
    label: 'Caso real · Proyecto para cliente',
    description: `Proyecto end-to-end de ingeniería y análisis de datos que transforma los registros operativos de un centro de bienestar (Excel) en un Data Warehouse confiable en SQL Server y un dashboard ejecutivo de cuatro páginas en Power BI.`,
    shortDescription: 'ETL en Python + Data Warehouse SQL Server (Medallion) + dashboard Power BI de 4 páginas. 2,714 visitas y S/ 178,382 en ventas (ene–mar 2026).',
    image: '/images/hamman-resumen-ejecutivo.png',
    images: [
      '/images/hamman-resumen-ejecutivo.png',
      '/images/hamman-servicios-pagos.png',
      '/images/hamman-clientes-fidelizacion.png',
      '/images/hamman-operaciones.png'
    ],
    architectureImages: [
      '/images/hamman-arquitectura-pipeline.jpeg',
      '/images/hamman-dataflow.jpeg',
      '/images/hamman-relaciones-tablas.png',
      '/images/hamman-modelo-estrella.png'
    ],
    technologies: ['Python', 'Pandas', 'OpenPyXL', 'SQL Server', 'T-SQL', 'Power BI', 'DAX', 'pyodbc', 'unittest', 'ruff', 'Git'],
    problem: 'El negocio registraba clientes y visitas diarias en hojas de Excel donde nombres, DNI, servicios, descripciones y métodos de pago aparecían escritos de muchas formas distintas. Los reportes eran lentos de armar, difíciles de comparar entre meses y poco confiables para decidir: no había una lectura clara de ingresos, ticket promedio, servicios más rentables, medios de pago ni clientes nuevos, recurrentes o de alto valor.',
    solution: 'Se construyó un pipeline end-to-end: ETL modular en Python con limpieza, reglas de negocio e identidad de clientes; carga transaccional e idempotente a SQL Server con arquitectura Medallion (Bronze/Silver/Gold) y modelo estrella; vistas bi.* como contrato estable; y un dashboard de 4 páginas en Power BI (Resumen Ejecutivo, Servicios y Pagos, Clientes y Fidelización, Operaciones).',
    results: 'La ejecución de referencia procesó 2,714 visitas y S/ 178,382 en ventas del 1 de enero al 8 de marzo de 2026, con ticket promedio de S/ 65.7, 1,466 clientes identificados (71.3% de las visitas), 18 servicios, 6 métodos de pago y 0 filas rechazadas entre Bronze, Silver y Fact_Sales.',
    value: 'Los datos operativos dispersos quedaron convertidos en una fuente consistente y repetible: la carga omite recargas si el CSV no cambió y revierte la transacción ante errores. El tablero permite monitorear ingresos, servicios, pagos, fidelización y demanda operativa sin armar reportes manuales.',
    businessInsights: [
      'CIRCUITO HAMMAN concentra el 64.75% de los ingresos (S/ 115,510) y el 69.2% de las visitas; junto con SALAM HAMMAN suma cerca del 78% de la facturación.',
      'Tarjeta concentra el 47.7% de los ingresos, seguida de Yape (30.7%) y Efectivo (21.4%).',
      'Los fines de semana aportan el 44.6% de los ingresos (S/ 79,498) y el 44.4% de las visitas; el domingo es el día de mayor demanda con 609 visitas.',
      'El 71.3% de las visitas (1,936) proviene de clientes identificados; el 28.7% restante (778) son genéricos o no identificados.',
      '1,218 clientes (83.1%) registran una sola visita; solo 4 superan las 10 visitas, con 21 clientes recurrentes y 21 de alto valor.',
      'Enero concentró S/ 85,801 (1,302 visitas). Del 1 al 8 de marzo frente al 1 al 8 de febrero, los ingresos subieron 1.9%, las visitas 3.5% y el ticket promedio bajó 1.6%.'
    ],
    limitations: [
      'Ventana de datos corta (1 ene–8 mar 2026): la recurrencia y la estacionalidad son una señal inicial, no una tendencia consolidada.',
      'El 28.7% de las visitas no está identificado (clientes genéricos sin DNI), lo que limita medir recurrencia y valor de vida.',
      'La categoría OTRO agrupa 394 visitas y el 8.49% de los ingresos; falta refinar la clasificación de servicios.',
      'Los archivos Excel/CSV, el .env y el proyecto .pbip de Power BI no se versionan por contener datos operativos sensibles; las capturas y el reporte público pueden mostrar nombres en tablas de detalle.',
      'La ejecución del pipeline es manual: aún no hay carga incremental ni orquestación programada (mejoras futuras documentadas en el repo).'
    ],
    objectives: [
      'Consolidar en una fuente confiable el registro diario de atenciones y el maestro de clientes que vivían en Excel',
      'Limpiar y estandarizar nombres, DNI, servicios, descripciones y métodos de pago con reglas de negocio reproducibles',
      'Diseñar un Data Warehouse en SQL Server con arquitectura Medallion y modelo estrella',
      'Publicar un dashboard ejecutivo de 4 páginas que responda preguntas de ingresos, servicios, pagos, clientes y operación',
      'Documentar el pipeline por módulos y respaldarlo con pruebas unitarias'
    ],
    dataSources: [
      'Excel operativo del centro de bienestar con dos hojas: BASE DE DATOS (maestro de clientes: nombre, DNI, celular) y HAMMAM DIARIO (fecha, nombre, DNI, casillero, servicios, descripción, método de pago, total)',
      '2,083 registros de clientes y 3,078 registros diarios en el Excel de entrada; 2,714 filas válidas en el Data Warehouse',
      'Periodo analítico: 1 de enero al 8 de marzo de 2026 (67 días en el calendario, 58 días con atención registrada)'
    ],
    architectureLayers: [
      { name: 'Bronze', description: 'raw.sales_csv (copia fiel del CSV como texto) y raw.pipeline_control (hash SHA-256, versión, conteos y fecha de última carga).' },
      { name: 'Silver', description: 'staging.sales_clean (datos validados y tipificados) y staging.sales_reject (cuarentena de filas inválidas con motivo).' },
      { name: 'Gold', description: 'Modelo estrella: dw.Dim_Client, dw.Dim_Service, dw.Dim_Payment, dw.Dim_Date y dw.Fact_Sales (1 fila = 1 visita/venta).' },
      { name: 'BI Layer', description: 'Vistas bi.Dim_*, bi.Fact_Sales y bi.sgt_sales, contrato estable que consume Power BI sin depender de las tablas internas.' }
    ],
    implementationGroups: [
      {
        title: 'ETL en Python',
        items: [
          'Extracción del Excel con dos hojas y exportación a un CSV limpio de 8 columnas estandarizadas.',
          'Limpieza de nombres, DNI, fechas, filas vacías y corrección de errores de escritura; salida byte a byte idéntica tras modularizar el ETL.',
          'Matching conservador clientes–visitas con claves seguras, completado de identidad y fallback DESCONOCIDO / 999999999.',
          'Normalización de métodos de pago (TC, T, TARJETA, YA, EFECTIVO), servicios y descripciones; pagos en cero clasificados como membresía o gift card e inferencia de género.'
        ]
      },
      {
        title: 'Data Warehouse SQL Server',
        items: [
          'Carga transaccional e idempotente: si el CSV no cambió, la carga se omite (opción --force para forzar recarga).',
          'Arquitectura Medallion (Bronze/Silver/Gold) con cuarentena de rechazos y modelo estrella con claves sustitutas.',
          'Procedimientos almacenados para dimensiones y Fact_Sales; si ocurre un error se revierte la transacción completa.',
          'Suite de 11 pruebas unitarias con unittest y análisis estático con ruff.'
        ]
      },
      {
        title: 'Power BI y DAX',
        items: [
          'Modelo semántico en modo Import sobre el modelo estrella, con relaciones 1→* hacia Fact_Sales y filtro bidireccional en Dim_Client.',
          '4 páginas: Resumen Ejecutivo, Servicios y Pagos, Clientes y Fidelización, Operaciones.',
          'Medidas DAX para ingresos, visitas, ticket promedio, clientes identificados/genéricos, nuevos/recurrentes, fin de semana y servicio.',
          'Filtro por mes, curva de Pareto 80/20, mapa de calor por día/mes y centro de acciones con hallazgos y recomendaciones.'
        ]
      }
    ],
    methodologySteps: [
      { title: 'Entendimiento', description: 'Preguntas del negocio sobre ingresos, visitas, ticket promedio, servicios, medios de pago, clientes y demanda semanal.' },
      { title: 'ETL', description: 'Extracción del Excel, limpieza, reglas de negocio, identidad de clientes y exportación del CSV validado en Python.' },
      { title: 'Data Warehouse', description: 'Carga Medallion en SQL Server, modelo estrella y vistas bi.* como contrato de consumo.' },
      { title: 'Calidad', description: 'Pruebas unitarias (11 tests) y verificación de 2,714 filas válidas en Bronze, Silver y Fact_Sales sin filas rechazadas.' },
      { title: 'BI y análisis', description: 'Dashboard de 4 páginas en Power BI, hallazgos de negocio y recomendaciones documentadas en el repositorio.' },
      { title: 'Mejoras futuras', description: 'Carga incremental, orquestación programada, alertas de calidad, captura de DNI y ampliación de pruebas a las reglas del ETL.' }
    ],
    verifiedResults: [
      'Pipeline ejecutado: 2,714 registros leídos en Bronze, 2,714 válidos en Silver, 0 rechazados y 2,714 filas en Fact_Sales.',
      'Modelo estrella: 1,470 clientes únicos, 18 servicios, 6 métodos de pago y 67 fechas en el calendario.',
      'Dashboard de 4 páginas publicado en Power BI y documentado con capturas en power_bi/images.',
      'Suite de 11 pruebas unitarias (unittest) y documentación técnica por módulo (src, sql, tests, power_bi).',
      'Indicadores reproducibles: S/ 178,382 en ventas, 2,714 visitas y ticket promedio de S/ 65.7.'
    ],
    githubUrl: 'https://github.com/WLozanoH/hamman-analytics-pipeline',
    dashboardUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMzZhYWYzZTktNWMzMC00YjMzLWJhMjMtNDgwYWNkNTIzYjBjIiwidCI6IjY1MTgxYWE4LTI5NTgtNDE2ZC05MWEwLTEwODAzMzE4NWUxZiIsImMiOjR9',
    dashboardEmbedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMzZhYWYzZTktNWMzMC00YjMzLWJhMjMtNDgwYWNkNTIzYjBjIiwidCI6IjY1MTgxYWE4LTI5NTgtNDE2ZC05MWEwLTEwODAzMzE4NWUxZiIsImMiOjR9',
    featured: true,
    status: 'completed',
    startDate: '2026-03',
    endDate: '2026-12',
    confidentialityNote: 'Caso basado en datos operativos reales de un centro de bienestar. Por confidencialidad, los archivos Excel/CSV originales, el archivo .env y el proyecto .pbip de Power BI no se versionan; el repositorio público incluye código, documentación y capturas del dashboard. Las capturas y el reporte público pueden mostrar nombres en tablas de detalle.'
  },
  {
    id: 'covid19-latam-analytics',
    slug: 'covid19-latam-analytics',
    title: 'COVID-19 LATAM Analytics',
    shortTitle: 'COVID-19 LATAM Analytics',
    category: 'portfolio',
    label: 'Portafolio · Data Engineering + BI',
    description: `Proyecto end-to-end para analizar el impacto del COVID-19 en Perú, Latinoamérica y el contexto global mediante ingesta de datos, capa staging, modelado tipo estrella, warehouse y visualización analítica.`,
    shortDescription: 'Pipeline completo: SQL Server, Star Schema, Power BI. Análisis regional comparativo 2020-2024.',
    image: '/images/covid19-overview-1.png',
    images: [
      '/images/covid19-overview-1.png',
      '/images/covid19-latam-2.png',
      '/images/covid19-insights-3.png'
    ],
    technologies: ['SQL Server', 'T-SQL', 'Power BI', 'Python', 'Star Schema', 'Data Warehouse', 'ETL'],
    problem: 'Necesidad de comprender la evolución de la pandemia en LATAM comparada con otras regiones globales, con métricas normalizadas y visualizaciones ejecutivas para toma de decisiones de salud pública.',
    solution: 'Arquitectura Medallion (Bronze/Silver/Gold) en SQL Server con ETL transaccional, modelo estrella optimizado para analítica, y dashboard Power BI con KPIs, comparativas regionales, detección de olas y correlación vacunación-mortalidad.',
    results: 'Dashboard interactivo con 858,870 filas procesadas, 10+ países, métricas per-million, promedios móviles de 7 días, drillthrough por país y insights automáticos DAX.',
    value: 'Demuestra capacidades end-to-end: ingeniería de datos, modelado dimensional, BI y analítica avanzada en un caso de estudio público y verificable.',
    businessInsights: [
      'Perú tuvo de las tasas de mortalidad más altas de LATAM',
      'La vacunación mostró correlación negativa con mortalidad en olas posteriores',
      'Las olas de infección variaron significativamente entre países de la región',
      'La normalización per-million es esencial para comparaciones justas'
    ],
    limitations: [
      'Datos de Our World in Data - calidad dependiente de reporte oficial por país',
      'Análisis observacional, no causal',
      'Período limitado a 2020-2024'
    ],
    githubUrl: 'https://github.com/WLozanoH/covid19-latam-analytics',
    dashboardUrl: 'https://app.powerbi.com/reportEmbed?reportId=527e6ea2-4374-465d-9498-5af3fd210c5c&autoAuth=true&ctid=65181aa8-2958-416d-91a0-108033185e1f',
    featured: true,
    status: 'completed',
    startDate: '2023-06',
    endDate: '2023-12'
  },
  {
    id: 'superstore-customer-intelligence',
    slug: 'superstore-customer-intelligence',
    title: 'Superstore Customer Intelligence',
    shortTitle: 'Superstore Customer Intelligence',
    category: 'portfolio',
    label: 'Portafolio · Advanced Analytics + BI',
    description: `Caso de estudio de analítica comercial end-to-end: pipeline reproducible en Python (ETL, rentabilidad, RFM y segmentación K-Means) + informe interactivo en Power BI reconciliado contra métricas de verdad.`,
    shortDescription: 'Pipeline Python + Power BI: ETL, RFM, K-Means, análisis descuentos-beneficio. 58 tests, 52/52 validaciones.',
    image: '/images/1-ResumenEjecutivo-VentasYRendimiento.png',
    images: [
      '/images/1-ResumenEjecutivo-VentasYRendimiento.png',
      '/images/2-RentabilidadComercial.png',
      '/images/3-ClientesYValor.png',
      '/images/4-OperacionesYDescuentos.png',
      '/images/5-modeladoEstrella.png'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SciPy', 'Statsmodels', 'Power BI', 'DAX', 'Star Schema', 'Jupyter', 'pytest', 'GitHub Actions'],
    problem: 'Un superstore minorista crece en ingresos (+20% en 2017) pero el margen se diluye (-0.68pp). Furniture vende 1/3 de ingresos pero aporta 2.5% de margen. Necesidad de entender dónde se gana/pierde dinero, qué clientes generan valor real y la relación descuentos-beneficio.',
    solution: 'Pipeline Python instalable con ETL validado (9,993 líneas), métricas RFM por cliente, segmentación K-Means (k=2, silhouette 0.35, ARI 0.917), modelos OLS con errores estándar agrupados para asociación descuento-beneficio, modelo semántico Power BI estrella reconciliado 52/52 contra métricas JSON.',
    results: 'Ventas US$2.3M, Beneficio US$286K, Margen 12.47%. 199 clientes alto valor (25%) generan 55% ventas y 66% beneficio. 155 clientes con beneficio negativo. Descuentos ≥20% asocian a márgenes negativos (ρ=-0.543). Furniture Tables pierde US$17.7K.',
    value: 'Línea base auditable y reproducible: 58 tests, CI/CD, manifiestos de ejecución con SHA-256, notebooks renderizados, Power BI validado. Permite priorizar acciones que protejan margen y concentren retención en clientes genuinamente valiosos.',
    businessInsights: [
      'El crecimiento de ingresos oculta deterioro de margen: incentivos solo a ventas premian lo incorrecto',
      'Furniture (especialmente Tables) requiere revisión urgente de precio/costo/descuentos',
      'Retención debe considerar beneficio, no solo ventas: 26 clientes "alto valor" tienen beneficio negativo',
      'Dos clústeres RFM estables: núcleo activo (509 clientes, 85% ventas) vs grupo antiguo (284, reactivación)',
      'Descuentos profundos (≥20%) son señal de alerta: asociación fuerte con pérdidas, no causalidad probada'
    ],
    limitations: [
      'Dataset público Superstore (Kaggle) - datos sintéticos/anónimos 2014-2017',
      'Análisis observacional: correlación descuento-beneficio no implica causalidad (R²=0.057)',
      'Sin etiqueta de churn real - clústeres son descriptivos, no predictivos',
      'Región de cliente ambigua (atributo a nivel pedido, no cliente)',
      'Power BI lee CSVs locales - requiere ejecutar pipeline antes de actualizar'
    ],
    githubUrl: 'https://github.com/WLozanoH/superstore-customer-intelligence',
    dashboardUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMzFjNmM5ODUtZmQ3MS00ODJiLWEyNTAtZmFhZTgyZTI4YzNiIiwidCI6IjY1MTgxYWE4LTI5NTgtNDE2ZC05MWEwLTEwODAzMzE4NWUxZiIsImMiOjR9',
    dashboardEmbedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMzFjNmM5ODUtZmQ3MS00ODJiLWEyNTAtZmFhZTgyZTI4YzNiIiwidCI6IjY1MTgxYWE4LTI5NTgtNDE2ZC05MWEwLTEwODAzMzE4NWUxZiIsImMiOjR9',
    featured: true,
    status: 'completed',
    startDate: '2024-08',
    endDate: '2024-12'
  },
  {
    id: 'student-success-intelligence',
    slug: 'student-success-intelligence',
    title: 'Student Success Intelligence',
    shortTitle: 'Student Success Intelligence',
    category: 'in-progress',
    label: 'Proyecto en desarrollo · Machine Learning',
    description: `Proyecto de Machine Learning en desarrollo para predicción multicategoría del resultado académico universitario. Combina ingeniería de features, experimentación con modelos y evaluación rigurosa.`,
    shortDescription: 'ML para predicción de resultado académico: ingeniería de features, múltiples algoritmos, evaluación robusta.',
    image: '/images/sea_level_2050.jpg',
    images: ['/images/sea_level_2050.jpg'],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'LightGBM', 'Optuna', 'SHAP', 'MLflow', 'Jupyter'],
    problem: 'Las universidades necesitan identificar tempranamente estudiantes en riesgo de deserción o bajo rendimiento para intervenir proactivamente, pero los modelos existentes suelen ser cajas negras sin interpretabilidad para stakeholders académicos.',
    solution: 'Pipeline de ML reproducible con feature engineering basado en literatura educativa, comparación de algoritmos (Random Forest, XGBoost, LightGBM, Logistic Regression), optimización de hiperparámetros con Optuna, explicabilidad con SHAP, y tracking con MLflow.',
    results: 'En fase de experimentación. Objetivo: modelo interpretable con AUC > 0.85 en validación temporal, features accionables para orientación académica, y pipeline listo para despliegue.',
    value: 'Demuestra competencias en desarrollo de Data Science: ciclo de vida ML completo, experimentación rigurosa, explicabilidad, MLOps básico y comunicación de resultados a audiencias no técnicas.',
    businessInsights: [],
    limitations: [
      'Proyecto en desarrollo - resultados preliminares',
      'No es una solución terminada ni desplegada en producción',
      'Datos de entrenamiento limitados a fuentes públicas/anónimas',
      'Requiere validación con datos reales institucionales'
    ],
    githubUrl: 'https://github.com/WLozanoH/student-success-intelligence',
    featured: true,
    status: 'in-progress',
    startDate: '2024-10',
    confidentialityNote: 'Proyecto en desarrollo activo. Los resultados mostrados son preliminares y sujetos a cambio. No representa una solución terminada ni validada en entorno productivo.'
  }
];

export const featuredProjects = projects.filter(p => p.featured);
export const clientProjects = projects.filter(p => p.category === 'client');
export const portfolioProjects = projects.filter(p => p.category === 'portfolio');
export const inProgressProjects = projects.filter(p => p.category === 'in-progress');

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}