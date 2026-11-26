import keycloak from '../keycloak';

const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(path, options = {}) {
  if (!API_URL) {
    throw new Error('VITE_API_URL non définie');
  }

  // Refresh du token si besoin
  if (keycloak.isTokenExpired(30)) {
    try {
      await keycloak.updateToken(30);
    } catch {
      keycloak.login();
      throw new Error('Session expirée');
    }
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
      Authorization: `Bearer ${keycloak.token}`,
    },
  });

  if (response.status === 401) {
    keycloak.login();
    throw new Error('Non autorisé – veuillez vous reconnecter');
  }

  if (!response.ok) {
    throw new Error(`Erreur API ${response.status}`);
  }

  return response;
}