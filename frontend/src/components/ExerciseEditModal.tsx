import { useState } from 'react';
import type {Exercise} from '../types';
import { exerciseService } from '../services/exerciseService';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPencil, faTimes, faSave } from '@fortawesome/free-solid-svg-icons';

interface ExerciseEditModalProps {
    exercise: Exercise;
    onClose: () => void;
    onSuccess: () => void;
}

export default function ExerciseEditModal({ exercise, onClose, onSuccess }: ExerciseEditModalProps) {
    const [nom, setNom] = useState(exercise.nom);
    const [groupeMusculaire, setGroupeMusculaire] = useState(exercise.groupeMusculaire);
    const [description, setDescription] = useState(exercise.description || '');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await exerciseService.update(exercise._id!, {
                nom,
                groupeMusculaire,
                description
            });

            onSuccess();
            onClose();
        } catch (err) {
            alert('Erreur lors de la modification');
            console.error(err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <FontAwesomeIcon icon={faPencil} /> Modifier l'exercice
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 text-2xl"
                        >
                            ×
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Nom de l'exercice *
                            </label>
                            <input
                                type="text"
                                value={nom}
                                onChange={(e) => setNom(e.target.value)}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Groupe musculaire *
                            </label>
                            <input
                                type="text"
                                value={groupeMusculaire}
                                onChange={(e) => setGroupeMusculaire(e.target.value)}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Description
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            />
                        </div>

                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded transition-colors"
                            >
                                <FontAwesomeIcon icon={faTimes} className="text-2xl" />
                            </button>
                            <button
                                type="submit"
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors"
                            >
                                <FontAwesomeIcon icon={faSave} /> Enregistrer
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}