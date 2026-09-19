const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getApiUrl = (path) => {
    if (!path) return '';
    
    // If path is already a full URL (Cloudinary, external link, https), return as is
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }
    
    // Ensure path starts with /
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    
    // Static assets (/static/images/..., /static/files/...) are bundled in frontend/public
    // and served directly by Vercel CDN or Vite dev server without backend latency
    if (cleanPath.startsWith('/static/')) {
        return cleanPath;
    }
    
    // API endpoints and dynamic uploaded media (/media/...) are routed to Django backend
    return `${API_BASE}${cleanPath}`;
};

export default API_BASE;

