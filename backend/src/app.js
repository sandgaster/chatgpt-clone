import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

import chatRouter from './routes/chat.route.js';


app.use(express.json());


app.use('/api', chatRouter);






export default app;