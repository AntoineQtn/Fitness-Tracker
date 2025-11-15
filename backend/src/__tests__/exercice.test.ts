import request from 'supertest';
import {MongoMemoryServer} from 'mongodb-memory-server';
import mongoose from 'mongoose';
import app from '../app';
import Exercise from '../models/Exercise';

let mongoServer: MongoMemoryServer;

// AVANT tous les tests : setup
beforeAll(async () => {
    // Créer une base MongoDB en mémoire
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    // Se connecter à cette base
    await mongoose.connect(mongoUri);
});

// APRÈS tous les tests : cleanup
afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

// APRÈS chaque test : nettoyer les données
afterEach(async () => {
    await Exercise.deleteMany({});
});

// TESTS
describe('Exercise API', () => {

    // Test 1 : GET tous les exercices (vide au départ)
    it('should return empty array when no exercises', async () => {
        const response = await request(app).get('/api/exercises');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    // Test 2 : Créer un exercice
    it('should create a new exercise', async () => {
        const newExercise = {
            nom: 'Développé couché',
            groupeMusculaire: 'Pectoraux',
            description: 'Exercice de base'
        };

        const response = await request(app)
            .post('/api/exercises')
            .send(newExercise);

        expect(response.status).toBe(201);
        expect(response.body.nom).toBe('Développé couché');
        expect(response.body).toHaveProperty('_id');
    });

    it('should get exercise by id', async () => {
        // 1. Créer d'abord un exercice
        const exercise = new Exercise({
            nom: 'Squat',
            groupeMusculaire: 'Jambes',
            description: 'Exercice jambes'
        });
        await exercise.save();

        // 2. Le récupérer par ID
        const response = await request(app).get(`/api/exercises/${exercise._id}`);

        // 3. Vérifications
        expect(response.status).toBe(200);
        expect(response.body.nom).toBe('Squat');
    });

    it('should modify exercise by id', async () => {
        const exercise = new Exercise({
            nom: 'Squat',
            groupeMusculaire: 'Jambes',
            description: 'Exercice jambes'
        });
        await exercise.save();

        const updatedExercise = {
            nom: 'Squat',
            groupeMusculaire: 'Jambes',
        }

        const response = await request(app)
            .put(`/api/exercises/${exercise._id}`)
            .send(updatedExercise);

        expect(response.status).toBe(200);
        expect(response.body.nom).toBe('Squat');
        expect(response.body.groupeMusculaire).toBe('Jambes');
        expect(response.body.description).toBe('Exercice jambes');

    });

    it('should delete exercise by id', async () => {
        const exercice = new Exercise({
            nom: 'Squat',
            groupeMusculaire: 'Jambes',
            description: 'Exercice jambes'
        });
        await exercice.save();

        const response = await request(app).delete(`/api/exercises/${exercice._id}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Exercice supprimé avec succès');

        // Bonus : vérifier que l'exercice n'existe plus
        const deletedExercise = await Exercise.findById(exercice._id);
        expect(deletedExercise).toBeNull();
    });

    it('should return 404 for non-existent exercise', async () => {
        const fakeId = new mongoose.Types.ObjectId();
        const response = await request(app).get(`/api/exercises/${fakeId}`);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Exercice non trouvé');
    });
});