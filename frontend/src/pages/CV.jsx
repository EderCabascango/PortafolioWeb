import { getApiUrl } from '../api/config';

function CV() {
    const cvUrl = getApiUrl('/static/files/Wladimir_Cabascango_CV_DataScientist.pdf');
    
    return (
        <div className="container py-5">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 mt-2 gap-3">
                <div>
                    <span className="badge-tech mb-2">CURRICULUM VITAE</span>
                    <h2 className="section-title mb-0">Mi Trayectoria <span className="text-gradient">Profesional</span></h2>
                </div>
                <a href={cvUrl} download="Wladimir_Cabascango_CV_DataScientist.pdf" className="btn-hero-accent">
                    <i className="fas fa-download me-2"></i> Descargar CV (PDF)
                </a>
            </div>
            <div className="glass-card w-100 p-2 overflow-hidden" style={{ height: '80vh' }}>
                <iframe
                    src={cvUrl}
                    width="100%"
                    height="100%"
                    className="rounded-4"
                    style={{ border: 'none', background: 'white' }}
                    title="Visor de Curriculum"
                ></iframe>
            </div>
        </div>
    );
}

export default CV;
