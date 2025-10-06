import fastify from 'fastify';
import fastifyCors from '@fastify/cors';
import fastifyMultipart from '@fastify/multipart';
import { errorHandler } from './middlewares/apiError.js';
import routes from './routes/index.js';

const app = fastify();

app.register(fastifyCors, {
    origin: true,
    methods: 'GET,POST,PUT,DELETE,PATCH',
    allowedHeaders: 'Content-Type,Authorization',
    credentials: true,
    preflightContinue: true,
    optionsSuccessStatus: 204,
});

app.setErrorHandler(errorHandler);
  
app.register(fastifyMultipart, { attachFieldsToBody: true });

app.register(routes);

app.get('/', async (request, reply) => {
    return { message: 'Welcome to Facade-AI REST Server!' };
});

app.get('/health', async (request, reply) => {
    return { status: 'OK' };
});

 export default app;