import express from 'express';
import cors from 'cors';
import 'express-async-errors'; // to catch async errors in global handler
import { connectDB } from './db';
import { errorHandler } from './middleware/errorHandler';

import authRoutes from './routes/auth';
import recordsRoutes from './routes/records';
import dashboardRoutes from './routes/dashboard';

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/records', recordsRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
