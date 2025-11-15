import {useState, useEffect} from 'react';
import type {Session, Exercise} from '../types';
import {sessionService} from '../services/sessionService';
import {exerciseService} from '../services/exerciseService';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faPencil, faTrash, faSave} from '@fortawesome/free-solid-svg-icons';

interface SessionEditModalProps {
    session: Session;
    onClose: () => void;
    onSuccess: () => void;
}

export default function SessionEditModal({session, onClose, onSuccess}: SessionEditModalProps) {
    const [nom, setNom] = useState(session.nom);
    const [description, setDescription] = useState(session.description || '');
    const [date, setDate] = useState(session.date.split('T')[0]);
    const [availableExercises, setAvailableExercises] = useState<Exercise[]>([]);
    const [selectedExercises, setSelectedExercises] = useState(session.exercices);

    useEffect(() => {
        loadExercises();
    }, []);

    const loadExercises = async () => {
        try {
            const data = await exerciseService.getAll();
            setAvailableExercises(data);
        } catch (err) {
            console.error(err);
        }
    };

    const addExercise = (exerciceId: string) => {
        setSelectedExercises([
            ...selectedExercises,
            {
                exerciceId,
                series: [{reps: 0, poids: 0}]
            }
        ]);
    };

    const addSerie = (exerciseIndex: number) => {
        const updated = [...selectedExercises];
        updated[exerciseIndex].series.push({reps: 0, poids: 0});
        setSelectedExercises(updated);
    };

    const updateSerie = (
        exerciseIndex: number,
        serieIndex: number,
        field: 'reps' | 'poids',
        value: number
    ) => {
        const updated = [...selectedExercises];
        updated[exerciseIndex].series[serieIndex][field] = value;
        setSelectedExercises(updated);
    };

    const removeSerie = (exerciseIndex: number, serieIndex: number) => {
        const updated = [...selectedExercises];
        updated[exerciseIndex].series = updated[exerciseIndex].series.filter((_, i) => i !== serieIndex);
        setSelectedExercises(updated);
    };

    const removeExercise = (exerciseIndex: number) => {
        setSelectedExercises(selectedExercises.filter((_, i) => i !== exerciseIndex));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedExercises.length === 0) {
            alert('Ajoutez au moins un exercice à la séance !');
            return;
        }

        try {
            await sessionService.update(session._id!, {
                nom,
                description,
                date,
                exercices: selectedExercises
            });

            onSuccess();
            onClose();
        } catch (err) {
            alert('Erreur lors de la modification');
            console.error(err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
            <div
                className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <FontAwesomeIcon icon={faPencil}/> Modifier l'exercice
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 text-2xl"
                        >
                            ×
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Informations de base */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nom de la séance *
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
                                    Date *
                                </label>
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Description
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={2}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            />
                        </div>

                        {/* Ajouter un exercice */}
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ajouter un exercice
                            </label>
                            <select
                                onChange={(e) => {
                                    if (e.target.value) {
                                        addExercise(e.target.value);
                                        e.target.value = '';
                                    }
                                }}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            >
                                <option value="">-- Sélectionner un exercice --</option>
                                {availableExercises.map((ex) => (
                                    <option key={ex._id} value={ex._id}>
                                        {ex.nom} ({ex.groupeMusculaire})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Exercices sélectionnés */}
                        {selectedExercises.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="font-semibold text-gray-800">
                                    Exercices de la séance ({selectedExercises.length})
                                </h3>

                                {selectedExercises.map((selectedEx, exerciseIndex) => {
                                    const exercise = availableExercises.find(ex => ex._id === selectedEx.exerciceId);

                                    return (
                                        <div
                                            key={exerciseIndex}
                                            className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200"
                                        >
                                            <div className="flex justify-between items-center mb-3">
                                                <h4 className="text-lg font-semibold text-gray-900">
                                                    {exercise?.nom || 'Exercice'}
                                                </h4>
                                                <button
                                                    type="button"
                                                    onClick={() => removeExercise(exerciseIndex)}
                                                    className="text-red-600 hover:text-red-700 font-medium text-sm"
                                                >
                                                    ❌ Retirer exercice
                                                </button>
                                            </div>

                                            {/* Séries */}
                                            <div className="space-y-2">
                                                {selectedEx.series.map((serie, serieIndex) => (
                                                    <div
                                                        key={serieIndex}
                                                        className="flex items-center gap-3 bg-white p-3 rounded border border-gray-300"
                                                    >
                            <span className="text-sm font-medium text-gray-700 min-w-[70px]">
                              Série {serieIndex + 1}:
                            </span>
                                                        <input
                                                            type="number"
                                                            value={serie.reps}
                                                            onChange={(e) => updateSerie(exerciseIndex, serieIndex, 'reps', parseInt(e.target.value) || 0)}
                                                            min="0"
                                                            className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                                        />
                                                        <span className="text-sm text-gray-600">reps</span>
                                                        <input
                                                            type="number"
                                                            value={serie.poids}
                                                            onChange={(e) => updateSerie(exerciseIndex, serieIndex, 'poids', parseFloat(e.target.value) || 0)}
                                                            min="0"
                                                            step="0.5"
                                                            className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                                        />
                                                        <span className="text-sm text-gray-600">kg</span>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeSerie(exerciseIndex, serieIndex)}
                                                            className="text-red-600 hover:text-red-700 text-sm ml-auto"
                                                        >
                                                            <FontAwesomeIcon icon={faTrash}/> Supprimer

                                                        </button>
                                                    </div>
                                                ))}

                                                <button
                                                    type="button"
                                                    onClick={() => addSerie(exerciseIndex)}
                                                    className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                                                >
                                                    ➕ Ajouter une série
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-3 px-4 rounded transition-colors"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded transition-colors"
                            >
                                <FontAwesomeIcon icon={faSave}/> Enregistrer
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}