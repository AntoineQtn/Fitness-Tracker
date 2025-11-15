import { useState } from 'react';
import { exerciseService } from '../services/exerciseService';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faCheck } from '@fortawesome/free-solid-svg-icons';

interface ExerciseFormProps {
    onSuccess: () => void;
}

export default function ExerciseForm({ onSuccess }: ExerciseFormProps) {
    const [nom, setNom] = useState('');
    const [groupeMusculaire, setGroupeMusculaire] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await exerciseService.create({ nom, groupeMusculaire, description });
            setNom('');
            setGroupeMusculaire('');
            setDescription('');
            onSuccess();
        } catch (err) {
            alert('Erreur lors de la création');
            console.error(err);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="...">
                <FontAwesomeIcon icon={faPlus} /> Créer un exercice
            </h2>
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
                        placeholder="Ex: Développé couché"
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
                        placeholder="Ex: Pectoraux"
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
                        placeholder="Description de l'exercice..."
                    />
                </div>

                <button type="submit" className="...">
                    <FontAwesomeIcon icon={faCheck} /> Créer l'exercice
                </button>
            </form>
        </div>
    );
}