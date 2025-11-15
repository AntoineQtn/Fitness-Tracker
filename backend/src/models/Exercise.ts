import {Schema, model, Document} from 'mongoose';

interface IExercise extends Document {
    nom: string,
    groupeMusculaire: string,
    description?: string
}

const ExerciseSchema = new Schema({
        nom: {type: String, required: true},
        groupeMusculaire: {type: String, required: true},
        description: {type: String, required: false}
    },
    {timestamps: true}
);

export default model<IExercise>('Exercise', ExerciseSchema);