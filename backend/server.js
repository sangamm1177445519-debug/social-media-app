import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import postRoutes from './routes/post.js';

dotenv.config();

const app = express();

// CORS को पूरी तरह खोल दिया है ताकि कोई भी रिक्वेस्ट ब्लॉक न हो
app.use(cors()); 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// अपलोडेड फोटोज को एक्सेस करने का रास्ता
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/posts', postRoutes);

// MongoDB URL
const MONGO_URI = "mongodb://127.0.0.1:27017/socialmedia"; 

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} ye aya`);
});