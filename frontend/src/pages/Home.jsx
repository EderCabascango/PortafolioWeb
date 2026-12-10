import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { getApiUrl } from '../api/config';

function Home() {
    const [projects, setProjects] = useState([]);
    const [githubRepos, setGithubRepos] = useState([]);
    const [loading, setLoading] = useState(true);

    const GITHUB_USERNAME = "EderCabascango";
    const cvDownloadUrl = getApiUrl('/static/files/Wladimir_Cabascango_CV_DataScientist.pdf');

    // Rich tech stack with real Devicon classes & custom icons
    const SKILLS_LIST = [
        { name: "Python", icon: "devicon-python-plain colored" },
        { name: "PyTorch", icon: "devicon-pytorch-original colored" },
        { name: "TensorFlow", icon: "devicon-tensorflow-original colored" },
        { name: "Scikit-Learn", icon: "devicon-scikitlearn-plain colored" },
        { name: "XGBoost", icon: "fas fa-bolt text-warning" },
        { name: "Docker", icon: "devicon-docker-plain colored" },
        { name: "Kubernetes", icon: "devicon-kubernetes-plain colored" },
        { name: "Azure", icon: "devicon-azure-plain colored" },
        { name: "Google Cloud", icon: "devicon-googlecloud-plain colored" },
        { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
        { name: "Databricks", icon: "devicon-apache-plain colored" },
        { name: "MLflow", icon: "fas fa-flask text-info" },
        { name: "Airflow", icon: "devicon-apache-plain colored" },
        { name: "Kafka", icon: "devicon-apachekafka-original colored" },
        { name: "FastAPI", icon: "devicon-fastapi-plain colored" },
        { name: "Django 5", icon: "devicon-django-plain colored" },
        { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
        { name: "MySQL", icon: "devicon-mysql-plain colored" },
        { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
        { name: "Power BI", icon: "fas fa-chart-pie text-warning" },
        { name: "Git", icon: "devicon-git-plain colored" },
        { name: "LangChain", icon: "fas fa-link text-success" },
        { name: "LangGraph", icon: "fas fa-network-wired text-info" }
    ];

    // Official Fallback Repositories matching exact user pipeline
    const FALLBACK_REPOS = [
        {
            id: 1,
            name: "favorita-store-sales-forecasting-mlops",
            description: "End-to-End Retail Forecasting & Intelligence System. Features automated Medallion ETL pipeline, purge-validated temporal feature engine for multi-series demand, gradient boosting models, inventory risk evaluation, MLflow model registry, FastAPI REST service, and Streamlit UI.",
            language: "Jupyter Notebook",
            updated_at: "2026-09-19T10:00:00Z",
            html_url: `https://github.com/${GITHUB_USERNAME}/favorita-store-sales-forecasting-mlops`,
            stargazers_count: 0,
            forks_count: 0
        },
        {
            id: 2,
            name: "Credit-Risk---XGboost",
            description: "Proyecto de analisis de riesgo crediticio con desbalance de clases en la variable a predecir, desarrollado en databricks y ejecutado en un notebook con XGBoost",
            language: "Jupyter Notebook",
            updated_at: "2026-08-28T10:00:00Z",
            html_url: `https://github.com/${GITHUB_USERNAME}/Credit-Risk---XGboost`,
            stargazers_count: 0,
            forks_count: 0
        },
        {
            id: 3,
            name: "Production-Grade-Serverless-ML-Pipeline-with-Least-Privilege-IAM-on-GCP",
            description: "Production-ready serverless ML inference pipeline orchestrating data preparation in BigQuery, GCS model retrieval, and batch prediction with Vertex AI Pipelines (KFP) & Cloud Run. Features enterprise-grade multi-project separation and strict least-privilege IAM configuration.",
            language: "Python",
            updated_at: "2026-08-03T10:00:00Z",
            html_url: `https://github.com/${GITHUB_USERNAME}/Production-Grade-Serverless-ML-Pipeline-with-Least-Privilege-IAM-on-GCP`,
            stargazers_count: 0,
            forks_count: 0
        },
        {
            id: 4,
            name: "ISP-CRM-AI",
            description: "Proyecto de implementación de un CRM para un ISP potenciado por IA",
            language: "Dart",
            updated_at: "2026-07-22T10:00:00Z",
            html_url: `https://github.com/${GITHUB_USERNAME}/ISP-CRM-AI`,
            stargazers_count: 0,
            forks_count: 0
        },
        {
            id: 5,
            name: "Agenda-bot",
            description: "Implementación técnica en curso.",
            language: "JavaScript",
            updated_at: "2026-07-15T10:00:00Z",
            html_url: `https://github.com/${GITHUB_USERNAME}/Agenda-bot`,
            stargazers_count: 0,
            forks_count: 0
        },
        {
            id: 6,
            name: "Railway-FastApi-Datapath",
            description: "Este proyecto consiste en el desarrollo, contenedorización y despliegue de una API de Machine Learning utilizando el framework FastAPI.",
            language: "Python",
            updated_at: "2026-07-14T10:00:00Z",
            html_url: `https://github.com/${GITHUB_USERNAME}/Railway-FastApi-Datapath`,
            stargazers_count: 0,
            forks_count: 0
        }
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch internal projects
                const projectsRes = await axios.get(getApiUrl('/api/projects/'));
                if (projectsRes.data && projectsRes.data.length > 0) {
                    setProjects(projectsRes.data);
                }

                // Fetch GitHub repos
                const githubRes = await axios.get(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
                if (githubRes.data && githubRes.data.length > 0) {
                    setGithubRepos(githubRes.data);
                } else {
                    setGithubRepos(FALLBACK_REPOS);
                }
            } catch (err) {
                console.warn("Using fallback GitHub repos:", err);
                setGithubRepos(FALLBACK_REPOS);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const reposToDisplay = githubRepos.length > 0 ? githubRepos : FALLBACK_REPOS;

    return (
        <div className="container-fluid p-0">
            {/* HERO SECTION — EXACT HIERARCHY AS SPECIFIED */}
            <section className="hero">
                <div className="hero__stage">
                    <div className="hero__art">
                        <h1 className="name">
                            <span>Wladimir</span>
                            <span>Cabascango</span>
                        </h1>
                        <img 
                            className="hero__photo" 
                            src="/profile_hero.png" 
                            alt="Wladimir Cabascango" 
                            onError={(e) => {
                                e.target.src = getApiUrl('/static/images/profile3.png');
                            }}
                        />
                    </div>
                    
                    <div className="hero__info">
                        <div className="hero-role-text">MLOps Engineer & Data Scientist</div>
                        
                        <p className="hero-bio-text">
                            Científico de Datos e Ingeniero MLOps con +10 años de trayectoria en el sector tecnológico y 3 años enfocado en el desarrollo y despliegue de soluciones de Machine Learning. Especializado en arquitecturas RAG y pipelines de datos en producción.
                        </p>
                        
                        <div className="d-flex flex-wrap gap-2">
                            <Link to="/projects" className="btn-hero-dark">
                                <i className="fas fa-sparkles text-warning"></i>
                                <span>Ver Proyectos</span>
                            </Link>
                            <a 
                                href="https://wa.me/593939008880" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="btn-hero-white"
                            >
                                <i className="fab fa-whatsapp text-success fs-5"></i>
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </div>

                    <div className="hero__quote">
                        <div className="hero-signature-cursive">
                            Wladimir Cabascango
                        </div>
                        
                        <div className="hero-quote-row">
                            <span className="hero-quote-mark">“</span>
                            <span>I turn data into intelligent solutions</span>
                        </div>

                        <div className="hero-social-icons-only">
                            <a 
                                href="https://www.linkedin.com/in/wladimir-cabascango-data/" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="social-circle-btn"
                                title="LinkedIn"
                            >
                                <i className="fab fa-linkedin-in text-info"></i>
                            </a>
                            <a 
                                href="https://github.com/EderCabascango" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="social-circle-btn"
                                title="GitHub"
                            >
                                <i className="fab fa-github"></i>
                            </a>
                            <a 
                                href="https://www.instagram.com/wladimireder/" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="social-circle-btn"
                                title="Instagram"
                            >
                                <i className="fab fa-instagram text-danger"></i>
                            </a>
                            <a 
                                href="https://www.facebook.com/ederwladimir.cabascangovelasquez.7" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="social-circle-btn"
                                title="Facebook"
                            >
                                <i className="fab fa-facebook-f text-primary"></i>
                            </a>
                            <a 
                                href="https://www.tiktok.com/@wlad8eder" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="social-circle-btn"
                                title="TikTok"
                            >
                                <i className="fab fa-tiktok text-white"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* INFINITE SKILLS TICKER WITH REAL LOGOS */}
            <section className="skills-ticker-wrapper">
                <div className="skills-ticker-track">
                    {[...SKILLS_LIST, ...SKILLS_LIST].map((skill, index) => (
                        <div className="skill-pill" key={index}>
                            <i className={skill.icon}></i>
                            <span>{skill.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            <div className="container py-5">
                {/* LO QUE HAGO */}
                <section className="py-5">
                    <div className="text-center mb-5">
                        <span className="badge-tech mb-2">CAPACIDADES TÉCNICAS</span>
                        <h2 className="section-title">LO QUE <span className="text-gradient">HAGO</span></h2>
                        <p className="text-secondary mx-auto" style={{ maxWidth: '720px', fontSize: '1.05rem', lineHeight: '1.7' }}>
                            Diseño y despliego sistemas end-to-end: desde la arquitectura de datos e ingeniería de modelos, hasta la infraestructura MLOps lista para producción.
                        </p>
                    </div>

                    <div className="row g-4">
                        {[
                            {
                                title: "Machine Learning & IA Agéntica",
                                icon: "fa-brain",
                                badge: "Modelado & IA",
                                points: [
                                    "Modelos predictivos y de clasificación con XGBoost, Random Forest y redes neuronales.",
                                    "Agentes de IA con LangChain y LangGraph, con herramientas, MCP y consultas en lenguaje natural sobre datos del negocio.",
                                    "RAG empresarial con búsqueda híbrida y evaluación de respuestas con LLM-as-a-judge.",
                                    "Monitoreo y observabilidad de LLMs y agentes: trazas, latencia, costos y calidad de respuestas."
                                ]
                            },
                            {
                                title: "MLOps & Cloud Infrastructure",
                                icon: "fa-infinity",
                                badge: "Producción E2E",
                                points: [
                                    "Diseño de pipelines de entrenamiento y despliegue continuo (CI/CD) con Azure ML, MLflow y Docker.",
                                    "Infraestructura como Código (IaC con Bicep) en Azure y GCP para arquitecturas reproducibles y seguras.",
                                    "Monitoreo de salud del modelo en tiempo real, detección de data drift y observabilidad con Application Insights."
                                ]
                            },
                            {
                                title: "Data Engineering & Analytics",
                                icon: "fa-database",
                                badge: "Datos & BI",
                                points: [
                                    "Construcción de pipelines ETL/ELT automatizados para la integración de múltiples fuentes de datos heterogéneas.",
                                    "Arquitecturas de almacenamiento con PostgreSQL, pgvector para búsqueda vectorial, MySQL y Data Lakes.",
                                    "Desarrollo de Dashboards ejecutivos interactivos en Power BI conectados a fuentes en tiempo real."
                                ]
                            }
                        ].map((item, index) => (
                            <div className="col-lg-4 col-md-6" key={index}>
                                <div className="specialty-card d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div className="specialty-icon-box">
                                            <i className={`fas ${item.icon}`}></i>
                                        </div>
                                        <span className="badge-tech">{item.badge}</span>
                                    </div>
                                    <h4 className="fw-bold mb-3 text-white" style={{ fontSize: '1.25rem' }}>{item.title}</h4>
                                    <ul className="list-unstyled mb-0 flex-grow-1">
                                        {item.points.map((pt, i) => (
                                            <li key={i} className="d-flex align-items-start mb-3 text-secondary" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>
                                                <i className="fas fa-check-circle text-warning mt-1 me-2" style={{ fontSize: '0.85rem' }}></i>
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* TRAYECTORIA PROFESIONAL */}
                <section className="py-5 mt-4">
                    <div className="d-flex flex-wrap justify-content-between align-items-end mb-5">
                        <div>
                            <span className="badge-tech mb-2">EXPERIENCIA</span>
                            <h2 className="section-title mb-0">Trayectoria <span className="text-gradient">Profesional</span></h2>
                        </div>
                        <a 
                            href={cvDownloadUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="btn-premium mt-3 mt-md-0"
                        >
                            <i className="fas fa-file-pdf me-2"></i> Descargar CV Completo (PDF)
                        </a>
                    </div>

                    <div className="experience-list">
                        {[
                            {
                                company: "FuyuTech",
                                role: "Fundador e Ingeniero Lead de IA / MLOps",
                                period: "Ene 2026 – Presente",
                                location: "Quito, Ecuador",
                                tags: ["Azure AI", "GCP", "MLOps", "Docker", "ETL Pipelines", "APIs"],
                                achievements: [
                                    "Diseñé y construí arquitecturas de datos de extremo a extremo y flujos de automatización comercial integrando pipelines ETL, APIs personalizadas e inteligencia artificial.",
                                    "Desplegué modelos de Machine Learning y pipelines de MLOps en entornos cloud (Azure/GCP), utilizando seguimiento de experimentos, orquestación de datos y contenedores Docker.",
                                    "Automaticé procesos de analítica de negocio e integración de datos para reducir tiempos de procesamiento de información y apoyar la toma de decisiones basada en datos."
                                ]
                            },
                            {
                                company: "SAITEL.EC",
                                role: "Ingeniero de Machine Learning / Analista de Datos",
                                period: "Oct 2020 – Feb 2026",
                                location: "Quito, Ecuador",
                                tags: ["XGBoost", "RandomForest", "Azure ML", "MLflow", "Airflow", "Power BI", "MySQL"],
                                achievements: [
                                    "Construí e implementé un modelo de predicción de fallos WAN utilizando un ensemble de RandomForest + XGBoost sobre más de 50K eventos de red, alcanzando 85% de precisión.",
                                    "Reduje el tiempo de detección de fallos de 3 horas a 30 minutos y ayudé a prevenir más de 25 incidentes críticos en 6 meses.",
                                    "Diseñé un pipeline de MLOps con Azure ML, MLflow y Apache Airflow para reentrenamiento automatizado y mejora continua del modelo, con despliegues sin tiempo de inactividad.",
                                    "Automaticé el sistema de reportes de red con Python + MySQL, reduciendo los errores operacionales en 25% y el tiempo de procesamiento manual en 40%, con impacto en más de 100 usuarios.",
                                    "Construí tableros de monitoreo en tiempo real en Power BI conectados a Azure Data Lake, haciendo seguimiento de más de 50 KPIs de red con alertas automatizadas.",
                                    "Estandaricé la recopilación y el preprocesamiento de datos provenientes de 5 fuentes de red (OLT, ONUs y sistemas internos), mejorando la calidad de los datos para analítica y pipelines de ML."
                                ]
                            },
                            {
                                company: "GADIP CAYAMBE",
                                role: "Analista de TI Junior",
                                period: "Jun 2019 – Dic 2019",
                                location: "Cayambe, Ecuador",
                                tags: ["MySQL", "LAN/WLAN", "IT Infrastructure", "Soporte Técnico"],
                                achievements: [
                                    "Resolví problemas de redes LAN/WLAN y proporcioné soporte técnico para infraestructura municipal.",
                                    "Realicé análisis de bases de datos MySQL para apoyar la toma de decisiones estratégicas de TI en sistemas municipales."
                                ]
                            },
                            {
                                company: "GOBLIN TECH TECHNOLOGY CENTER",
                                role: "Técnico de Sistemas LAN",
                                period: "Ene 2010 – Jun 2015",
                                location: "Quito, Ecuador",
                                tags: ["Hardware", "CCTV", "LAN/WLAN", "Soporte"],
                                achievements: [
                                    "Implementé y mantuve infraestructura empresarial LAN/WLAN y proporcioné soporte técnico a más de 100 usuarios.",
                                    "Desplegué y administré sistemas de seguridad CCTV y realicé mantenimiento preventivo y correctivo de hardware."
                                ]
                            }
                        ].map((exp, index) => (
                            <div className="exp-card" key={index}>
                                <div className="row">
                                    <div className="col-lg-4 mb-3 mb-lg-0">
                                        <div className="text-warning fw-bold small mb-1">{exp.period}</div>
                                        <h4 className="fw-bold text-white mb-1" style={{ fontSize: '1.35rem' }}>{exp.company}</h4>
                                        <div className="text-muted small mb-3">
                                            <i className="fas fa-map-marker-alt me-1 text-warning"></i> {exp.location}
                                        </div>
                                        <div className="d-flex flex-wrap gap-2">
                                            {exp.tags.map((tag, tIdx) => (
                                                <span key={tIdx} className="badge-tech" style={{ fontSize: '0.72rem' }}>{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="col-lg-8">
                                        <h5 className="fw-bold text-white mb-3" style={{ fontSize: '1.15rem' }}>{exp.role}</h5>
                                        <ul className="list-unstyled mb-0">
                                            {exp.achievements.map((ach, aIdx) => (
                                                <li key={aIdx} className="d-flex align-items-start mb-2 text-secondary" style={{ fontSize: '0.94rem', lineHeight: '1.6' }}>
                                                    <i className="fas fa-circle-check text-warning mt-1 me-2" style={{ fontSize: '0.85rem' }}></i>
                                                    <span>{ach}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FORMACIÓN Y CERTIFICACIONES CLAVE */}
                <section className="py-5 mt-3">
                    <div className="text-center mb-5">
                        <span className="badge-tech mb-2">EDUCACIÓN CONTINUA</span>
                        <h2 className="section-title">Certificaciones y <span className="text-gradient">Especialización</span></h2>
                    </div>

                    <div className="row g-3">
                        {[
                            { title: "Agentic AI with LangChain and LangGraph", issuer: "IBM & Coursera", year: "2026", icon: "fas fa-robot text-info" },
                            { title: "Bootcamp en Ingeniería MLOps", issuer: "Datapath", year: "2026", icon: "fas fa-certificate text-warning" },
                            { title: "Google Cloud Computing Foundations", issuer: "Google Cloud", year: "2026", icon: "devicon-googlecloud-plain colored" },
                            { title: "Model Context Protocol (MCP) & Agent Skills", issuer: "Anthropic", year: "2026", icon: "fas fa-network-wired text-success" },
                            { title: "Azure AI Fundamentals (AI-900)", issuer: "Microsoft", year: "2025", icon: "devicon-azure-plain colored" },
                            { title: "Especialización en Deep Learning", issuer: "Coursera & DeepLearning.AI", year: "2025", icon: "fas fa-brain text-warning" },
                            { title: "Ingeniería en Telecomunicaciones", issuer: "Universidad Técnica del Norte", year: "2015 – 2021", icon: "fas fa-graduation-cap text-primary" }
                        ].map((cert, idx) => (
                            <div className="col-md-6 col-lg-4" key={idx}>
                                <div className="glass-card p-3 h-100 d-flex align-items-center gap-3">
                                    <div className="specialty-icon-box mb-0" style={{ width: '44px', height: '44px', minWidth: '44px' }}>
                                        <i className={cert.icon}></i>
                                    </div>
                                    <div className="flex-grow-1">
                                        <div className="fw-bold text-white" style={{ fontSize: '0.92rem' }}>{cert.title}</div>
                                        <div className="text-muted small">{cert.issuer} • <span className="text-warning">{cert.year}</span></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* PIPELINE DE DESARROLLO CONTINUO (REPOSITORIOS GITHUB) */}
                <section className="py-5 mt-4">
                    <div className="mb-4 text-center">
                        <h2 className="section-title mb-2">
                            Pipeline de <span className="text-gradient">Desarrollo Continuo</span>
                        </h2>
                        <p className="text-secondary">Repositorios con implementaciones técnicas recientes en GitHub.</p>
                    </div>

                    <div className="row g-4">
                        {reposToDisplay.map((repo, rIdx) => (
                            <div className="col-md-6 col-lg-4" key={repo.id || rIdx}>
                                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                                    <div className="repo-card">
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <i className="fab fa-github fa-2x text-white-50"></i>
                                            <div className="d-flex gap-3 small text-muted">
                                                <span><i className="far fa-star me-1"></i>{repo.stargazers_count ?? 0}</span>
                                                <span><i className="fas fa-code-branch me-1"></i>{repo.forks_count ?? 0}</span>
                                            </div>
                                        </div>
                                        <h5 className="repo-card-title mb-2">{repo.name}</h5>
                                        <p className="repo-card-desc">
                                            {repo.description || "Implementación técnica de Machine Learning / MLOps en curso."}
                                        </p>
                                        <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top border-secondary border-opacity-10">
                                            {repo.language && <span className="repo-tag">{repo.language}</span>}
                                            <span className="repo-updated">
                                                UPDATED: {new Date(repo.updated_at).toLocaleDateString('en-US')}
                                            </span>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CALL TO ACTION FINAL */}
                <section className="py-5 my-4">
                    <div className="glass-card p-5 text-center position-relative overflow-hidden" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255, 87, 34, 0.15) 0%, rgba(14, 16, 23, 0.95) 100%)' }}>
                        <span className="badge-tech mb-3">CONTACTO DIRECTO</span>
                        <h2 className="fw-bold mb-3 display-6 text-white">¿Listo para escalar tu arquitectura de IA a Producción?</h2>
                        <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '680px', fontSize: '1.05rem', lineHeight: '1.7' }}>
                            Combino experiencia en telecomunicaciones, rigor analítico en Machine Learning e ingeniería MLOps para construir modelos que resuelven problemas reales y generan valor tangible.
                        </p>
                        <div className="d-flex justify-content-center flex-wrap gap-3">
                            <a 
                                href={cvDownloadUrl} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="btn-hero-accent"
                            >
                                <i className="fas fa-file-pdf"></i>
                                <span>Descargar CV Completo</span>
                            </a>
                            <a 
                                href="https://wa.me/593939008880" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="btn-hero-white"
                            >
                                <i className="fab fa-whatsapp text-success fs-5"></i>
                                <span>Escribir por WhatsApp</span>
                            </a>
                            <a 
                                href="mailto:wladimireder@gmail.com" 
                                className="btn-hero-dark"
                            >
                                <i className="far fa-envelope text-warning"></i>
                                <span>wladimireder@gmail.com</span>
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Home;
