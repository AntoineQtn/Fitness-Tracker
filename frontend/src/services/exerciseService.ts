import api from './api';
import type {Exercise} from '../types';

export const exerciseService = {
    getAll: async (): Promise<Exercise[]> => {
        const response = await api.get('/exercises');
        return response.data;
    },

    getById: async (id: string): Promise<Exercise> => {
        const response = await api.get(`/exercises/${id}`);
        return response.data;
    },

    create: async (exercise: Omit<Exercise, '_id'>): Promise<Exercise> => {
        const response = await api.post('/exercises', exercise);
        return response.data;
    },

    update: async (id: string, exercise: Partial<Exercise>): Promise<Exercise> => {
        const response = await api.put(`/exercises/${id}`, exercise);
        return response.data;
    },

    delete: async (id: string): Promise<void> => {
        const response = await api.delete(`/exercises/${id}`);
        return response.data;
    }
};