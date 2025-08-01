import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import userRoutes from './routes/user.routes.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors(), express.json());

// dummy MongoDB URI (or use local MongoDB)
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('\nMongoDB connected\n'))
  .catch(err => console.error(err));

app.use('/api/user', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`\nServer running on ${PORT}\n`));