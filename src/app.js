import express from 'express';
import siteRoutes from './routes/siteRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1/sites', siteRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;