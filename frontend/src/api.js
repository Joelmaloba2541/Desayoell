import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const getMeta = () => api.get('/meta/').then(r => r.data);
export const getStats = () => api.get('/stats/').then(r => r.data);
export const getServices = (params={}) => api.get('/services/', { params }).then(r => r.data.results || r.data);
export const getProjects = (params={}) => api.get('/projects/', { params }).then(r => r.data.results || r.data);
export const getProducts = (params={}) => api.get('/products/', { params }).then(r => r.data.results || r.data);
export const getPosts = (params={}) => api.get('/posts/', { params }).then(r => r.data.results || r.data);
export const getPost = (slug) => api.get(`/posts/${slug}/`).then(r => r.data);
export const getTestimonials = () => api.get('/testimonials/').then(r => r.data.results || r.data);
export const sendInquiry = (data) => api.post('/inquiries/', data).then(r => r.data);
export const sendChat = (message, history=[]) => api.post('/chat/', { message, history }).then(r => r.data);
