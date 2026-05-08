import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import travelRoutes from './routes/travel';
import { swaggerSpec } from './config/swagger';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/swagger.json', (req, res) => {
    res.json(swaggerSpec);
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/routes', travelRoutes);

app.use(errorHandler);

export default app;
