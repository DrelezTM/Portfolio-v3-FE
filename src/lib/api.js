const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/+$/, '');
const STORAGE_BASE_URL = (
  import.meta.env.VITE_STORAGE_URL ||
  API_BASE_URL.replace(/\/api\/v1\/?$/, '') + '/storage'
).replace(/\/+$/, '');

export const TOKEN_KEY = 'auth_token';
export const USER_KEY = 'auth_user';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredAuth(token, user) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearStoredAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function fetchApi(endpoint, options = {}) {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    Accept: 'application/json',
    ...(!isFormData && options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body: isFormData || typeof options.body === 'string' || !options.body
      ? options.body
      : JSON.stringify(options.body),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.errors = data?.errors || null;
    throw error;
  }

  return data;
}

export function getMediaUrl(path) {
  if (!path) return null;
  if (/^(https?:\/\/|\/|\.\/|\.\.\/)/.test(path)) {
    return path;
  }
  return `${STORAGE_BASE_URL}/${path.replace(/^\/+/, '')}`;
}

export function formatDate(dateString, options = { year: 'numeric', month: 'long', day: 'numeric' }) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', options);
}

export function formatMonthYear(dateString) {
  return formatDate(dateString, { year: 'numeric', month: 'short' });
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s.-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function buildQuery(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      qs.set(key, String(value));
    }
  });
  const str = qs.toString();
  return str ? `?${str}` : '';
}

export const api = {
  // Public portfolio endpoints
  getSkills: ({ page = 1, limit = 50, search = '' } = {}) =>
    fetchApi(`/skills/groups${buildQuery({ page, limit, search })}`),
  getProjects: ({ page = 1, limit = 50, search = '' } = {}) =>
    fetchApi(`/projects${buildQuery({ page, limit, search })}`),
  getJourneys: () => fetchApi('/journeys'),
  getCertificates: ({ page = 1, limit = 50, search = '' } = {}) =>
    fetchApi(`/certificates${buildQuery({ page, limit, search })}`),
  getArticles: (params = 3) => {
    const query = typeof params === 'number' ? { limit: params } : { page: 1, limit: 9, ...params };
    return fetchApi(`/articles${buildQuery(query)}`);
  },
  getArticleBySlug: (slug) => fetchApi(`/articles/${encodeURIComponent(slug)}`),
  createComment: (payload) => fetchApi('/comments', { method: 'POST', body: payload }),

  // Auth endpoints
  login: (payload) => fetchApi('/auth/login', { method: 'POST', body: payload }),
  register: (payload) => fetchApi('/auth/register', { method: 'POST', body: payload }),
  logout: () => fetchApi('/auth/logout', { method: 'POST' }),
  getProfile: () => fetchApi('/profiles'),

  // Posts (admin & author)
  getPosts: ({ page = 1, limit = 50 } = {}) => fetchApi(`/posts${buildQuery({ page, limit })}`),
  createPost: (formData) => fetchApi('/posts', { method: 'POST', body: formData }),
  updatePost: (id, formData) => fetchApi(`/posts/${id}`, { method: 'POST', body: formData }),
  deletePost: (id) => fetchApi(`/posts/${id}`, { method: 'DELETE' }),
  uploadPostImage: (formData) => fetchApi('/posts/upload-image', { method: 'POST', body: formData }),

  // Projects (admin & author)
  createProject: (formData) => fetchApi('/projects', { method: 'POST', body: formData }),
  updateProject: (id, formData) => fetchApi(`/projects/${id}`, { method: 'POST', body: formData }),
  deleteProject: (id) => fetchApi(`/projects/${id}`, { method: 'DELETE' }),

  // Journeys (admin & author)
  createJourney: (payload) => fetchApi('/journeys', { method: 'POST', body: payload }),
  updateJourney: (id, payload) => fetchApi(`/journeys/${id}`, { method: 'PUT', body: payload }),
  deleteJourney: (id) => fetchApi(`/journeys/${id}`, { method: 'DELETE' }),

  // Certificates (admin & author)
  createCertificate: (payload) => fetchApi('/certificates', { method: 'POST', body: payload }),
  updateCertificate: (id, payload) => fetchApi(`/certificates/${id}`, { method: 'PUT', body: payload }),
  deleteCertificate: (id) => fetchApi(`/certificates/${id}`, { method: 'DELETE' }),

  // Categories
  getCategories: ({ page = 1, limit = 50, search = '' } = {}) =>
    fetchApi(`/categories${buildQuery({ page, limit, search })}`),
  createCategory: (payload) => fetchApi('/categories', { method: 'POST', body: payload }),
  updateCategory: (id, payload) => fetchApi(`/categories/${id}`, { method: 'PUT', body: payload }),
  deleteCategory: (id) => fetchApi(`/categories/${id}`, { method: 'DELETE' }),

  // Tags
  getTags: ({ page = 1, limit = 50, search = '' } = {}) =>
    fetchApi(`/tags${buildQuery({ page, limit, search })}`),
  createTag: (payload) => fetchApi('/tags', { method: 'POST', body: payload }),
  updateTag: (id, payload) => fetchApi(`/tags/${id}`, { method: 'PUT', body: payload }),
  deleteTag: (id) => fetchApi(`/tags/${id}`, { method: 'DELETE' }),

  // Technologies
  getTechnologies: ({ page = 1, limit = 50, search = '' } = {}) =>
    fetchApi(`/technologies${buildQuery({ page, limit, search })}`),
  createTechnology: (payload) => fetchApi('/technologies', { method: 'POST', body: payload }),
  updateTechnology: (id, payload) => fetchApi(`/technologies/${id}`, { method: 'PUT', body: payload }),
  deleteTechnology: (id) => fetchApi(`/technologies/${id}`, { method: 'DELETE' }),

  // Comments
  getComments: ({ page = 1, limit = 50 } = {}) => fetchApi(`/comments${buildQuery({ page, limit })}`),
  toggleApproveComment: (id) => fetchApi(`/comments/${id}/approve`, { method: 'PATCH' }),
  deleteComment: (id) => fetchApi(`/comments/${id}`, { method: 'DELETE' }),

  // Skills (admin only for mutations)
  createSkillGroup: (payload) => fetchApi('/skills/groups', { method: 'POST', body: payload }),
  updateSkillGroup: (id, payload) => fetchApi(`/skills/groups/${id}`, { method: 'PUT', body: payload }),
  deleteSkillGroup: (id) => fetchApi(`/skills/groups/${id}`, { method: 'DELETE' }),
  getSkillItems: () => fetchApi('/skills/items?limit=50'),
  createSkillItem: (formData) => fetchApi('/skills/items', { method: 'POST', body: formData }),
  updateSkillItem: (id, formData) => fetchApi(`/skills/items/${id}`, { method: 'POST', body: formData }),
  deleteSkillItem: (id) => fetchApi(`/skills/items/${id}`, { method: 'DELETE' }),

  // Users (admin only)
  getUsers: ({ page = 1, limit = 50 } = {}) => fetchApi(`/users${buildQuery({ page, limit })}`),
  createUser: (payload) => fetchApi('/users', { method: 'POST', body: payload }),
  updateUser: (id, payload) => fetchApi(`/users/${id}`, { method: 'PUT', body: payload }),
  deleteUser: (id) => fetchApi(`/users/${id}`, { method: 'DELETE' }),
};
