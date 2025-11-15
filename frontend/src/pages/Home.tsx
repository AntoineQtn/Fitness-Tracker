import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-xl p-8 text-white">
                <h1 className="text-4xl font-bold mb-4">🏋️ Fitness Tracker</h1>
                <p className="text-xl text-blue-100">
                    Suivez vos entraînements, progressez jour après jour
                </p>
            </div>

            {/* Features Cards */}
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">                {/* Card Exercices */}
                <Link
                    to="/exercises"
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-green-500"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl">📋</div>
                        <h2 className="text-2xl font-bold text-gray-800">Exercices</h2>
                    </div>
                    <p className="text-gray-600 mb-4">
                        Gérez votre bibliothèque d'exercices personnalisée
                    </p>
                    <ul className="space-y-2 text-gray-700">
                        <li className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            Créer de nouveaux exercices
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            Organiser par groupe musculaire
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            Ajouter des descriptions détaillées
                        </li>
                    </ul>
                </Link>

                {/* Card Séances */}
                <Link
                    to="/sessions"
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-blue-500"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl">💪</div>
                        <h2 className="text-2xl font-bold text-gray-800">Séances</h2>
                    </div>
                    <p className="text-gray-600 mb-4">
                        Enregistrez et suivez vos entraînements
                    </p>
                    <ul className="space-y-2 text-gray-700">
                        <li className="flex items-center gap-2">
                            <span className="text-blue-500">✓</span>
                            Créer des séances personnalisées
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-500">✓</span>
                            Suivre séries, reps et poids
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-500">✓</span>
                            Visualiser votre historique
                        </li>
                    </ul>
                </Link>
            </div>

            {/* Stats / Info Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Pourquoi utiliser Fitness Tracker ?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
                    <div>
                        <div className="text-3xl font-bold text-blue-600 mb-2">📊</div>
                        <h4 className="font-semibold text-gray-800 mb-1">Suivi précis</h4>
                        <p className="text-sm text-gray-600">Enregistrez chaque répétition et progression</p>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-green-600 mb-2">📈</div>
                        <h4 className="font-semibold text-gray-800 mb-1">Progression visible</h4>
                        <p className="text-sm text-gray-600">Visualisez vos gains au fil du temps</p>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-purple-600 mb-2">🎯</div>
                        <h4 className="font-semibold text-gray-800 mb-1">Motivation</h4>
                        <p className="text-sm text-gray-600">Restez motivé avec vos statistiques</p>
                    </div>
                </div>
            </div>
        </div>
    );
}