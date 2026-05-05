import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { getApiUrl } from '../api/config';

function Books() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(getApiUrl('/api/books/'))
            .then(res => {
                setBooks(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching books", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>;

    return (
        <div className="container py-5">
            <h1 className="fw-bold mb-4">Libros y Recursos</h1>
            <div className="row g-4">
                {books.map(book => (
                    <div className="col-md-6 col-lg-4" key={book.id}>
                        <div className="glass-card h-100 overflow-hidden d-flex flex-column p-4">
                            <div className="text-center mb-4">
                                {book.cover && (
                                    <img 
                                        src={getApiUrl(book.cover)} 
                                        className="rounded-3 shadow-sm" 
                                        alt={book.title} 
                                        style={{ height: '220px', objectFit: 'contain' }} 
                                    />
                                )}
                            </div>
                            <h4 className="fw-bold mb-1">{book.title}</h4>
                            <p className="text-primary small mb-3">{book.author}</p>
                            <p className="text-secondary small mb-4" style={{ lineHeight: '1.6' }}>{book.summary_md?.substring(0, 150)}...</p>
                            
                            <div className="mt-auto">
                                <div className="d-flex gap-2">
                                    <Link to={`/books/${book.id}`} className="btn-premium flex-grow-1 text-center py-2">
                                        Resumen
                                    </Link>
                                    {(book.pdf_file || book.epub_file) && (
                                        <div className="d-flex gap-2">
                                            {book.pdf_file && (
                                                <a href={`http://127.0.0.1:8000/media/${book.pdf_file.replace(/^\/?media\//, '').replace(/^\//, '')}`} target="_blank" rel="noopener noreferrer" className="btn-premium-outline px-3 py-2" title="PDF">
                                                    <i className="fas fa-file-pdf"></i>
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {books.length === 0 && (
                <div className="text-center py-5">
                    <i className="fas fa-book fa-3x text-muted mb-3"></i>
                    <h4>Aún no hay libros publicados.</h4>
                </div>
            )}
        </div>
    );
}

export default Books;
