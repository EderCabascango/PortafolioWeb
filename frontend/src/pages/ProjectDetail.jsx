import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { getApiUrl } from '../api/config';

function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(getApiUrl(`/api/projects/${id}/`))
            .then(res => {
                setProject(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching project details", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>;
    if (!project) return <div className="text-center py-5 text-muted"><h4>Proyecto no encontrado.</h4></div>;

    const datasets = project.resources?.filter(r => r.resource_type === 'dataset') || [];
    const docs = project.resources?.filter(r => r.resource_type === 'doc') || [];

    return (
        <div className="container py-5">
            <div className="mb-4">
                <Link to="/projects" className="text-decoration-none text-secondary">
                    <i className="fas fa-arrow-left me-2"></i>Volver al Portafolio
                </Link>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="glass-card p-5 h-100">
                        <h1 className="fw-bold text-gradient mb-4">{project.title}</h1>

                        <div className="mb-4 d-flex flex-wrap gap-2">
                            {project.tags?.split(',').map((tag, idx) => (
                                <span key={idx} className="badge-tech px-3 py-2">{tag.trim()}</span>
                            ))}
                        </div>

                        {project.image && (
                            <div className="mb-5 text-center p-3 rounded-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                <img 
                                    src={getApiUrl(project.image)} 
                                    alt={project.title} 
                                    className="img-fluid rounded-4 shadow-lg" 
                                    style={{ maxHeight: '450px', objectFit: 'contain' }} 
                                />
                            </div>
                        )}

                        <h4 className="fw-bold mb-4">Resumen de Ingeniería</h4>
                        <p className="text-secondary" style={{ whiteSpace: 'pre-line', lineHeight: '1.8', fontSize: '1.1rem' }}>
                            {project.description}
                        </p>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="glass-card p-4 sticky-top" style={{ top: '100px' }}>
                        <h5 className="fw-bold mb-4 text-gradient">Stack Tecnológico</h5>
                        <div className="mb-5">
                            <p className="text-secondary small mb-0">{project.tools}</p>
                        </div>

                        <h5 className="fw-bold mb-4 text-gradient">Acciones y Recursos</h5>
                        <div className="d-grid gap-3">
                            {project.github_link && (
                                <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="btn-premium text-center">
                                    <i className="fab fa-github me-2"></i>Explorar Repositorio
                                </a>
                            )}

                            {project.demo_link && (
                                <a href={project.demo_link} target="_blank" rel="noopener noreferrer" className="btn-premium-outline text-center py-2">
                                    <i className="fas fa-external-link-alt me-2"></i>Ver Demo Online
                                </a>
                            )}
                        </div>

                        {(datasets.length > 0 || docs.length > 0) && (
                            <div className="mt-5 pt-4 border-top border-white border-opacity-10">
                                {datasets.length > 0 && (
                                    <>
                                        <h6 className="fw-bold mb-3 small text-uppercase opacity-50">Datasets</h6>
                                        <div className="d-grid gap-2 mb-4">
                                            {datasets.map(ds => (
                                                <a key={ds.id} href={getApiUrl(ds.file)} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-secondary small p-2 rounded hover-bg-white-5">
                                                    <i className="fas fa-file-csv me-2 text-success"></i>{ds.name}
                                                </a>
                                            ))}
                                        </div>
                                    </>
                                )}

                                {docs.length > 0 && (
                                    <>
                                        <h6 className="fw-bold mb-3 small text-uppercase opacity-50">Documentación</h6>
                                        <div className="d-grid gap-2">
                                            {docs.map(doc => (
                                                <a key={doc.id} href={getApiUrl(doc.file)} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-secondary small p-2 rounded hover-bg-white-5">
                                                    <i className="fas fa-file-pdf me-2 text-danger"></i>{doc.name}
                                                </a>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProjectDetail;
