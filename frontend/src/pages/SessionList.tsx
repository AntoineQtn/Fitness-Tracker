import { useState, useEffect } from 'react';
import type {Session} from '../types';
import { sessionService } from '../services/sessionService';
import SessionForm from '../components/SessionForm';
import SessionEditModal from '../components/SessionEditModal';  // ← Ajoutez
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faCalendar, faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';

export default function SessionList() {
    const [sessions, setSessions] = useState<Session[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [editingSession, setEditingSession] = useState<Session | null>(null);


    useEffect(() => {
        loadSessions();
    }, []);

    const loadSessions = async () => {
        try {
            setLoading(true);
            const data = await sessionService.getAll();
            setSessions(data);
            setError(null);
        } catch (err) {
            setError('Erreur lors du chargement des séances');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette séance ?')) {
            return;
        }
        try {
            await sessionService.delete(id);
            loadSessions();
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
                    <FontAwesomeIcon icon={faDumbbell} /> Mes Séances
                </h1>
                <p className="text-gray-600">Suivez vos entraînements et votre progression</p>
            </div>

            {/* Formulaire */}
            <SessionForm onSuccess={loadSessions} />

            {/* Liste des séances */}
            <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Historique des séances ({sessions.length})
                </h2>

                {sessions.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <div className="text-6xl mb-4">💪</div>
                        <p className="text-gray-600 text-lg">Aucune séance pour le moment.</p>
                        <p className="text-gray-500 mt-2">Créez votre première séance ci-dessus !</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {sessions.map((session) => {
                            const totalSeries = session.exercices.reduce(
                                (total, ex) => total + ex.series.length,
                                0
                            );

                            return (
                                <div
                                    key={session._id}
                                    className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-green-500"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-1">
                                                {session.nom}
                                            </h3>
                                            <p className="text-gray-500 text-sm">
                                                <FontAwesomeIcon icon={faCalendar} /> {new Date(session.date).toLocaleDateString('fr-FR', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => setEditingSession(session)}
                                            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors"
                                        >
                                            <FontAwesomeIcon icon={faPencil} /> Modifier
                                        </button>
                                        <button
                                            onClick={() => handleDelete(session._id!)}
                                            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded transition-colors"
                                        >
                                            <FontAwesomeIcon icon={faTrash} /> Supprimer
                                        </button>
                                    </div>

                                    {session.description && (
                                        <p className="text-gray-600 mb-4">{session.description}</p>
                                    )}

                                    {/* Stats */}
                                    <div className="flex flex-wrap gap-2 sm:gap-4 mb-4">
                                        <div className="bg-blue-50 px-4 py-2 rounded-lg">
                      <span className="text-blue-800 font-semibold">
                        {session.exercices.length} exercice(s)
                      </span>
                                        </div>
                                        <div className="bg-green-50 px-4 py-2 rounded-lg">
                      <span className="text-green-800 font-semibold">
                        {totalSeries} série(s)
                      </span>
                                        </div>
                                    </div>

                                    {/* Détails des exercices */}
                                    <div className="space-y-3">
                                        {session.exercices.map((ex, index) => (
                                            <div
                                                key={index}
                                                className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                                            >
                                                <h4 className="font-semibold text-gray-800 mb-2">
                                                    Exercice #{index + 1}
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {ex.series.map((serie, serieIndex) => (
                                                        <div
                                                            key={serieIndex}
                                                            className="bg-white px-3 py-1 rounded border border-gray-300 text-sm"
                                                        >
                              <span className="font-medium text-gray-700">
                                Série {serieIndex + 1}:
                              </span>{' '}
                                                            <span className="text-blue-600 font-semibold">
                                {serie.reps} reps
                              </span>{' '}
                                                            <span className="text-gray-500">×</span>{' '}
                                                            <span className="text-green-600 font-semibold">
                                {serie.poids} kg
                              </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
            {editingSession && (
                <SessionEditModal
                    session={editingSession}
                    onClose={() => setEditingSession(null)}
                    onSuccess={loadSessions}
                />
            )}
        </div>
    );
}