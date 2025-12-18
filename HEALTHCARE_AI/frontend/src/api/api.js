const API_BASE_URL = 'http://localhost:5000';

const api = {
  register: async (data) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || err.message || 'Registration failed');
    }

    return res.json();
  },

  login: async (data) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Login failed');
    }

    return res.json();
  },

  analyzeSymptoms: async (data) => {
    const token = localStorage.getItem('token');

    const res = await fetch(`${API_BASE_URL}/health/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        symptoms: data.primarySymptom,
        severity: data.severity,
        duration: data.duration,
        lifestyle: data.lifestyle,
        medicalHistory: null,
        medications: null,
        travel: null
      })
    });

    if (!res.ok) {
      throw new Error('Symptom analysis failed');
    }

    return res.json();
  },

  sendMessage: async (message) => {
    const token = localStorage.getItem('token');

    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ message })
    });

    if (!res.ok) {
      throw new Error('Failed to send message');
    }

    return res.json();
  }
};

export default api;
