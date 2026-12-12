import axios from 'axios';
import {
  MOROCCO_CITIES,
  MOROCCO_GUIDES,
  MOROCCO_TOURS,
  INITIAL_AVIS,
  INITIAL_RESERVATIONS,
} from '../data/moroccoData';

const RESERVATIONS_STORAGE_KEY = 'atlas_reservations';
const AVIS_STORAGE_KEY = 'atlas_avis';

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignorer les erreurs de stockage
  }
};

// Configuration de base d'axios (avec timeout court pour basculer instantanément sur les données locales si aucun backend ne tourne)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 1500,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Services pour les tours
export const tourService = {
  getTours: async () => {
    try {
      const response = await api.get('/tours');
      if (Array.isArray(response.data?.data) && response.data.data.length > 0) {
        return response.data.data;
      }
      return MOROCCO_TOURS;
    } catch {
      return MOROCCO_TOURS;
    }
  },

  getTourById: async (id) => {
    try {
      const response = await api.get(`/tours/${id}`);
      if (response.data?.data) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    const found = MOROCCO_TOURS.find((t) => t.id === Number(id));
    if (!found) {
      throw new Error('Tour non trouvé');
    }
    return found;
  },

  searchTours: async (searchParams) => {
    try {
      const response = await api.get('/tours/search', { params: searchParams });
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    return MOROCCO_TOURS.filter((tour) => {
      if (
        searchParams.lieu &&
        !tour.lieu.toLowerCase().includes(searchParams.lieu.toLowerCase()) &&
        !tour.titre.toLowerCase().includes(searchParams.lieu.toLowerCase())
      ) {
        return false;
      }
      if (searchParams.date && tour.date !== searchParams.date) {
        return false;
      }
      if (searchParams.prix_min && tour.prix < Number(searchParams.prix_min)) {
        return false;
      }
      if (searchParams.prix_max && tour.prix > Number(searchParams.prix_max)) {
        return false;
      }
      return true;
    });
  },

  createTour: async (tourData) => {
    const response = await api.post('/tours', tourData);
    return response.data.data;
  },

  updateTour: async (id, tourData) => {
    const response = await api.put(`/tours/${id}`, tourData);
    return response.data.data;
  },

  deleteTour: async (id) => {
    await api.delete(`/tours/${id}`);
  },
};

// Services pour les guides
export const guideService = {
  getGuides: async () => {
    try {
      const response = await api.get('/guides');
      if (Array.isArray(response.data?.data) && response.data.data.length > 0) {
        return response.data.data;
      }
      return MOROCCO_GUIDES;
    } catch {
      return MOROCCO_GUIDES;
    }
  },

  getGuideById: async (id) => {
    try {
      const response = await api.get(`/guides/${id}`);
      if (response.data?.data) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    const found = MOROCCO_GUIDES.find((g) => g.id === Number(id));
    if (!found) {
      throw new Error('Guide non trouvé');
    }
    return found;
  },

  createGuide: async (guideData) => {
    const response = await api.post('/guides', guideData);
    return response.data.data;
  },

  updateGuide: async (id, guideData) => {
    const response = await api.put(`/guides/${id}`, guideData);
    return response.data.data;
  },

  deleteGuide: async (id) => {
    await api.delete(`/guides/${id}`);
  },
};

// Services pour les réservations (avec persistance localStorage en fallback)
export const reservationService = {
  getReservations: async () => {
    try {
      const response = await api.get('/reservations');
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    return readStorage(RESERVATIONS_STORAGE_KEY, INITIAL_RESERVATIONS);
  },

  getTourReservations: async (tourId) => {
    try {
      const response = await api.get(`/tours/${tourId}/reservations`);
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    const all = readStorage(RESERVATIONS_STORAGE_KEY, INITIAL_RESERVATIONS);
    return all.filter((r) => Number(r.tourId) === Number(tourId));
  },

  getUserReservations: async () => {
    try {
      const response = await api.get('/user/reservations');
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    return readStorage(RESERVATIONS_STORAGE_KEY, INITIAL_RESERVATIONS);
  },

  createReservation: async (targetId, bookingData) => {
    try {
      const response = await api.post('/reservations', {
        tour_id: bookingData.bookingType === 'tour' ? targetId : undefined,
        guide_id: bookingData.bookingType === 'guide' ? targetId : undefined,
        ...bookingData,
      });
      if (response.data?.data) {
        return response.data.data;
      }
    } catch {
      // Fallback local avec persistance
    }

    const existing = readStorage(RESERVATIONS_STORAGE_KEY, INITIAL_RESERVATIONS);
    const participants = Number(bookingData.participants) || 1;
    const isTour = bookingData.bookingType === 'tour' || (!bookingData.bookingType && bookingData.tour);
    const matchedTour = isTour
      ? MOROCCO_TOURS.find((t) => t.id === Number(targetId)) || bookingData.tour || null
      : null;
    const matchedGuide = !isTour
      ? MOROCCO_GUIDES.find((g) => g.id === Number(targetId)) || bookingData.guide || null
      : matchedTour?.guide || null;

    const nameParts = (bookingData.name || '').trim().split(/\s+/);
    const prenom = nameParts[0] || bookingData.name || 'Voyageur';
    const nom = nameParts.slice(1).join(' ');

    const unitPrice = matchedTour ? matchedTour.prix : 60;
    const newReservation = {
      id: Math.floor(1000 + Math.random() * 9000),
      date: bookingData.date,
      createdAt: new Date().toISOString(),
      statut: 'Confirmée',
      bookingType: matchedTour ? 'tour' : 'guide',
      tourId: matchedTour ? matchedTour.id : null,
      guideId: matchedGuide ? matchedGuide.id : null,
      participants,
      totalPrix: unitPrice * participants,
      message: bookingData.message || '',
      client: {
        id: Date.now(),
        prenom,
        nom,
        email: bookingData.email,
        phone: bookingData.phone,
      },
      tour: matchedTour,
      guide: matchedGuide,
    };

    const updated = [newReservation, ...existing];
    writeStorage(RESERVATIONS_STORAGE_KEY, updated);
    return newReservation;
  },

  annulerReservation: async (id) => {
    try {
      await api.delete(`/reservations/${id}`);
      return;
    } catch {
      // Fallback local
    }
    const existing = readStorage(RESERVATIONS_STORAGE_KEY, INITIAL_RESERVATIONS);
    const updated = existing.map((r) =>
      r.id === Number(id) ? { ...r, statut: 'Annulée' } : r
    );
    writeStorage(RESERVATIONS_STORAGE_KEY, updated);
  },

  confirmerReservation: async (id) => {
    try {
      const response = await api.patch(`/reservations/${id}/confirm`);
      if (response.data?.data) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    const existing = readStorage(RESERVATIONS_STORAGE_KEY, INITIAL_RESERVATIONS);
    let target = null;
    const updated = existing.map((r) => {
      if (r.id === Number(id)) {
        target = { ...r, statut: 'Confirmée' };
        return target;
      }
      return r;
    });
    writeStorage(RESERVATIONS_STORAGE_KEY, updated);
    return target;
  },
};

// Services pour les avis (avec persistance localStorage en fallback)
export const avisService = {
  getAvis: async () => {
    try {
      const response = await api.get('/avis');
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    return readStorage(AVIS_STORAGE_KEY, INITIAL_AVIS);
  },

  getTourAvis: async (tourId) => {
    try {
      const response = await api.get(`/tours/${tourId}/avis`);
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    const all = readStorage(AVIS_STORAGE_KEY, INITIAL_AVIS);
    return all.filter((a) => Number(a.tourId) === Number(tourId));
  },

  laisserAvis: async (tourId, avisData) => {
    try {
      const response = await api.post(`/tours/${tourId}/avis`, avisData);
      if (response.data?.data) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    const existing = readStorage(AVIS_STORAGE_KEY, INITIAL_AVIS);
    const newAvis = {
      id: Date.now(),
      tourId: Number(tourId),
      contenu: avisData.contenu,
      note: Number(avisData.note),
      client: {
        id: Date.now(),
        prenom: avisData.auteur || 'Voyageur',
        nom: '',
      },
    };
    const updated = [newAvis, ...existing];
    writeStorage(AVIS_STORAGE_KEY, updated);
    return newAvis;
  },

  deleteAvis: async (id) => {
    try {
      await api.delete(`/avis/${id}`);
      return;
    } catch {
      // Fallback local
    }
    const existing = readStorage(AVIS_STORAGE_KEY, INITIAL_AVIS);
    writeStorage(
      AVIS_STORAGE_KEY,
      existing.filter((a) => a.id !== Number(id))
    );
  },
};

// Services pour les groupes
export const groupeService = {
  getGroupes: async () => {
    const response = await api.get('/groupes');
    return response.data.data;
  },
  getGroupeById: async (id) => {
    const response = await api.get(`/groupes/${id}`);
    return response.data.data;
  },
  createGroupe: async (groupeData) => {
    const response = await api.post('/groupes', groupeData);
    return response.data.data;
  },
  updateGroupe: async (id, groupeData) => {
    const response = await api.put(`/groupes/${id}`, groupeData);
    return response.data.data;
  },
  deleteGroupe: async (id) => {
    await api.delete(`/groupes/${id}`);
  },
};

// Services pour les clients
export const clientService = {
  getClients: async () => {
    const response = await api.get('/clients');
    return response.data.data;
  },
  getClientById: async (id) => {
    const response = await api.get(`/clients/${id}`);
    return response.data.data;
  },
  createClient: async (clientData) => {
    const response = await api.post('/clients', clientData);
    return response.data.data;
  },
  updateClient: async (id, clientData) => {
    const response = await api.put(`/clients/${id}`, clientData);
    return response.data.data;
  },
  deleteClient: async (id) => {
    await api.delete(`/clients/${id}`);
  },
};

// Services pour les villes
export const cityService = {
  getCities: async () => {
    try {
      const response = await api.get('/cities');
      if (Array.isArray(response.data?.data) && response.data.data.length > 0) {
        return response.data.data;
      }
      return MOROCCO_CITIES;
    } catch {
      return MOROCCO_CITIES;
    }
  },

  getCityById: async (id) => {
    try {
      const response = await api.get(`/cities/${id}`);
      if (response.data?.data) {
        return response.data.data;
      }
    } catch {
      // Fallback local
    }
    const found = MOROCCO_CITIES.find((c) => c.id === Number(id));
    if (!found) {
      throw new Error('Ville non trouvée');
    }
    return found;
  },
};

// Service d'authentification
export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });

    localStorage.setItem('auth_token', response.data.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.data.user));

    return response.data.data;
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData);

    localStorage.setItem('auth_token', response.data.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.data.user));

    return response.data.data;
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    }
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('auth_token');
  },
};

export default api;
