import express from 'express';
import { Key } from './config.js';
import cors from 'cors';
import { connectDatabase } from './DB.js';
import { router } from './routes.js';

const app = express();

const port = Key.PORT;

app.use(cors());
app.use(express.json());
app.use('/api', router);

app.get('/server-health', (req, res) => {
   return res.status(200).json({ message: "Server Running Successfully! "});
});

app.listen(port, async () => {
    console.log("Server Running on Port: ", port);

    await connectDatabase();
});

