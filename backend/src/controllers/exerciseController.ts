import {Request, Response} from 'express';
import Exercise from '../models/Exercise';

export const getAllExercises = async (req: Request, res: Response) => {
    try {
        const exercises = await Exercise.find();
        res.status(200).json(exercises);
    } catch (error) {
        console.error('Error fetching exercises:', error);
        res.status(500).json({message: 'Erreur lors de la récupération des exercices'});
    }
};

export const getExerciseById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const exercise = await Exercise.findById(id);

        if (!exercise) {
            return res.status(404).json({message: 'Exercice non trouvé'});
        }

        res.status(200).json(exercise);
    } catch (error) {
        console.error('Error fetching exercise:', error);
        res.status(500).json({message: 'Erreur lors de la récupération de l\'exercice'});
    }
};

export const createExercise = async (req: Request, res: Response) => {
    try {
        const exercise = new Exercise(req.body);
        await exercise.save();
        res.status(201).json(exercise);
    } catch (error) {
        console.error('Error creating exercise:', error);
        res.status(500).json({message: 'Erreur lors de la création de l\'exercice'});
    }
};

export const updateExercise = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const exercise = await Exercise.findByIdAndUpdate(id, req.body, {new: true});

        if (!exercise) {
            return res.status(404).json({message: 'Exercice non trouvé'});
        }

        res.status(200).json(exercise);
    } catch (error) {
        console.error('Error updating exercise:', error);
        res.status(500).json({message: 'Erreur lors de l\'update de l\'exercice'});
    }
};

export const deleteExercise = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const exercise = await Exercise.findByIdAndDelete(id);

        if (!exercise) {
            return res.status(404).json({message: 'Exercice non trouvé'});
        }

        res.status(200).json({message: 'Exercice supprimé avec succès'});
    } catch (error) {
        console.error('Error deleting exercise:', error);
        res.status(500).json({message: 'Erreur lors de la suppression de l\'exercice'});
    }
};

