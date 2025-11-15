import { Schema, model, Document } from 'mongoose';

// Interface pour une série
interface ISerie {
    reps: number;
    poids: number;
}

// Interface pour un exercice dans la séance
interface IExerciceSession {
    exerciceId: Schema.Types.ObjectId;
    series: ISerie[];

}

// Interface principale
interface ISession extends Document {
    nom: string;
    description?: string;
    date: Date;
    exercices: IExerciceSession[];

}

// Schema
const sessionSchema = new Schema({
    nom: { type: String, required: true },
    date: { type: Date, required: true },
    description: { type: String },
    exercices: [{
        exerciceId: { type: Schema.Types.ObjectId, ref: 'Exercise', required: true },
        series: [{
            reps: { type: Number, required: true },
            poids: { type: Number, required: true }
        }]
    }]
}, { timestamps: true });

export default model<ISession>('Session', sessionSchema);