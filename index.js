import express from 'express';
import dotenv from "dotenv";
import routerAPI from './routes/index.js';
import connectDB from './config/db.js';
import cors from 'cors';

dotenv.config(); 


const app = express();
app.use(cors());
app.use(express.urlencoded());
app.use(express.json())
app.use('/uploads', express.static('uploads'));
app.use(express.static('public'));

const port = process.env.PORT;
connectDB();

app.listen(port, () => {
    console.log(`Servidor en el puerto ${port}`)
})

routerAPI(app);