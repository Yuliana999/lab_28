const jwt = require('jsonwebtoken');
require('dotenv').config({ path: '../task_1/.env' });

// middleware для перевірки access токена
const auth = (req, res, next) => {
  // дістаємо токен з заголовка Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: 'Токен відсутній. Авторизуйтесь' });
  }

  try {
    // перевіряємо і розшифровуємо токен
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decoded; // зберігаємо дані юзера в req
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Токен недійсний або термін дії закінчився' });
  }
};

module.exports = auth;
