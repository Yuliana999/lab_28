const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// підключення до mongodb
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB підключено успішно'))
  .catch(err => console.log('Помилка підключення до MongoDB:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});
