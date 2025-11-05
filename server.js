import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import callLogsRouter from './routes/callLogs.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors({
	origin: process.env.CORS_ORIGIN || '*',
	methods: ['GET'],
	credentials: false,
}));

app.use(express.json());

// API routes
app.use('/api/call-logs', callLogsRouter);

// Healthcheck
app.get('/api/health', (_req, res) => {
	res.json({ status: 'ok' });
});

const port = parseInt(process.env.PORT || '3001', 10);
app.listen(port, () => {
	console.log(`Server listening on http://localhost:${port}`);
});


