import { useEffect, useState } from 'react';
import axios from 'axios';
import { getApiUrl } from '../api/config';
import { Link } from 'react-router-dom';

function Certifications() {
    const [certifications, setCertifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(getApiUrl('/api/certifications/'))
            .then(res => {
                setCertifications(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching certifications", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>;

    return (
        <div className="container py-5">
            <h1 className="fw-bold mb-4">Certificaciones & Guías de Estudio</h1>
            <div className="row g-4">
                {certifications.map(cert => (
                    <div className="col-md-6 col-lg-4" key={cert.id}>
                        <div className="glass-card h-100 overflow-hidden d-flex flex-column p-4">
                            {cert.image && (
                                <div className="text-center mb-4">
                                    <img src={getApiUrl(cert.image)} className="rounded-3 w-100" alt={cert.title} style={{ height: '180px', objectFit: 'contain' }} />
                                </div>
                            )}
                            <h4 className="fw-bold mb-3">{cert.title}</h4>
                            <p className="text-secondary small mb-4" style={{ lineHeight: '1.6' }}>{cert.description}</p>
                            
                            <div className="mt-auto">
                                <Link to={`/certifications/${cert.id}`} className="btn-premium w-100 text-center py-2 d-block">
                                    <i className="fas fa-book-reader me-2"></i>Iniciar Estudio
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {certifications.length === 0 && (
                <div className="text-center py-5">
                    <i className="fas fa-box-open fa-3x text-muted mb-3"></i>
                    <h4>No hay certificaciones disponibles aún.</h4>
                </div>
            )}
        </div>
    );
}

export default Certifications;
