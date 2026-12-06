export const getApiBaseUrl = () => {
  const apiUrl =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    'http://localhost:8000/api';

  return apiUrl.replace(/\/api\/?$/, '').replace(/\/$/, '');
};

export const getImageUrl = (path) => {
  if (!path) return null;

  if (/^https?:\/\//i.test(path)) return path;

  const cleanPath = path
    .replace(/^\/+/, '')
    .replace(/^storage\//, '');

  return `${getApiBaseUrl()}/storage/${cleanPath}`;
};
