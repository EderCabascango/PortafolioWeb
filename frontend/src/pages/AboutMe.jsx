import { useState, useEffect } from 'react';
import { getApiUrl } from '../api/config';

function AboutMe() {
    const [activeImage, setActiveImage] = useState(0);
    const images = [
        getApiUrl("/static/images/aboutme1.webp"),
        getApiUrl("/static/images/aboutme2.webp"),
        getApiUrl("/static/images/aboutme3.webp"),
        getApiUrl("/static/images/aboutme4.webp")
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveImage((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="container py-5 mt-5">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    <div className="glass-card p-5">
                        <h1 className="section-title text-center mb-5">Sobre <span className="text-gradient">mí</span></h1>
                        
                        <div className="row align-items-center mb-5">
                            <div className="col-md-5 text-center mb-4 mb-md-0">
                                <div className="position-relative d-inline-block" style={{ width: '280px', height: '380px' }}>
                                    <div className="position-absolute top-50 start-50 translate-middle" style={{ width: '130%', height: '130%', background: 'var(--accent-gradient)', filter: 'blur(60px)', opacity: '0.1', zIndex: -1 }}></div>
                                    
                                    {/* Carousel Implementation */}
                                    <div className="carousel-container rounded-4 shadow-lg overflow-hidden position-relative w-100 h-100">
                                        {images.map((img, idx) => (
                                            <img 
                                                key={idx}
                                                src={img} 
                                                alt={`Wladimir ${idx + 1}`} 
                                                className="position-absolute top-0 start-0 w-100 h-100"
                                                style={{ 
                                                    objectFit: 'cover', 
                                                    transition: 'opacity 0.8s ease-in-out',
                                                    opacity: activeImage === idx ? 1 : 0
                                                }}
                                            />
                                        ))}
                                        
                                        {/* Indicators */}
                                        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2">
                                            {images.map((_, idx) => (
                                                <div 
                                                    key={idx}
                                                    onClick={() => setActiveImage(idx)}
                                                    style={{ 
                                                        width: '8px', 
                                                        height: '8px', 
                                                        borderRadius: '50%', 
                                                        background: activeImage === idx ? 'white' : 'rgba(255,255,255,0.3)',
                                                        cursor: 'pointer'
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-7">
                                <p className="lead text-white-50 mb-4" style={{ lineHeight: '1.8', fontSize: '1.15rem' }}>
                                    Soy Wladimir Cabascango, Científico de Datos e Ingeniero en Telecomunicaciones. No llegué a la inteligencia artificial por casualidad, 
                                    sino por una necesidad profunda de entender cómo funciona el mundo que nos rodea y cómo los datos pueden ayudarnos a transformarlo.
                                </p>
                            </div>
                        </div>

                        <div className="row justify-content-center mt-4">
                            <div className="col-lg-11 text-secondary" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                                <p className="mb-4">
                                    Durante años trabajé en redes, servidores y sistemas, asegurándome de que todo funcione. Pero en algún momento comprendí que lo que más me apasionaba no era solo mantener estructuras, sino darles sentido. 
                                    Descubrir patrones ocultos, interpretarlos y convertirlos en soluciones reales se convirtió en el motor de mi trabajo.
                                </p>
                                <p className="mb-4">
                                    Creo profundamente que la tecnología no debe ser un privilegio de unos pocos. Mi visión es aportar a un ecosistema en el que la inteligencia artificial y el análisis de datos empoderen a comunidades, productores y emprendedores que muchas veces quedan fuera de la revolución digital. 
                                    Así nació <strong>FuyuTech</strong>, un proyecto que busca conectar a productores de rosas ecuatorianos con el mundo a través de soluciones tecnológicas accesibles y eficientes.
                                </p>
                                <p className="mb-4">
                                    Me mueve la curiosidad, el aprendizaje constante y la construcción con sentido. He aprendido que no es necesario esperar validación externa. Lo importante es dar pasos firmes, incluso cuando nadie mira. 
                                    Porque es en el silencio, en las madrugadas frente a la pantalla, en las pruebas fallidas y en los pequeños logros diarios, donde se construye un futuro sólido.
                                </p>
                                <p className="mb-4">
                                    No he caminado solo. Mi mamá, mi hijo y mis amigos son mi motor diario.  
                                    Mi madre me recuerda la fuerza que se construye en silencio, mi hijo es la razón por la que cada esfuerzo tiene sentido y mis amigos son esa familia elegida que da fuerza en los días difíciles.  
                                    Gracias a ellos avanzo con propósito.
                                </p>
                                <p className="mb-0">
                                    Este espacio no es un escaparate perfecto, es un cuaderno abierto. Aquí guardo aprendizajes, avances, fracasos y sueños. No escribo desde la cima, escribo desde el camino. 
                                    Y si mi historia inspira a alguien más a construir la suya, entonces habrá valido la pena.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutMe;
