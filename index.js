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

// підключення маршрутів
const registerRoute = require('./task_3/registerRoute');
const { router: loginRoute } = require('./task_4/loginRoute');
const userInfoRoute = require('./task_5/userInfoRoute');
const refreshTokenRoute = require('./task_6/refreshTokenRoute');
const adminRoute = require('./task_7/adminRoute');
const logoutRoute = require('./task_8/logoutRoute');

app.use('/api', registerRoute);
app.use('/api', loginRoute);
app.use('/api', userInfoRoute);
app.use('/api', refreshTokenRoute);
app.use('/api', adminRoute);
app.use('/api', logoutRoute);

// базовий маршрут для перевірки
app.get('/', (req, res) => {
  res.json({ message: 'JWT Auth API — лабораторна робота №28' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});
