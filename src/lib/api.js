const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/+$/, '');
const STORAGE_BASE_URL = (
  import.meta.env.VITE_STORAGE_URL ||
  API_BASE_URL.replace(/\/api\/v1\/?$/, '') + '/storage'
).replace(/\/+$/, '');

export async function fetchApi(endpoint, options = {}) {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...options.headers,
    },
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

export const api = {
  getSkills: () => fetchApi('/skills/groups?limit=50'),
  getProjects: () => fetchApi('/projects?limit=50'),
  getJourneys: () => fetchApi('/journeys'),
  getCertificates: () => fetchApi('/certificates?limit=50'),
  getArticles: (limit = 3) => fetchApi(`/articles?limit=${limit}`),
};
