import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { getApiUrl } from '../api/config';

function Home() {
    const [projects, setProjects] = useState([]);
    const [books, setBooks] = useState([]);
    const [githubRepos, setGithubRepos] = useState([]);
    const [loading, setLoading] = useState(true);

    const GITHUB_USERNAME = "EderCabascango";
    const SKILLS = [
        "Python", "PyTorch", "TensorFlow", "Scikit-Learn", "Docker", "Kubernetes", 
        "Azure", "GCP", "MLflow", "FastAPI", "Django", "OpenCV", "YOLO", "RAG", 
        "OpenRouter", "Pandas", "SQL", "CI/CD", "Git"
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch internal projects
                const projectsRes = await axios.get(getApiUrl('/api/projects/'));
                setProjects(projectsRes.data);

                // Fetch internal books
                const booksRes = await axios.get(getApiUrl('/api/books/'));
                setBooks(booksRes.data.slice(0, 3));

                // Fetch GitHub repos
                const githubRes = await axios.get(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
                setGithubRepos(githubRes.data);
            } catch (err) {
                console.error("Error fetching data", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="container-fluid p-0">
            {/* Legend/Hero Section */}
            <div className="container">
                <div className="row align-items-center py-5 mb-3 mt-4">
                    <div className="col-lg-7 text-start">
                        <h1 className="display-1 fw-bold mb-1" style={{ letterSpacing: '-3px' }}>
                            Wladimir <span className="text-gradient">Cabascango</span>
                        </h1>
                        <div className="hero-subtitle mb-4 text-white-50">MLOPS ENGINEER | DATA SCIENTIST</div>
                        
                        <p className="lead text-secondary mb-5 mt-4" style={{ maxWidth: '650px', lineHeight: '1.8', fontSize: '1.2rem' }}>
                            Diseño y despliego arquitecturas de Inteligencia Artificial que escalan del laboratorio a la producción industrial. Especializado en el ciclo de vida completo (E2E) de la IA, con enfoque en Computer Vision, Optimización Logística y Sistemas RAG sobre infraestructuras cloud (Azure/GCP).
                        </p>
                        <div className="d-flex flex-wrap gap-3">
                            <Link to="/projects" className="btn-fuyu btn-premium text-decoration-none">
                                <i className="fas fa-rocket me-2"></i> Ver Proyectos
                            </Link>
                            <a href="https://wa.me/593939008880" target="_blank" rel="noopener noreferrer" className="btn-fuyu btn-whatsapp text-decoration-none">
                                <i className="fab fa-whatsapp me-2 fs-4"></i> WhatsApp
                            </a>
                            <a href="mailto:wladimireder@gmail.com" className="btn-fuyu btn-email text-decoration-none">
                                <i className="far fa-envelope me-2 fs-5"></i> Email
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-5 text-center d-none d-lg-block">
                        <div className="position-relative d-inline-block">
                            <div className="position-absolute top-50 start-50 translate-middle" style={{ width: '120%', height: '120%', background: 'var(--accent-gradient)', filter: 'blur(80px)', opacity: '0.1', zIndex: -1 }}></div>
                            <img 
                                src={getApiUrl('/static/images/profile.webp')} 
                                alt="Wladimir Cabascango" 
                                className="rounded-circle shadow-lg border border-secondary border-opacity-10 grayscale-on-hover mb-4"
                                style={{ width: "380px", height: "380px", objectFit: "cover", transition: 'all 0.5s ease' }} 
                            />
                            {/* Social Networks Icons Directly Under Photo */}
                            <div className="d-flex justify-content-center gap-3 mt-2">
                                {[
                                    { icon: 'fab fa-github', url: 'https://github.com/EderCabascango' },
                                    { icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/wladimir-cabascango-data/' },
                                    { icon: 'fab fa-instagram', url: 'https://www.instagram.com/wladimireder/' },
                                    { icon: 'fab fa-facebook-f', url: 'https://www.facebook.com/ederwladimir.cabascangovelasquez.7' },
                                    { icon: 'fab fa-tiktok', url: 'https://www.tiktok.com/@wlad8eder' }
                                ].map((social, index) => (
                                    <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="social-hero-btn">
                                        <i className={social.icon}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Infinite Skills Ticker - Now integrated without 'bar' look */}
            <div className="skills-ticker mb-5">
                <div className="ticker-content">
                    {[...SKILLS, ...SKILLS].map((skill, index) => (
                        <div className="ticker-item" key={index}>
                            <i className="fas fa-microchip x-small opacity-30"></i>
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            <div className="container">
                {/* Especialidades Section */}
                <div className="py-5 mb-5">
                    <div className="row g-4">
                        {[
                            {
                                title: "Data Science & AI",
                                icon: "fa-brain",
                                color: "#8b5cf6", // Purple
                                glow: "rgba(139, 92, 246, 0.4)",
                                points: [
                                    "Arquitecturas RAG Enterprise con orquestación de LLMs (GPT-4o/Claude).",
                                    "Soluciones de Visión Artificial para conteo y clasificación de productos industriales.",
                                    "Optimización logística de rutas (VRP) mediante programación heurística avanzada."
                                ]
                            },
                            {
                                title: "MLOps & Infrastructure",
                                icon: "fa-infinity",
                                color: "#3b82f6", // Blue
                                glow: "rgba(59, 130, 246, 0.4)",
                                points: [
                                    "Gestión del ciclo de vida de IA (E2E) con MLflow, Airflow y Docker.",
                                    "Despliegue de infraestructura segura y escalable en Azure usando Bicep (IaC).",
                                    "Monitoreo de salud de modelos y observabilidad con Application Insights."
                                ]
                            },
                            {
                                title: "Data & BI",
                                icon: "fa-chart-bar",
                                color: "#06b6d4", // Cyan
                                glow: "rgba(6, 182, 212, 0.4)",
                                points: [
                                    "Diseño de pipelines ETL automatizados para la integración de múltiples fuentes de datos.",
                                    "Construcción de Dashboards estratégicos en Power BI vinculados a Data Lakes.",
                                    "Transformación de datos crudos en insights accionables para la prevención de fallos."
                                ]
                            }
                        ].map((item, index) => (
                            <div className="col-lg-4 col-md-6" key={index}>
                                <div className="specialty-card p-5 rounded-4 h-100" style={{ '--card-glow-color': item.glow }}>
                                    <div className="specialty-icon-wrapper" style={{ color: item.color }}>
                                        <i className={`fas ${item.icon} fa-2x`}></i>
                                    </div>
                                    <h3 className="fw-bold mb-4" style={{ 
                                        background: `linear-gradient(135deg, ${item.color} 0%, white 100%)`,
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        fontSize: '1.5rem'
                                    }}>{item.title}</h3>
                                    <ul className="list-unstyled specialty-list mb-0">
                                        {item.points.map((point, i) => (
                                            <li key={i} className="d-flex align-items-start mb-3">
                                                <i className="fas fa-caret-right mt-1 me-2" style={{ color: item.color, opacity: 0.6 }}></i>
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Professional Experience Section */}
                <div className="py-5 mb-5">
                    <h2 className="section-title mb-5">Trayectoria <span className="text-gradient">Profesional</span></h2>
                    
                    <div className="experience-timeline">
                        {[
                            {
                                company: "FUYU",
                                role: "Fundador & Arquitecto de Soluciones de IA",
                                period: "Enero 2026 – Presente",
                                location: "Cayambe, Ecuador",
                                tags: ["SaaS", "Marketplace B2B", "Computer Vision", "RAG", "MLOps", "Azure AI"],
                                achievements: [
                                    "Fundé y lidero una startup tecnológica especializada en la digitalización, optimización logística y comercialización para el sector florícola mediante IA.",
                                    "Desarrollé FuyuApp: SaaS/Marketplace B2B con gestión de inventario en frío, validación KYB (RUC) y comunicación en tiempo real vía WebSockets.",
                                    "Diseñé RoseFlow AI: Plataforma E2E con modelos de Computer Vision para clasificación, optimización de rutas con OR-Tools y asistente RAG con PGVector.",
                                    "Construí Fuyu Enterprise RAG: Sistema de gestión empresarial basado en Azure AI Search y GPT-4o con búsqueda híbrida e infraestructura IaC (Bicep)."
                                ]
                            },
                            {
                                company: "SAITEL.EC",
                                role: "Ingeniero en Machine Learning / Ingeniero de Datos",
                                period: "Octubre 2020 – Febrero 2026",
                                location: "Quito, Ecuador",
                                tags: ["XGBoost", "MLflow", "Airflow", "Power BI", "Azure Data Lake"],
                                achievements: [
                                    "Construí e implementé modelo de predicción de fallos de WAN (precisión del 85%), reduciendo la detección de fallos de 3 horas a 30 minutos.",
                                    "Diseñé tubería MLOps con Azure ML y MLflow para reentrenamiento automatizado sin tiempo de inactividad.",
                                    "Automaticé sistema de reportes de red reduciendo errores en 25% y tiempo de procesamiento en 40%.",
                                    "Construí tableros de monitoreo en tiempo real siguiendo 50+ KPIs con alertas automáticas."
                                ]
                            },
                            {
                                company: "GADIP CAYAMBE",
                                role: "Analista de TI Junior",
                                period: "Junio 2019 – Diciembre 2019",
                                location: "Cayambe, Ecuador",
                                tags: ["MySQL", "LAN/WLAN", "IT Support"],
                                achievements: [
                                    "Resolví problemas de red LAN/WLAN y proporcioné soporte técnico en infraestructura municipal.",
                                    "Realicé análisis de bases de datos MySQL para apoyar toma de decisiones estratégicas."
                                ]
                            },
                            {
                                company: "GOBLIN TECHNOLOGY CENTER",
                                role: "Técnico de Sistemas LAN",
                                period: "Enero 2010 – Junio 2015",
                                location: "Quito, Ecuador",
                                tags: ["Hardware", "CCTV", "Network Infrastructure"],
                                achievements: [
                                    "Implementé infraestructura empresarial de LAN/WLAN para 100+ usuarios.",
                                    "Desplegué y administré sistemas de seguridad CCTV y realicé mantenimiento de hardware."
                                ]
                            }
                        ].map((exp, index) => (
                            <div className="experience-item glass-card p-4 p-md-5 mb-5 border-opacity-5" key={index}>
                                <div className="row">
                                    <div className="col-md-4 mb-4 mb-md-0">
                                        <div className="d-flex flex-column h-100">
                                            <div className="text-primary fw-bold mb-2" style={{ letterSpacing: '1px', fontSize: '0.9rem' }}>{exp.period}</div>
                                            <h4 className="fw-bold text-white mb-2" style={{ fontSize: '1.5rem' }}>{exp.company}</h4>
                                            <div className="text-secondary small mb-4">
                                                <i className="fas fa-map-marker-alt me-2 text-primary"></i>{exp.location}
                                            </div>
                                            <div className="mt-auto d-flex flex-wrap gap-2">
                                                {exp.tags.map((tag, i) => (
                                                    <span key={i} className="tech-tag">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-8">
                                        <h5 className="fw-bold text-gradient mb-4" style={{ fontSize: '1.2rem' }}>{exp.role}</h5>
                                        <ul className="list-unstyled">
                                            {exp.achievements.map((item, i) => (
                                                <li key={i} className="text-secondary mb-3 d-flex align-items-start" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                                                    <div className="mt-1 me-3 d-flex align-items-center justify-content-center rounded-circle" style={{ minWidth: '20px', height: '20px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                                                        <i className="fas fa-check text-primary" style={{ fontSize: '0.6rem' }}></i>
                                                    </div>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


                {/* GitHub Recent Repos */}
                <div className="py-5 mt-5">
                    <div className="mb-5 text-center">
                        <h2 className="section-title mb-1">Pipeline de <span className="text-gradient">Desarrollo Continuo</span></h2>
                        <p className="text-secondary">Repositorios con implementaciones técnicas recientes en GitHub.</p>
                    </div>
                    <div className="row g-4">
                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary" role="status"></div>
                            </div>
                        ) : (
                            githubRepos.map(repo => (
                                <div className="col-md-4" key={repo.id}>
                                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                                        <div className="glass-card p-4 h-100 d-flex flex-column border-opacity-5">
                                            <div className="d-flex justify-content-between mb-3">
                                                <i className="fab fa-github fa-2x text-white-50"></i>
                                                <div className="d-flex gap-3 small text-secondary">
                                                    <span><i className="far fa-star me-1"></i>{repo.stargazers_count}</span>
                                                    <span><i className="fas fa-code-branch me-1"></i>{repo.forks_count}</span>
                                                </div>
                                            </div>
                                            <h5 className="fw-bold mb-2 text-white">{repo.name}</h5>
                                            <p className="text-secondary small flex-grow-1 mb-4">
                                                {repo.description || "Implementación técnica en curso."}
                                            </p>
                                            <div className="d-flex gap-2">
                                                {repo.language && <span className="badge-tech">{repo.language}</span>}
                                                <span className="badge-tech text-uppercase" style={{ fontSize: '0.65rem' }}>Updated: {new Date(repo.updated_at).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="py-5 mt-5 mb-5">
                    <div className="glass-card p-5 text-center border-opacity-20" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)' }}>
                        <h2 className="fw-bold mb-4 display-6">¿Preparado para escalar tu solución de IA?</h2>
                        <p className="text-secondary mb-5 mx-auto" style={{ maxWidth: '700px', fontSize: '1.1rem' }}>
                            Mi enfoque combina el rigor científico con la ingeniería de producción para garantizar que los modelos de Machine Learning no solo sean precisos, sino también estables, escalables y rentables.
                        </p>
                        <div className="d-flex justify-content-center flex-wrap gap-3">
                            <a href={getApiUrl('/static/files/cv.pdf')} target="_blank" rel="noopener noreferrer" className="btn-fuyu btn-premium">
                                <i className="fas fa-file-download me-2"></i> Reporte Profesional (CV)
                            </a>
                            <a href="https://wa.me/593939008880" target="_blank" rel="noopener noreferrer" className="btn-fuyu btn-whatsapp text-decoration-none">
                                <i className="fab fa-whatsapp me-2 fs-4"></i> WhatsApp
                            </a>
                            <a href="mailto:wladimireder@gmail.com" className="btn-fuyu btn-email text-decoration-none">
                                <i className="far fa-envelope me-2 fs-5"></i> Contactar por Email
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;

