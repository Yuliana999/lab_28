const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../task_2/User');
const { generateTokens } = require('../task_4/loginRoute');
require('dotenv').config({ path: '../task_1/.env' });

const router = express.Router();

// POST /api/refresh-token
router.post('/refresh-token', async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ message: 'Refresh токен відсутній' });
    }

    // перевіряємо підпис refresh токена
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    } catch (err) {
      return res.status(403).json({ message: 'Refresh токен недійсний або прострочений' });
    }

    // шукаємо юзера і перевіряємо що токен збігається з тим що в базі
    const user = await User.findById(decoded.id);
    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ message: 'Refresh токен не знайдено в базі' });
    }

    // генеруємо нову пару токенів
    const tokens = generateTokens(user._id, user.role);

    // оновлюємо refresh токен в базі
    user.refreshToken = tokens.refreshToken;
    await user.save();

    res.status(200).json({
      message: 'Токен успішно оновлено',
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Помилка сервера' });
  }
});

module.exports = router;
