import {useState, useEffect} from 'react';
import type {Exercise} from '../types';
import {exerciseService} from '../services/exerciseService';
import ExerciseForm from '../components/ExerciseForm';
import ExerciseEditModal from '../components/ExerciseEditModal';  // ← Ajoutez cet import
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faClipboardList, faPencil, faTrash} from '@fortawesome/free-solid-svg-icons';

export default function ExerciseList() {
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);


    useEffect(() => {
        loadExercises();
    }, []);

    const loadExercises = async () => {
        try {
            setLoading(true);
            const data = await exerciseService.getAll();
            setExercises(data);
            setError(null);
        } catch (err) {
            setError('Erreur lors du chargement des exercices');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet exercice ?')) {
            return;
        }

        try {
            await exerciseService.delete(id);
            loadExercises();
        } catch (err) {
            alert('Erreur lors de la suppression');
            console.error(err);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-xl text-gray-600">Chargement...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="...">
                    <FontAwesomeIcon icon={faClipboardList}/> Mes Exercices
                </h1>
                <p className="text-gray-600">Gérez votre bibliothèque d'exercices</p>
            </div>

            {/* Formulaire */}
            <ExerciseForm onSuccess={loadExercises}/>

            {/* Liste des exercices */}
            <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Liste des exercices ({exercises.length})
                </h2>

                {exercises.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <div className="text-6xl mb-4">
                            <FontAwesomeIcon icon={faClipboardList} className="text-gray-300" />
                        </div>
                        <p className="text-gray-600 text-lg">Aucun exercice pour le moment.</p>
                        <p className="text-gray-500 mt-2">Créez votre premier exercice ci-dessus !</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {exercises.map((exercise) => (
                            <div
                                key={exercise._id}
                                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-t-4 border-blue-500"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="text-xl font-bold text-gray-900">{exercise.nom}</h3>
                                </div>

                                <div className="mb-4">
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium">
                    {exercise.groupeMusculaire}
                  </span>
                                </div>

                                {exercise.description && (
                                    <p className="text-gray-600 text-sm mb-4">{exercise.description}</p>
                                )}

                                <div className="flex gap-2">
                                    <button onClick={() => setEditingExercise(exercise)} className="...">
                                        <FontAwesomeIcon icon={faPencil} /> Modifier
                                    </button>
                                    <button onClick={() => handleDelete(exercise._id!)} className="...">
                                        <FontAwesomeIcon icon={faTrash} /> Supprimer
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            {editingExercise && (
                <ExerciseEditModal
                    exercise={editingExercise}
                    onClose={() => setEditingExercise(null)}
                    onSuccess={loadExercises}
                />
            )}
        </div>
    );
}