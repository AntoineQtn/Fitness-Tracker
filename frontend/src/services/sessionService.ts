import api from './api';
import type {Session} from '../types';

export const sessionService = {
    getAll: async (): Promise<Session[]> => {
        const response = await api.get('/sessions');
        return response.data;
    },

    getById: async (id: string): Promise<Session> => {
        const response = await api.get(`/sessions/${id}`);
        return response.data;
    },

    create: async (session: Omit<Session, '_id'>): Promise<Session> => {
        const response = await api.post('/sessions', session);
        return response.data;
    },

    update: async (id: string, session: Partial<Session>): Promise<Session> => {
        const response = await api.put(`/sessions/${id}`, session);
        return response.data;
    },

    delete: async (id: string): Promise<void> => {
        await api.delete(`/sessions/${id}`);
    }
};