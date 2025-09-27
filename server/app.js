import express from 'express';
import connectDB from './db/db.js';
import notesRoute from './routers/notes-route.js';
import usersRoute from './routers/users-route.js';
import dotenv from "dotenv";
import cors from "cors";

dotenv.config({
  path: "./config/config.env",
});

const app = express();
connectDB();

app.use(cors({ origin: 'http://localhost:5173', credentials: true })); // <-- حل مشكلة CORS
app.use(express.json());

app.use('/notes', notesRoute);
app.use('/users', usersRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`🚀 Server is running on port ${PORT}`));
