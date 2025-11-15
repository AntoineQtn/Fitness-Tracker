import request from 'supertest';
import {MongoMemoryServer} from 'mongodb-memory-server';
import mongoose from 'mongoose';
import app from '../app';
import Exercise from '../models/Exercise';
import Session from '../models/Session';

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    await mongoose.connect(mongoUri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

afterEach(async () => {
    await Exercise.deleteMany({});
    await Session.deleteMany({});
});

describe('Session API', () => {

    it('should return empty array when no sessions', async () => {
        const response = await request(app).get('/api/sessions');
        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    it('should create a new session', async () => {
        const exercise = new Exercise({
            nom: 'Développé couché',
            groupeMusculaire: 'Pectoraux'
        });
        await exercise.save();

        const newSession = {
            nom: 'Séance Push',
            date: '2024-11-05',
            exercices: [
                {
                    exerciceId: exercise._id,
                    series: [
                        {reps: 10, poids: 60}
                    ]
                }
            ]
        };

        const response = await request(app)
            .post('/api/sessions')
            .send(newSession);

        expect(response.status).toBe(201);
        expect(response.body.nom).toBe('Séance Push');
        expect(response.body.exercices[0].series[0].reps).toBe(10);

    });

    it('should get session by id', async () => {
        const exercise = new Exercise({
            nom: 'Développé couché',
            groupeMusculaire: 'Pectoraux'
        });
        await exercise.save();

        const session = new Session({
            nom: 'Séance Push',
            date: '2024-11-05',
            exercices: [{
                exerciceId: exercise._id,
                series: [{ reps: 10, poids: 60 }]
            }]
        });
        await session.save();

        const response = await request(app).get(`/api/sessions/${session._id}`);

        expect(response.status).toBe(200);
        expect(response.body.nom).toBe('Séance Push');
    });

    it('should modify session by id', async () => {
        const exercise = new Exercise({
            nom: 'Développé couché',
            groupeMusculaire: 'Pectoraux'
        });
        await exercise.save();

        const session = new Session({
            nom: 'Séance Push',
            date: '2024-11-05',
            exercices: [{
                exerciceId: exercise._id,
                series: [{ reps: 10, poids: 60 }]
            }]
        });
        await session.save();

        const updatedData = {
            nom: 'Séance Push Modifiée',
            date: '2024-11-05',
            exercices: [{
                exerciceId: exercise._id,
                series: [{ reps: 12, poids: 65 }]
            }]
        };

        const response = await request(app)
            .put(`/api/sessions/${session._id}`)
            .send(updatedData);

        expect(response.status).toBe(200);
        expect(response.body.nom).toBe('Séance Push Modifiée');
        expect(response.body.exercices[0].series[0].reps).toBe(12);
    });

    it('should delete session by id', async () => {
        const exercise = new Exercise({
            nom: 'Développé couché',
            groupeMusculaire: 'Pectoraux'
        });
        await exercise.save();

        const session = new Session({
            nom: 'Séance Push',
            date: '2024-11-05',
            exercices: [{
                exerciceId: exercise._id,
                series: [{ reps: 10, poids: 60 }]
            }]
        });
        await session.save();

        const response = await request(app).delete(`/api/sessions/${session._id}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Session supprimée avec succès');

        const deletedSession = await Session.findById(session._id);
        expect(deletedSession).toBeNull();
    });
});

