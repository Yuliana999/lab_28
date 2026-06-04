const express = require('express');
const User = require('../task_2/User');
const auth = require('./auth');

const router = express.Router();

// GET /api/user-info — захищений маршрут, тільки для авторизованих
router.get('/user-info', auth, async (req, res) => {
  try {
    // req.user.id береться з розшифрованого JWT токена
    const user = await User.findById(req.user.id).select('-password -refreshToken');

    if (!user) {
      return res.status(404).json({ message: 'Користувача не знайдено' });
    }

    res.status(200).json({
      message: 'Дані користувача',
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Помилка сервера' });
  }
});

module.exports = router;
