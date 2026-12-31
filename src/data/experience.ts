export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  type: 'client-work' | 'independent' | 'education';
  startDate: string;
  endDate: string | 'Present';
  description: string;
  achievements: string[];
  technologies: string[];
  category: 'Profesional' | 'Proyectos Independientes' | 'Formación';
}

export const experience: Experience[] = [
  {
    id: 'freelance-data-analyst',
    role: 'Data Analyst & BI Consultant (Freelance)',
    company: 'Clientes diversos',
    location: 'Remoto · Perú / Internacional',
    type: 'client-work',
    startDate: '2024',
    endDate: '2026',
    description: 'Desarrollo de soluciones de Business Intelligence, automatización de datos y analítica para clientes en sectores retail, wellness, educación y servicios. Trabajo end-to-end: desde entendimiento del problema hasta entrega de dashboards operativos y estratégicos.',
    achievements: [
      'Hamman Analytics Pipeline: ETL en Python + Data Warehouse SQL Server (Medallion) + dashboard Power BI de 4 páginas (2,714 visitas, S/ 178,382 en ventas, ene–mar 2026)',
      'Superstore Customer Intelligence: Pipeline Python + Power BI end-to-end con 58 tests, segmentación RFM/K-Means, análisis descuento-beneficio',
      'COVID-19 LATAM: Arquitectura Medallion SQL Server + Power BI, 858K filas, 10+ países, validación 52/52 métricas',
      'Metodología consistente: Entendimiento → Limpieza → Modelado → Visualización → Entrega + documentación'
    ],
    technologies: ['Power BI', 'DAX', 'Power Query', 'SQL Server', 'T-SQL', 'Python', 'Pandas', 'ETL', 'Data Modeling', 'Star Schema', 'Git', 'GitHub Actions'],
    category: 'Experiencia Profesional'
  },
  {
    id: 'independent-projects',
    role: 'Proyectos Independientes de Portafolio',
    company: 'Autoiniciados',
    location: 'Remoto',
    type: 'independent',
    startDate: '2024',
    endDate: '2026',
    description: 'Proyectos de portafolio diseñados para demostrar competencias técnicas end-to-end en ingeniería de datos, analítica avanzada y Business Intelligence. Cada proyecto incluye pipeline reproducible, validaciones, documentación y modelo BI reconciliado.',
    achievements: [
      'Superstore Customer Intelligence: ETL validado, RFM, K-Means (k=2, silhouette 0.35, ARI 0.917), OLS clustered SE, Power BI estrella 52/52 checks',
      'COVID-19 LATAM Analytics: Medallion architecture, transactional ETL, star schema, vaccination-mortality correlation, executive insights DAX',
      'Student Success Intelligence (WIP): ML pipeline con feature engineering, Optuna, SHAP, MLflow, target AUC > 0.85',
      'Estándares de calidad: pytest (≥80% coverage), ruff, pre-commit, run manifests con SHA-256, notebooks renderizados'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'LightGBM', 'Statsmodels', 'SciPy', 'Optuna', 'SHAP', 'MLflow', 'Jupyter', 'Power BI', 'DAX', 'SQL Server', 'GitHub Actions', 'pytest'],
    category: 'Proyectos Independientes'
  },
  {
    id: 'economist-degree',
    role: 'Bachiller en Economía',
    company: 'Universidad Nacional de Trujillo',
    location: 'Trujillo, Perú',
    type: 'education',
    startDate: '2017',
    endDate: '2022',
    description: 'Formación sólida en teoría económica, econometría, estadística matemática y análisis cuantitativo. Base analítica para interpretación de datos de negocio, modelado causal y diseño de métricas.',
    achievements: [
      'Énfasis en econometría aplicada, series temporales y análisis de datos transversales/panel',
      'Tesis: Análisis de determinantes socioeconómicos (trabajo con datos reales, limpieza, modelado e interpretación)',
      'Herramientas: Stata, R, Excel avanzado, bases de datos INEI/Banco Mundial',
      'Competencias transferibles: pensamiento contrafactual, diseño de experimentos naturales, validación de supuestos'
    ],
    technologies: ['Econometría', 'Estadística', 'Stata', 'R', 'Excel', 'Series Temporales', 'Datos Panel', 'INIE', 'Banco Mundial'],
    category: 'Formación Académica'
  }
];

export const services = [
  {
    id: 'bi-reporting',
    title: 'Business Intelligence & Reporting',
    icon: 'BarChart3',
    description: 'Diseño de dashboards ejecutivos, seguimiento de KPIs, segmentaciones útiles y visualizaciones pensadas para dirección, operación o ventas.',
    problem: 'Las empresas tienen datos pero les cuesta transformarlos en información accionable para toma de decisiones.',
    deliverable: 'Dashboards Power BI interactivos, modelos dimensionales (estrella/copo de nieve), medidas DAX optimizadas, documentación de métricas y capacitación al equipo.',
    technologies: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Star Schema', 'SQL'],
    businessTypes: ['Retail', 'Servicios', 'Salud', 'Educación', 'Manufactura', 'SaaS']
  },
  {
    id: 'data-analytics-insights',
    title: 'Data Analytics & Business Insights',
    icon: 'Search',
    description: 'Análisis exploratorio, estadística descriptiva e inferencial, detección de patrones, anomalías y oportunidades a partir de datos históricos.',
    problem: 'Los datos existen pero no se explotan para entender comportamiento de clientes, rentabilidad real por producto/canal o eficiencia operativa.',
    deliverable: 'Informes analíticos con hallazgos cuantificados, visualizaciones explicativas, recomendaciones priorizadas por impacto y código reproducible (Python/Jupyter).',
    technologies: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Statsmodels', 'SQL', 'EDA', 'Statistics', 'Segmentation'],
    businessTypes: ['E-commerce', 'Retail', 'Servicios financieros', 'Marketing', 'Operaciones', 'RRHH']
  },
  {
    id: 'data-automation-solutions',
    title: 'Data Automation & Data Solutions',
    icon: 'Zap',
    description: 'Pipelines ETL/ELT reproducibles, limpieza y estandarización masiva, automatización de reporting recurrente y arquitectura de datos para escalar analítica.',
    problem: 'Procesos manuales repetitivos (consolidar Excels, limpiar datos, actualizar reportes) consumen horas valiosas y generan errores.',
    deliverable: 'Pipelines Python automatizados (programados/on-demand), validaciones de calidad de datos, idempotencia, logging, documentación técnica y handoff al equipo.',
    technologies: ['Python', 'Pandas', 'SQL', 'SQL Server', 'ETL', 'Data Warehouse', 'Scheduling', 'Git', 'CI/CD', 'Docker'],
    businessTypes: ['Cualquier organización con reporting recurrente', 'Empresas en transición a data-driven', 'Startups escalando operaciones', 'Equipos de datos pequeños']
  }
];

export function getExperienceByCategory(category: string): Experience[] {
  return experience.filter(e => e.category === category);
}