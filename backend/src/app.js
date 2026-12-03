import express from 'express';
import main from './index.js';
const app = express();
import chatRouter from './routes/chat.route.js';


app.use(express.json());


app.use('/user', chatRouter);






export default app;