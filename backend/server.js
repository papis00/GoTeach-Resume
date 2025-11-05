import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import resumeRoutes from './routes/resumeRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = 4000;

app.use(cors());

// connect DB
connectDB();

// middleware
app.use(express.json());

app.use('/api/auth', userRoutes);
app.use('/api/resume', resumeRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
    setHeaders: (res, path) => {
        res.set('Access-Control-Allow-Origin', 'http://localhost:5173');
    }
}));

// routes
app.get('/', (req, res) => {
    res.send('Hello from the backend server!');
})

app.listen(PORT, () => {
    console.log(`Server Started on http://localhost:${PORT}`);
})