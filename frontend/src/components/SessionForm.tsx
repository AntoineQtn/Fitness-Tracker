import { useState, useEffect } from 'react';
import type { Exercise } from '../types';
import { exerciseService } from '../services/exerciseService';
import { sessionService } from '../services/sessionService';

interface SessionFormProps {
    onSuccess: () => void;
}

export default function SessionForm({ onSuccess }: SessionFormProps) {
    const [nom, setNom] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [availableExercises, setAvailableExercises] = useState<Exercise[]>([]);
    const [selectedExercises, setSelectedExercises] = useState<{
        exerciceId: string;
        series: { reps: number; poids: number }[];
    }[]>([]);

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
                series: [{ reps: 0, poids: 0 }]
            }
        ]);
    };

    const addSerie = (exerciseIndex: number) => {
        const updated = [...selectedExercises];
        updated[exerciseIndex].series.push({ reps: 0, poids: 0 });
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
            await sessionService.create({
                nom,
                description,
                date,
                exercices: selectedExercises
            });

            setNom('');
            setDescription('');
            setDate('');
            setSelectedExercises([]);

            onSuccess();
            alert('Séance créée avec succès ! 🎉');
        } catch (err) {
            alert('Erreur lors de la création');
            console.error(err);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">➕ Créer une séance</h2>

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
                            placeholder="Ex: Séance Push"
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
                        placeholder="Description de la séance..."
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
                                            ❌ Retirer
                                        </button>
                                    </div>

                                    {/* Séries */}
                                    <div className="space-y-2">
                                        {selectedEx.series.map((serie, serieIndex) => (
                                            <div
                                                key={serieIndex}
                                                className="flex flex-wrap items-center gap-2 sm:gap-3 bg-white p-3 rounded border border-gray-300"                                            >
                        <span className="text-sm font-medium text-gray-700 min-w-[70px]">
                          Série {serieIndex + 1}:
                        </span>
                                                <input
                                                    type="number"
                                                    value={serie.reps}
                                                    onChange={(e) => updateSerie(exerciseIndex, serieIndex, 'reps', parseInt(e.target.value) || 0)}
                                                    placeholder="Reps"
                                                    min="0"
                                                    className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                                />
                                                <span className="text-sm text-gray-600">reps</span>
                                                <input
                                                    type="number"
                                                    value={serie.poids}
                                                    onChange={(e) => updateSerie(exerciseIndex, serieIndex, 'poids', parseFloat(e.target.value) || 0)}
                                                    placeholder="Poids"
                                                    min="0"
                                                    step="0.5"
                                                    className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                                />
                                                <span className="text-sm text-gray-600">kg</span>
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

                <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md transition-colors text-lg"
                >
                    ✅ Créer la séance
                </button>
            </form>
        </div>
    );
}