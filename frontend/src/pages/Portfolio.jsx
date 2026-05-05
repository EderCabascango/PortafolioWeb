import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { getApiUrl } from '../api/config';

function Portfolio() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(getApiUrl('/api/projects/'))
            .then(res => {
                setProjects(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching projects", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>;

    return (
        <div className="container py-5">
            <h2 className="section-title mb-5">Portafolio - <span className="text-gradient">Proyectos</span></h2>
            <div className="row g-4">
                {projects.map(project => (
                    <div className="col-md-6 col-lg-4" key={project.id}>
                        <div className="glass-card h-100 overflow-hidden d-flex flex-column">
                            {/* Project Image */}
                            <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                                {project.image ? (
                                    <img 
                                        src={getApiUrl(project.image)} 
                                        alt={project.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-dark text-white-50">
                                        <i className="fas fa-project-diagram fa-3x"></i>
                                    </div>
                                )}
                            </div>

                            <div className="p-4 flex-grow-1 d-flex flex-column">
                                <h3 className="fw-bold mb-3">{project.title}</h3>
                                <p className="text-secondary mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                                    {project.description}
                                </p>
                                <div className="mt-auto">
                                    <div className="mb-4 d-flex flex-wrap gap-2">
                                        {project.tools?.split(',').map((tool, idx) => (
                                            <span key={idx} className="badge-tech">{tool.trim()}</span>
                                        ))}
                                    </div>
                                    <div className="d-flex gap-2">
                                        <Link to={`/projects/${project.id}`} className="btn-premium flex-grow-1 text-center py-2">
                                            Ver Detalles
                                        </Link>
                                        {project.github_link && (
                                            <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="btn-premium-outline px-3 py-2">
                                                <i className="fab fa-github"></i>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    );
}

export default Portfolio;
