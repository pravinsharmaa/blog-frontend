import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth endpoints
export const authApi = {
  signup: (data: { name: string; email: string; password: string }) =>
    api.post('/api/auth/signup', data),
  login: (data: { email: string; password: string }) =>
    api.post('/api/auth/login', data),
  logout: () => api.post('/api/auth/logout'),
  getProfile: () => api.get('/api/auth/profile'),
};

// Blog endpoints
export const blogApi = {
  getAll: (params?: { search?: string; category?: string; tags?: string }) =>
    api.get('/api/blogs', { params }),
  getBySlug: (slug: string) => api.get(`/api/blogs/${slug}`),
  create: (data: BlogCreateInput) => api.post('/api/blogs', data),
  update: (id: string, data: Partial<BlogCreateInput>) =>
    api.put(`/api/blogs/${id}`, data),
  delete: (id: string) => api.delete(`/api/blogs/${id}`),
};

export interface BlogCreateInput {
  title: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  image: string;
  status: 'draft' | 'published';
  author: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  author: {
    _id: string;
    name: string;
    email: string;
  } | string;
  status: 'draft' | 'published';
  image: string;
  createdAt: string;
  updatedAt?: string;
}

export interface User {
  user: {
    _id: string;
    name: string;
    email: string;
  }, 
  blogs: [Blog]
}

// Helper to get author name from blog
export const getAuthorName = (author: Blog['author']): string => {
  if (typeof author === 'string') return 'Anonymous';
  return author?.name || 'Anonymous';
};

// Helper to get author ID from blog
export const getAuthorId = (author: Blog['author']): string | undefined => {
  if (typeof author === 'string') return author;
  return author?._id;
};
