import {useState, useEffect} from 'react';
import {exerciseService} from '../services/exerciseService';
import {sessionService} from '../services/sessionService';
import type {Exercise, Session} from '../types';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChartLine} from "@fortawesome/free-solid-svg-icons";

export default function Progression() {

    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [sessions, setSessions] = useState<Session[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [viewType, setViewType] = useState<"exercise" | "muscle">("exercise");
    const [selectedValue, setSelectedValue] = useState<string | null>(null);

    const uniqueMuscleGroups = Array.from(new Set(exercises.map(ex => ex.groupeMusculaire)));

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [exercisesData, sessionsData] = await Promise.all([
                exerciseService.getAll(),
                sessionService.getAll(),
            ])
            setExercises(exercisesData);
            setSessions(sessionsData);
        } catch (err) {
            setError('Erreur lors du calcul de la progression :')
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    <FontAwesomeIcon icon={faChartLine}/> Progression
                </h1>
                <p className="text-gray-600">
                    Visualisez votre progression ici
                </p>
            </div>

            {/* Affichage erreur */}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}

            {/* Section Sélecteurs */}
            <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    📊 Sélectionner la vue
                </h2>

                {/* Sélecteur de type de vue */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Afficher par :
                    </label>
                    <select
                        value={viewType}
                        onChange={(e) => {
                            setViewType(e.target.value as "exercise" | "muscle");
                            setSelectedValue(null);
                        }}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    >
                        <option value="exercise">Par exercice</option>
                        <option value="muscle">Par groupe musculaire</option>
                    </select>
                </div>

                {/* Sélecteur conditionnel */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sélectionner :
                    </label>

                    {viewType === "exercise" ? (
                        <select
                            value={selectedValue || ""}
                            onChange={(e) => setSelectedValue(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        >
                            <option value="">-- Sélectionner un exercice --</option>
                            {exercises.map(ex => (
                                <option key={ex._id} value={ex._id}>
                                    {ex.nom}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <select
                            value={selectedValue || ""}
                            onChange={(e) => setSelectedValue(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        >
                            <option value="">-- Sélectionner un groupe musculaire --</option>
                            {uniqueMuscleGroups.map(group => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            ))}
                        </select>
                    )}
                </div>
            </div>
        </div>
    );
}