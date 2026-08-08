import { Alert } from 'react-native';

// Set this to your backend host (use machine IP for testing on a device)
export const API_BASE_URL = 'http://YOUR_HOST:8000';

export async function login(username, password) {
  const res = await fetch(`${API_BASE_URL}/api/auth/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Invalid credentials');
  }

  return res.json();
}

export async function registerPatient(payload) {
  const res = await fetch(`${API_BASE_URL}/api/auth/register/patient/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || JSON.stringify(err));
  }
  return res.json();
}

export async function registerDoctor(payload) {
  const res = await fetch(`${API_BASE_URL}/api/auth/register/doctor/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || JSON.stringify(err));
  }
  return res.json();
}

export async function refreshToken(refresh) {
  const res = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || JSON.stringify(err));
  }
  return res.json();
}
