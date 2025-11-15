export interface Exercise {
    _id?: string;
    nom: string;
    groupeMusculaire: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface Serie {
    reps: number;
    poids: number;
}

export interface ExerciceSession {
    exerciceId: string;
    series: Serie[];
}

export interface Session {
    _id?: string;
    nom: string;
    description?: string;
    date: string;
    exercices: ExerciceSession[];
    createdAt?: string;
    updatedAt?: string;
}