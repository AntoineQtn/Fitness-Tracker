import { Request, Response } from 'express';
import Session from '../models/Session';

export const getAllSessions = async (req: Request, res: Response) => {
    try {
        const sessions = await Session.find();
        res.status(200).json(sessions);
    } catch (error) {
        console.error('Error fetching sessions:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération des sessions' });
    }
};

export const getSessionById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const session = await Session.findById(id);

        if (!session) {
            return res.status(404).json({ message: 'Session non trouvée' });
        }

        res.status(200).json(session);
    } catch (error) {
        console.error('Error fetching session:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération de la session' });
    }
};

export const createSession = async (req: Request, res: Response) => {
    try {
        const session = new Session(req.body);
        await session.save();
        res.status(201).json(session);
    } catch (error) {
        console.error('Error creating session:', error);
        res.status(500).json({ message: 'Erreur lors de la création de la session' });
    }
};

export const updateSession = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const session = await Session.findByIdAndUpdate(id, req.body, { new: true });

        if (!session) {
            return res.status(404).json({ message: 'Session non trouvée' });
        }

        res.status(200).json(session);
    } catch (error) {
        console.error('Error updating session:', error);
        res.status(500).json({ message: 'Erreur lors de l\'update de la session' });
    }
};

export const deleteSession = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const session = await Session.findByIdAndDelete(id);

        if (!session) {
            return res.status(404).json({ message: 'Session non trouvée' });
        }

        res.status(200).json({ message: 'Session supprimée avec succès' });
    } catch (error) {
        console.error('Error deleting session:', error);
        res.status(500).json({ message: 'Erreur lors de la suppression de la session' });
    }
};