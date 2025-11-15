import express from 'express';
import cors from 'cors';
import exerciseRoutes from './routes/exerciseRoutes';
import sessionRoutes from './routes/sessionRoutes';

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/exercises', exerciseRoutes);
app.use('/api/sessions', sessionRoutes);

// Route de test
app.get('/', (req, res) => res.send('Server is running'));

export default app;