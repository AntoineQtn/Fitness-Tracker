import type {Exercise, Session} from '../types';

/**
 * Calcule le volume total d'un exercice dans une séance
 * Volume = somme de (reps × poids) pour toutes les séries
 */
export const calculateVolumeForExercise = (
    session: Session,
    exerciceId: string
): number => {
    // 1. Trouver l'exercice dans la séance avec find()
const exercise = session.exercices.find(exercise => exercise.exerciceId === exerciceId)
    // 2. Si l'exercice n'existe pas, retourner 0
if (!exercise){
    return 0;
}
    // 3. Calculer le volume total avec reduce()
const volume = exercise.series.reduce((acc, serie) => acc + serie.reps * serie.poids, 0)
    // 4. Retourner le volume
    return volume;
};

export const calculateVolumeForMuscularGroup = (
    session: Session,
    groupeMusculaire: string,
    exercises: Exercise[]
): number => {
    return session.exercices.reduce((totalVolume, exercice) => {
        // 1. Trouver l'exercice complet
        const exerciceComplet = exercises.find(ex => ex._id === exercice.exerciceId);

        // 2. Si pas trouvé, retourner le total actuel
        if (!exerciceComplet) {
            return totalVolume;
        }

        // 3. Si le groupe ne correspond pas, retourner le total actuel
        if (exerciceComplet.groupeMusculaire !== groupeMusculaire) {
            return totalVolume;
        }

        // 4. Calculer le volume de cet exercice
        const volumeExercice = calculateVolumeForExercise( session, exercice.exerciceId);

        // 5. Ajouter au total et retourner
        return totalVolume + volumeExercice;
    }, 0);
};