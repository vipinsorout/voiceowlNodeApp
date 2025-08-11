import express, { request } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { router } from './routes/defaultRoute';
import { requestLogger } from './middleware/requestLogger';
import { connectToDatabase } from './service/DBO';
dotenv.config();
const app = express();
const port = process.env.PORT;
connectToDatabase(process.env.MONGO_URI || 'mongodb://localhost:27017/voiceowl'); 
app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use(express.urlencoded({ extended: true }));

app.use('/', router);

app.listen(port, () => {
  return console.log(`Express is listening at http://localhost:${port}`);
});