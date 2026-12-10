// Global State
let currentTheme = localStorage.getItem('theme') || 'dark';
let currentLang = new URLSearchParams(window.location.search).get('lang') || localStorage.getItem('portfolio-lang') || 'es';

if (currentLang !== 'es' && currentLang !== 'en') {
    currentLang = 'es';
}

// Complete Bilingual Dictionary (ES / EN)
const translations = {
    es: {
        'meta.title': 'Nicole Viviant | Data Engineer & Data Analyst',
        'nav.home': 'Inicio',
        'nav.about': 'Experiencia',
        'nav.skills': 'Habilidades',
        'nav.education': 'Formación',
        'nav.projects': 'Proyectos',
        'nav.contact': 'Contacto',
        'hero.badge': 'Inglés C1 Avanzado • Disponible Remoto / Híbrido',
        'hero.greeting': 'Hola, soy',
        'hero.role': 'Data Engineer & Data Analyst',
        'hero.description': 'Diseño arquitecturas de datos, optimizo procedimientos almacenados en SQL Server (T-SQL), automatizo procesos ETL/jobs y desarrollo soluciones de Business Intelligence en entornos productivos. Combino rigor técnico —reduciendo tiempos de ejecución entre un 45% y un 80%— con +7 años de trayectoria en trato con clientes y stakeholders.',
        'hero.ctaProjects': 'Ver Proyectos',
        'hero.ctaCV': 'Ver / Descargar CV',
        'hero.ctaContact': 'Contáctame',
        'hero.h1Title': 'SQL Server & T-SQL',
        'hero.h1Desc': 'Stored Procedures, SQL Agent Jobs, ETL/ELT, indexación y tuning en producción.',
        'hero.h2Title': 'Python & Data Science',
        'hero.h2Desc': 'Pandas, NumPy, Scikit-learn, Apps Script y automatización de pipelines.',
        'hero.h3Title': 'Looker Studio & Power BI',
        'hero.h3Desc': 'Modelado analítico, DAX, Power Query y tableros ejecutivos para negocio.',
        'hero.h4Title': 'QA, Control & Agentes IA',
        'hero.h4Desc': 'Pruebas en testing (EXCEPT), seguridad transaccional y agentes de IA bajo validación técnica estricta.',
        'about.eyebrow': 'Trayectoria Profesional',
        'about.title': 'Experiencia & Perfil',
        'about.subtitle': 'Ingeniería de datos en producción, optimización SQL Server y comunicación efectiva con áreas de negocio',
        'about.profileTitle': 'Enfoque Técnico y de Negocio',
        'about.p1': 'Como Data Engineer & Data Analyst, me especializo en el diseño de arquitecturas de datos, refactorización set-based en SQL Server (T-SQL), automatización de pipelines nocturnos con SQL Server Agent Jobs y construcción de tableros ejecutivos en Looker Studio y Power BI.',
        'about.p2': 'Mi diferencial nace de combinar ingeniería SQL de alto rendimiento —con foco en integridad transaccional, portabilidad multi-ambiente y QA riguroso— con más de 7 años en atención al cliente y gestión operativa, lo que me permite traducir necesidades reales de usuarios en soluciones de datos confiables.',
        'about.p3': 'Además, integro de forma intensiva agentes de IA en mi flujo diario para acelerar entregas, mejorar la productividad y anticipar el manejo de errores; siempre de manera coordinada, inteligente y responsable, corroborando y validando técnicamente cada resultado antes de llevarlo a producción.',
        'about.pillar1Title': 'Refactorización Set-Based',
        'about.pillar1Desc': 'Reemplazo de patrones costosos por CROSS APPLY, CTEs, tablas temporales indexadas y reducción de lecturas remotas a Linked Server.',
        'about.pillar2Title': 'Confiabilidad en Producción',
        'about.pillar2Desc': 'Transacciones cortas TRY...CATCH, bloqueos controlados (sp_getapplock, UPDLOCK, HOLDLOCK) y validación bidireccional con EXCEPT.',
        'about.pillar3Title': 'BI & Capa Analítica',
        'about.pillar3Desc': 'Vistas y tablas analíticas diarias para Logística y RRHH en Looker Studio, Power BI (DAX) y aplicaciones internas.',
        'about.pillar4Title': 'Stakeholders & Soporte',
        'about.pillar4Desc': 'Relevamiento por Google Meet, documentación formal, estimación ágil en dailys y soporte funcional en Español e Inglés C1.',
        'exp.pennaRole': 'Data Engineer / Data Analyst',
        'exp.pennaDate': 'Sep 2025 – Dic 2026 (1 año y 4 meses)',
        'exp.m1Val': '80% menos tiempo',
        'exp.m1Label': 'Pipelines Nocturnos',
        'exp.m1Desc': 'De 153 s a 30 s en SQL Server',
        'exp.m2Val': '< 1 s respuesta',
        'exp.m2Label': 'SPs Operativos Diarios',
        'exp.m2Desc': 'Hasta 57% más rápido en T-SQL',
        'exp.pennaB1': '<strong>Optimización SQL y Refactorización:</strong> Optimicé stored procedures críticos del módulo operativo de Eventos de Choferes, logrando 45.3% de mejora promedio y 52.0% en operaciones interactivas diarias (< 1 s, hasta 57.3%) mediante acotamiento incremental, consolidación de updates y reducción de lecturas a Linked Server (de 3 a 1).',
        'exp.pennaB2': '<strong>Tuning de Jobs Nocturnos:</strong> Refactoricé un SP crítico en un job nocturno de sincronización de flota, reduciendo 80.2% el tiempo total (153 s a 30 s) y bajando el cuello de botella de ~123 s a < 10 ms al reemplazar ROW_NUMBER() por CROSS APPLY con TOP (1) sobre índice clustered (Index Seek) y tablas temporales indexadas.',
        'exp.pennaB3': '<strong>Automatización ETL & Agent Jobs:</strong> Diseñé, desarrollé y mantuve SQL Server Agent Jobs, stored procedures y tablas indexadas para actualizar diariamente métricas de RRHH y Logística (choferes, unidades, talleres y proveedores) con detección temprana de anomalías de costos.',
        'exp.pennaB4': '<strong>Arquitectura BI & Seguridad Transaccional:</strong> Modelé vistas analíticas para Looker Studio y la app web interna. Estandaricé transacciones cortas (TRY...CATCH, BEGIN TRAN / COMMIT / ROLLBACK), sp_getapplock, COLLATE DATABASE_DEFAULT, conversión UTC a UTC-3 sin alterar histórico, QA bidireccional con EXCEPT (0 diferencias) y scripts de rollback.',
        'exp.pennaB5': '<strong>Relevamiento y Metodología Ágil:</strong> Relevé requerimientos con referentes de Logística y RRHH en Google Meet, formalicé definiciones por email, estimé plazos junto al liderazgo técnico y realicé seguimiento diario en dailys.',
        'exp.opsRole': 'Operaciones, Sistemas POS y Atención al Cliente',
        'exp.opsCompany': 'Comercios Gastronómicos y Recreativos',
        'exp.opsDate': 'Dic 2016 – May 2024 (+7 años)',
        'exp.m3Val': '+7 años',
        'exp.m3Label': 'Visión de Negocio',
        'exp.m3Desc': 'Trato directo y detección de necesidades',
        'exp.m4Val': 'Inglés C1',
        'exp.m4Label': 'Comunicación Bilingüe',
        'exp.m4Desc': 'Fluido oral y escrito con clientes',
        'exp.opsB1': 'Gestión operativa integral en entornos de alta demanda: atención personalizada al público, resolución ágil de consultas y reclamos.',
        'exp.opsB2': 'Operación diaria de sistemas POS y bases de datos comerciales, apertura, cobros, cierres y arqueos de caja sin desvíos.',
        'exp.opsB3': 'Control de stock, trazabilidad de caducidades, reposición y coordinación cotidiana con proveedores y preventistas.',
        'skills.eyebrow': 'Stack Tecnológico',
        'skills.title': 'Habilidades Técnicas',
        'skills.subtitle': 'Herramientas, lenguajes y prácticas aplicadas en entornos productivos y proyectos de datos',
        'skills.cat1Title': 'Bases de Datos & Data Engineering',
        'skills.cat1Sub': 'Tuning, ETL/ELT y Control Transaccional',
        'skills.cat2Title': 'Lenguajes & Ciencia de Datos',
        'skills.cat2Sub': 'Análisis, Automatización y Machine Learning',
        'skills.cat3Title': 'BI, Visualización & Cloud',
        'skills.cat3Sub': 'Dashboards Ejecutivos y Reporting',
        'skills.cat4Title': 'QA, Agentes IA & Metodologías',
        'skills.cat4Sub': 'Flujos Asistidos por IA, Control y Gestión Ágil',
        'skills.aiPill': 'Agentes de IA (Uso Responsable & Validación)',
        'skills.aiDebugPill': 'Debugging Asistido & Control de Errores',
        'edu.eyebrow': 'Aprendizaje Continuo',
        'edu.title': 'Formación, Idiomas & Certificados',
        'edu.subtitle': 'Capacitación técnica continua en ingeniería de datos, analítica avanzada, BI y machine learning',
        'edu.academicTitle': 'Educación y Certificaciones',
        'edu.cac': 'Programación en Python',
        'edu.ba': 'Habilidades Blandas y HTML',
        'edu.eddis': 'Programador y Reparador de Celulares',
        'edu.school': 'Bachiller en Economía y Administración de Empresas',
        'edu.langTitle': 'Idiomas',
        'edu.esName': 'Español',
        'edu.esLevel': 'Nativo',
        'edu.esDesc': 'Comunicación ejecutiva, documentación técnica y atención directa a equipos y clientes.',
        'edu.enName': 'Inglés',
        'edu.enLevel': 'C1 Avanzado (Fluido)',
        'edu.enDesc': 'Fluido oral y escrito para entornos internacionales, documentación y reuniones técnicas.',
        'edu.ptName': 'Portugués',
        'edu.ptLevel': 'Básico',
        'edu.ptDesc': 'Comprensión lectora y comunicación básica en contextos regionales.',
        'certs.title': 'Certificados Verificados',
        'certs.subtitle': 'Haz clic en cualquier diploma para ampliarlo',
        'certs.c1Title': 'Certificación de Inglés',
        'certs.c4Title': 'Programación en Python',
        'certs.c5Title': 'Habilidades Blandas y HTML',
        'certs.c6Title': 'Programador y Reparador de Celulares',
        'projects.eyebrow': 'Casos Prácticos',
        'projects.title': 'Proyectos Destacados',
        'projects.subtitle': 'Selección de proyectos en ingeniería de datos, SQL Server, Business Intelligence, automatización y Python',
        'projects.filterAll': 'Todos',
        'projects.filterDE': 'Data Engineering & SQL',
        'projects.filterBI': 'BI & Dashboards',
        'projects.filterPy': 'Python & ML',
        'projects.p1Title': 'Gametime Stats – Consultoría Analítica NBA',
        'projects.p1Desc': 'Experiencia aplicada en Henry Bootcamp: ingeniería de datos, data warehouse en SQL Server / GCP y modelos analíticos en Python para predecir métricas clave y optimizar el rendimiento táctico de Los Angeles Lakers mediante reportes en Power BI.',
        'projects.p2Title': 'DataWise Consulting – BI E-Commerce',
        'projects.p2Desc': 'Proyecto final en Talento Tech: flujo automatizado de recolección y limpieza de datos desde Google Sheets con Apps Script, análisis exploratorio con filtros dinámicos y dashboard interactivo en Looker Studio sobre ventas, productos destacados y comportamiento de compra.',
        'projects.p3Title': 'Análisis de Ventas Adventures Work Cycles',
        'projects.p3Desc': 'Optimización de la toma de decisiones estratégicas mediante el análisis de ventas, inventario, clientes y tendencias del mercado. Modelado en SQL Server y dashboard ejecutivo en Power BI con KPIs en tiempo real y análisis de rentabilidad.',
        'projects.p4Title': 'Análisis Estratégico COVID-19 (Biogenesys)',
        'projects.p4Desc': 'Análisis exploratorio, limpieza y modelado geoespacial para respaldar la expansión de Biogenesys en Latinoamérica. Integración de Python (Pandas, GeoPandas, Scikit-learn), SQL y un dashboard interactivo en Power BI para explorar la incidencia regional.',
        'projects.p5Title': 'MyStreamerSearcher – Buscador en Python',
        'projects.p5Desc': 'Proyecto final de Programación en Python: aplicación interactiva con autenticación de usuarios, persistencia en JSON y filtros por género y plataforma de streaming para consultar estrenos del mes y gestionar listas de favoritos.',
        'contact.eyebrow': 'Conectemos',
        'contact.title': 'Hablemos de tu Proyecto o Equipo',
        'contact.subtitle': 'Disponible para roles de Data Engineer, Data Analyst o proyectos de optimización SQL & BI (Remoto / Híbrido)',
        'contact.infoTitle': 'Información de Contacto',
        'contact.phoneLabel': 'Teléfono',
        'contact.locationLabel': 'Ubicación',
        'contact.locationValue': 'Buenos Aires, Argentina (Remoto / Híbrido)',
        'contact.cvPrompt': '¿Querés revisar mi currículum completo en formato imprimible o PDF?',
        'contact.cvBtn': 'Abrir CV (Español / English)',
        'contact.nameLabel': 'Nombre completo',
        'contact.namePh': 'Tu nombre completo',
        'contact.emailLabel': 'Correo electrónico',
        'contact.emailPh': 'tu@email.com',
        'contact.subjectLabel': 'Asunto',
        'contact.subjectPh': 'Oportunidad laboral o proyecto de datos',
        'contact.messageLabel': 'Mensaje',
        'contact.messagePh': 'Cuéntame sobre el puesto, equipo o proyecto...',
        'contact.submitBtn': 'Enviar Mensaje',
        'footer.copy': '© 2026 Nicole Viviant — Data Engineer & Data Analyst. Todos los derechos reservados.',
        'footer.tagline': 'Arquitecturas de datos eficientes, SQL Server de alto rendimiento y decisiones impulsadas por datos.',
        'form.sending': 'Enviando...',
        'form.success': '¡Mensaje enviado correctamente! Me pondré en contacto contigo pronto.',
        'form.error': 'Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.',
        'form.networkError': 'Error de conexión. Verifica tu internet e intenta nuevamente.',
        'form.req': 'Este campo es obligatorio',
        'form.invalidEmail': 'Por favor, ingresa un email válido',
        'form.shortName': 'El nombre debe tener al menos 2 caracteres'
    },
    en: {
        'meta.title': 'Nicole Viviant | Data Engineer & Data Analyst',
        'nav.home': 'Home',
        'nav.about': 'Experience',
        'nav.skills': 'Skills',
        'nav.education': 'Education',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'hero.badge': 'C1 Advanced English • Open to Remote / Hybrid',
        'hero.greeting': "Hi, I'm",
        'hero.role': 'Data Engineer & Data Analyst',
        'hero.description': 'I design data architectures, optimize SQL Server (T-SQL) stored procedures, automate ETL/job pipelines, and build production Business Intelligence solutions. I combine hands-on engineering—cutting execution times by 45% to 80%—with 7+ years of client-facing and stakeholder communication experience.',
        'hero.ctaProjects': 'View Projects',
        'hero.ctaCV': 'View / Download CV',
        'hero.ctaContact': 'Contact Me',
        'hero.h1Title': 'SQL Server & T-SQL',
        'hero.h1Desc': 'Stored Procedures, SQL Agent Jobs, ETL/ELT, indexing & production tuning.',
        'hero.h2Title': 'Python & Data Science',
        'hero.h2Desc': 'Pandas, NumPy, Scikit-learn, Apps Script & automated data pipelines.',
        'hero.h3Title': 'Looker Studio & Power BI',
        'hero.h3Desc': 'Analytical modeling, DAX, Power Query & executive business dashboards.',
        'hero.h4Title': 'QA, Control & AI Agents',
        'hero.h4Desc': 'Testing validation (EXCEPT), transaction safety, and AI-agent workflows under strict technical review.',
        'about.eyebrow': 'Career Journey',
        'about.title': 'Experience & Profile',
        'about.subtitle': 'Production data engineering, SQL Server optimization, and clear alignment with business teams',
        'about.profileTitle': 'Technical & Business Focus',
        'about.p1': 'As a Data Engineer & Data Analyst, I specialize in data architecture design, set-based T-SQL refactoring in SQL Server, nightly ETL automation with SQL Server Agent Jobs, and executive BI dashboards in Looker Studio and Power BI.',
        'about.p2': 'My edge comes from pairing high-performance SQL engineering—with strict transactional safety, multi-environment portability, and QA rigor—with 7+ years in customer operations, enabling me to turn real user pain points into reliable data products.',
        'about.p3': 'I also leverage AI agents intensively in my daily workflow to accelerate delivery, boost productivity, and strengthen error handling—always working in a coordinated, responsible way by thoroughly reviewing and validating every output before production.',
        'about.pillar1Title': 'Set-Based Refactoring',
        'about.pillar1Desc': 'Replacing costly patterns with CROSS APPLY, CTEs, indexed temp tables, and reducing remote Linked Server reads.',
        'about.pillar2Title': 'Production Reliability',
        'about.pillar2Desc': 'Short TRY...CATCH transactions, concurrency locks (sp_getapplock, UPDLOCK, HOLDLOCK), and EXCEPT data validation.',
        'about.pillar3Title': 'BI & Analytical Layer',
        'about.pillar3Desc': 'Daily analytical views and indexed tables powering Logistics & HR dashboards in Looker Studio, Power BI (DAX), and internal apps.',
        'about.pillar4Title': 'Stakeholders & Support',
        'about.pillar4Desc': 'Requirements gathering via Google Meet, formal email specs, agile daily tracking, and bilingual support (ES / EN C1).',
        'exp.pennaRole': 'Data Engineer / Data Analyst',
        'exp.pennaDate': 'Sep 2025 – Dec 2026 (1 yr 4 mos)',
        'exp.m1Val': '80% faster',
        'exp.m1Label': 'Nightly Pipelines',
        'exp.m1Desc': 'From 153s to 30s in SQL Server',
        'exp.m2Val': '< 1s response',
        'exp.m2Label': 'Daily Operational SPs',
        'exp.m2Desc': 'Up to 57% faster in T-SQL',
        'exp.pennaB1': '<strong>SQL Optimization & Refactoring:</strong> Optimized critical stored procedures in the Driver Events module, achieving 45.3% average speedup and 52.0% on daily interactive actions (< 1s, up to 57.3%) via incremental range scoping, consolidated updates, and cutting Linked Server reads from 3 to 1.',
        'exp.pennaB2': '<strong>Nightly Pipeline Tuning:</strong> Refactored a critical stored procedure inside a nightly fleet-sync job, achieving an 80.2% runtime reduction (153s to 30s) and cutting the ~123s bottleneck to < 10ms by replacing ROW_NUMBER() with CROSS APPLY TOP (1) over a clustered index (Index Seek) and indexed temp tables.',
        'exp.pennaB3': '<strong>ETL Automation & Agent Jobs:</strong> Designed, built, and maintained SQL Server Agent Jobs, stored procedures, and indexed tables feeding daily HR and Logistics dashboards (drivers, fleet units, workshops, and vendors) with early cost-anomaly detection.',
        'exp.pennaB4': '<strong>BI Architecture & Transaction Safety:</strong> Modeled analytical views for Looker Studio and internal web tools. Standardized short transactions (TRY...CATCH, BEGIN TRAN / COMMIT / ROLLBACK), sp_getapplock concurrency, COLLATE DATABASE_DEFAULT portability, UTC to UTC-3 adjustment, bidirectional EXCEPT QA (0 diffs), and rollback scripts.',
        'exp.pennaB5': '<strong>Requirements & Agile Delivery:</strong> Gathered requirements with Logistics and HR stakeholders via Google Meet, formalized specs by email, estimated timelines with tech leads, and tracked progress in daily stand-ups.',
        'exp.opsRole': 'Operations, POS Systems & Customer Service',
        'exp.opsCompany': 'Retail, Hospitality & Recreation Venues',
        'exp.opsDate': 'Dec 2016 – May 2024 (7+ yrs)',
        'exp.m3Val': '7+ years',
        'exp.m3Label': 'Business Acumen',
        'exp.m3Desc': 'Direct client & operational alignment',
        'exp.m4Val': 'C1 English',
        'exp.m4Label': 'Bilingual Communication',
        'exp.m4Desc': 'Fluent spoken & written with clients',
        'exp.opsB1': 'End-to-end operations in fast-paced environments: personalized customer assistance and agile issue/complaint resolution.',
        'exp.opsB2': 'Daily operation of POS systems and commercial databases, cash register openings, reconciliations, and accurate sales logging.',
        'exp.opsB3': 'Inventory control, expiration tracking, restocking, and daily coordination with suppliers and distributors.',
        'skills.eyebrow': 'Tech Stack',
        'skills.title': 'Technical Skills',
        'skills.subtitle': 'Languages, database engineering practices, and BI tools applied in production and analytics projects',
        'skills.cat1Title': 'Databases & Data Engineering',
        'skills.cat1Sub': 'SQL Tuning, ETL/ELT & Transaction Control',
        'skills.cat2Title': 'Languages & Data Science',
        'skills.cat2Sub': 'Analytics, Scripting & Machine Learning',
        'skills.cat3Title': 'BI, Visualization & Cloud',
        'skills.cat3Sub': 'Executive Dashboards & Reporting',
        'skills.cat4Title': 'QA, AI Agents & Methodologies',
        'skills.cat4Sub': 'Responsible AI Workflows, QA & Agile Delivery',
        'skills.aiPill': 'AI Agents (Human-in-the-Loop & QA)',
        'skills.aiDebugPill': 'AI-Assisted Debugging & Error Handling',
        'edu.eyebrow': 'Continuous Learning',
        'edu.title': 'Education, Languages & Certificates',
        'edu.subtitle': 'Ongoing technical training in data engineering, advanced analytics, BI, and machine learning',
        'edu.academicTitle': 'Education & Certifications',
        'edu.cac': 'Python Programming',
        'edu.ba': 'Soft Skills & HTML',
        'edu.eddis': 'Mobile Device Repair & Programming',
        'edu.school': 'High School Diploma in Economics & Business Administration',
        'edu.langTitle': 'Languages',
        'edu.esName': 'Spanish',
        'edu.esLevel': 'Native',
        'edu.esDesc': 'Executive communication, technical documentation, and direct support for teams and clients.',
        'edu.enName': 'English',
        'edu.enLevel': 'C1 Advanced (Fluent)',
        'edu.enDesc': 'Fluent spoken and written English for international teams, documentation, and technical meetings.',
        'edu.ptName': 'Portuguese',
        'edu.ptLevel': 'Basic',
        'edu.ptDesc': 'Reading comprehension and basic communication in regional contexts.',
        'certs.title': 'Verified Certificates',
        'certs.subtitle': 'Click any certificate to inspect it in full size',
        'certs.c1Title': 'English Proficiency Certificate',
        'certs.c4Title': 'Python Programming',
        'certs.c5Title': 'Soft Skills & HTML',
        'certs.c6Title': 'Mobile Device Repair & Programming',
        'projects.eyebrow': 'Case Studies',
        'projects.title': 'Featured Projects',
        'projects.subtitle': 'Selected work in data engineering, SQL Server, Business Intelligence, automation, and Python',
        'projects.filterAll': 'All',
        'projects.filterDE': 'Data Engineering & SQL',
        'projects.filterBI': 'BI & Dashboards',
        'projects.filterPy': 'Python & ML',
        'projects.p1Title': 'Gametime Stats – NBA Analytics Consultancy',
        'projects.p1Desc': 'Applied project at Henry Bootcamp: data engineering, SQL Server / GCP data warehouse, and Python analytical models to forecast key metrics and optimize tactical performance for the Los Angeles Lakers via Power BI reports.',
        'projects.p2Title': 'DataWise Consulting – E-Commerce BI',
        'projects.p2Desc': 'Talento Tech capstone project: automated data ingestion and cleaning pipeline from Google Sheets using Apps Script, exploratory analysis, and an interactive Looker Studio dashboard tracking sales, top products, and buyer behavior.',
        'projects.p3Title': 'Adventure Works Cycles Sales Analytics',
        'projects.p3Desc': 'Strategic decision-support project analyzing sales, inventory, customers, and market trends. Backed by SQL Server modeling and an executive Power BI dashboard with real-time KPIs and profitability analysis.',
        'projects.p4Title': 'COVID-19 Strategic Analysis (Biogenesys)',
        'projects.p4Desc': 'Exploratory analysis, data cleaning, and geospatial modeling supporting Biogenesys LATAM expansion. Combines Python (Pandas, GeoPandas, Scikit-learn), SQL, and an interactive Power BI dashboard.',
        'projects.p5Title': 'MyStreamerSearcher – Python CLI App',
        'projects.p5Desc': 'Python Programming final project: interactive application featuring user authentication, JSON persistence, and genre/streaming-platform filters to browse upcoming releases and manage watchlists.',
        'contact.eyebrow': "Let's Connect",
        'contact.title': "Let's Talk About Your Project or Team",
        'contact.subtitle': 'Open to Data Engineer, Data Analyst, or SQL & BI optimization roles (Remote / Hybrid)',
        'contact.infoTitle': 'Contact Information',
        'contact.phoneLabel': 'Phone',
        'contact.locationLabel': 'Location',
        'contact.locationValue': 'Buenos Aires, Argentina (Remote / Hybrid)',
        'contact.cvPrompt': 'Want to review my full resume in a clean printable or PDF format?',
        'contact.cvBtn': 'Open CV (Español / English)',
        'contact.nameLabel': 'Full Name',
        'contact.namePh': 'Your full name',
        'contact.emailLabel': 'Email Address',
        'contact.emailPh': 'you@email.com',
        'contact.subjectLabel': 'Subject',
        'contact.subjectPh': 'Job opportunity or data project',
        'contact.messageLabel': 'Message',
        'contact.messagePh': 'Tell me about the role, team, or project...',
        'contact.submitBtn': 'Send Message',
        'footer.copy': '© 2026 Nicole Viviant — Data Engineer & Data Analyst. All rights reserved.',
        'footer.tagline': 'Efficient data architectures, high-performance SQL Server, and data-driven decisions.',
        'form.sending': 'Sending...',
        'form.success': 'Message sent successfully! I will get back to you soon.',
        'form.error': 'There was an error sending your message. Please try again.',
        'form.networkError': 'Connection error. Please check your internet and try again.',
        'form.req': 'This field is required',
        'form.invalidEmail': 'Please enter a valid email address',
        'form.shortName': 'Name must be at least 2 characters long'
    }
};

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.es[key] || key;
}

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeLanguage();
    initializeNavigation();
    initializeProjectFilters();
    initializeFloatingChips();
    initializeScrollReveal();
    initializeCertificateModal();
    initializeContactForm();
    initializeAccessibility();
});

// Theme Management
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    html.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', currentTheme);
            localStorage.setItem('theme', currentTheme);
            updateThemeIcon(currentTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Language Switcher (ES / EN)
function initializeLanguage() {
    const langToggle = document.getElementById('lang-toggle');
    applyLanguage(currentLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            localStorage.setItem('portfolio-lang', currentLang);
            applyLanguage(currentLang);
        });
    }
}

function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.title = t('meta.title');

    const langLabel = document.getElementById('lang-label');
    if (langLabel) {
        langLabel.textContent = lang === 'es' ? 'EN' : 'ES';
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        const value = t(key);
        if (key.startsWith('exp.pennaB')) {
            el.innerHTML = value;
        } else {
            el.textContent = value;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', t(key));
    });

    const heroCvBtn = document.getElementById('hero-cv-btn');
    const contactCvBtn = document.getElementById('contact-cv-btn');
    if (heroCvBtn) heroCvBtn.href = `cv.html?lang=${lang}`;
    if (contactCvBtn) contactCvBtn.href = `cv.html?lang=${lang}`;
}

// Navigation, Smooth Scroll & Mobile Drawer
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.getElementById('nav-links');
    const header = document.querySelector('.header');

    function onScroll() {
        const scrollY = window.pageYOffset;

        if (header) {
            header.classList.toggle('scrolled', scrollY > 60);
        }

        let current = '';
        sections.forEach((section) => {
            const top = section.offsetTop - 160;
            if (scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                onScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            const isActive = navLinksContainer.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active', isActive);
            mobileMenuBtn.setAttribute('aria-expanded', String(isActive));
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            const headerHeight = header ? header.offsetHeight : 0;
            window.scrollTo({
                top: target.offsetTop - headerHeight - 16,
                behavior: 'smooth'
            });

            if (navLinksContainer && navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
                if (mobileMenuBtn) {
                    mobileMenuBtn.classList.remove('active');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
}

// Project Category Filters
function initializeProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projectCards.forEach((card) => {
                const categories = (card.getAttribute('data-category') || '').split(' ');
                const show = filter === 'all' || categories.includes(filter);
                card.classList.toggle('hidden', !show);
            });
        });
    });
}

// Floating Tech Chips Animation
function initializeFloatingChips() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const chips = document.querySelectorAll('.floating-chip');
    chips.forEach((chip, index) => {
        const speed = parseFloat(chip.getAttribute('data-speed')) || 1.5;
        let angle = (Math.PI * 2 * index) / Math.max(chips.length, 1);

        function animate() {
            angle += 0.008 * speed;
            const x = Math.cos(angle) * 8;
            const y = Math.sin(angle * 1.4) * 7;
            chip.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    });
}

// Scroll Reveal Observer
function initializeScrollReveal() {
    const targets = document.querySelectorAll(
        '.hero-pillar-card, .summary-card, .pillar-card, .timeline-item, .skill-bento-card, .edu-card, .lang-card, .certificate-card, .project-card, .contact-info, .contact-form'
    );

    targets.forEach((el) => el.classList.add('reveal'));

    if (!('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('animate'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
}

// Certificate Lightbox Modal
function initializeCertificateModal() {
    const modal = document.getElementById('certificate-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.querySelector('.modal-close');
    const cards = document.querySelectorAll('.certificate-card');

    if (!modal || !modalImg) return;

    function openModal(card) {
        const img = card.querySelector('.certificate-image img');
        if (!img) return;
        modalImg.src = img.src;
        modalImg.alt = img.alt || 'Certificate';
        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
        });
    }

    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.classList.remove('active');
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 250);
    }

    cards.forEach((card) => {
        card.addEventListener('click', () => openModal(card));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(card);
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeModal();
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Contact Form Validation & Formspree Submission
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm(form)) return;

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>${t('form.sending')}</span><i class="fas fa-spinner fa-spin"></i>`;
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        })
            .then((res) => {
                if (res.ok) {
                    showNotification(t('form.success'), 'success');
                    form.reset();
                    clearFormErrors(form);
                } else {
                    showNotification(t('form.error'), 'error');
                }
            })
            .catch(() => {
                showNotification(t('form.networkError'), 'error');
            })
            .finally(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
                submitBtn.classList.remove('loading');
            });
    });

    form.querySelectorAll('input, textarea').forEach((field) => {
        field.addEventListener('blur', () => validateField(field));
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) validateField(field);
        });
    });
}

function validateForm(form) {
    let valid = true;
    form.querySelectorAll('input, textarea').forEach((field) => {
        if (!validateField(field)) valid = false;
    });
    return valid;
}

function validateField(field) {
    const val = field.value.trim();
    let valid = true;
    let msg = '';

    if (field.hasAttribute('required') && val === '') {
        valid = false;
        msg = t('form.req');
    } else if (field.type === 'email' && val !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        valid = false;
        msg = t('form.invalidEmail');
    } else if (field.name === 'name' && val.length > 0 && val.length < 2) {
        valid = false;
        msg = t('form.shortName');
    }

    if (valid) {
        field.classList.remove('error');
        const old = field.parentNode.querySelector('.error-message');
        if (old) old.remove();
    } else {
        field.classList.add('error');
        let err = field.parentNode.querySelector('.error-message');
        if (!err) {
            err = document.createElement('div');
            err.className = 'error-message';
            field.parentNode.appendChild(err);
        }
        err.textContent = msg;
    }

    return valid;
}

function clearFormErrors(form) {
    form.querySelectorAll('.error-message').forEach((el) => el.remove());
    form.querySelectorAll('.error').forEach((el) => el.classList.remove('error'));
}

function showNotification(message, type = 'info') {
    const note = document.createElement('div');
    const bgMap = {
        success: '#059669',
        error: '#DC2626',
        info: '#2563EB'
    };

    Object.assign(note.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: '10001',
        background: bgMap[type] || bgMap.info,
        color: '#FFFFFF',
        padding: '1rem 1.25rem',
        borderRadius: '0.75rem',
        boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        maxWidth: '380px',
        fontSize: '0.92rem',
        fontWeight: '500'
    });

    const text = document.createElement('span');
    text.textContent = message;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '×';
    Object.assign(closeBtn.style, {
        background: 'none',
        border: 'none',
        color: '#FFFFFF',
        fontSize: '1.25rem',
        cursor: 'pointer',
        marginLeft: 'auto'
    });
    closeBtn.addEventListener('click', () => note.remove());

    note.appendChild(text);
    note.appendChild(closeBtn);
    document.body.appendChild(note);

    setTimeout(() => {
        if (note.parentNode) note.remove();
    }, 5500);
}

// Keyboard Focus Helper
function initializeAccessibility() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') document.body.classList.add('keyboard-navigation');
    });
    document.addEventListener('click', () => {
        document.body.classList.remove('keyboard-navigation');
    });
}
