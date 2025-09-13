import express from 'express';
import cors from 'cors';
import authRoutes from "../routes/auth.routes.js"
import { MErrorHandled } from '../middleware/error.middleware.js';
import { connectRedis } from '../configs/redis.config.js';

connectRedis();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use("/api/v1/auth", authRoutes);
// app.use("/api/v1/auth", adminRoutes);

//error handler
app.use(MErrorHandled);


app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000")
})