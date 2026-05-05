const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getApiUrl = (path) => {
    // If path is already a full URL, return it
    if (path?.startsWith('http')) return path;
    
    // Ensure path starts with /
    const cleanPath = path?.startsWith('/') ? path : `/${path}`;
    
    return `${API_BASE}${cleanPath}`;
};

export default API_BASE;
