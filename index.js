import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());

const origins = process.env.CLIENT_ORIGINS ? process.env.CLIENT_ORIGINS.split(',') : ['http://localhost:3000'];
app.use(cors({ origin: origins, methods: ['GET', 'POST', 'PUT', 'DELETE'] }));
app.use(helmet());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// simple health route for quick verification
app.get('/', (req, res) => res.json({ message: 'User Management API running' }));

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5001}`);
});

const PORT = process.env.PORT || 5000;
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5001}`);
});

const server = app.listen(PORT, () => {
	const url = `http://localhost:${PORT}`;
	console.log(`Server running on port ${PORT}`);
	console.log(`Open ${url} in your browser or use curl to test endpoints.`);
});

server.on('error', (err) => {
	if (err && err.code === 'EADDRINUSE') {
		console.error(`\nError: Port ${PORT} is already in use (EADDRINUSE).`);
		console.error('Possible fixes:');
		console.error(` - stop the process using port ${PORT} (see instructions in README or run: netstat -ano | findstr :${PORT} && taskkill /PID <pid> /F)`);
		console.error(` - or set a different PORT before starting, e.g. PORT=5001 npm run dev`);
		process.exit(1);
	}
	console.error('Server error:', err);
	process.exit(1);
});
