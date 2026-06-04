const express = require('express');
const User = require('../task_2/User');
const auth = require('../task_5/auth');
const authAdmin = require('./authAdmin');

const router = express.Router();

// GET /api/admin — тільки для адмінів
// спочатку йде auth (перевірка токена), потім authAdmin (перевірка ролі)
router.get('/admin', auth, authAdmin, async (req, res) => {
  try {
    // адмін може бачити всіх користувачів
    const users = await User.find().select('-password -refreshToken');

    res.status(200).json({
      message: 'Адмін панель — список користувачів',
      total: users.length,
      users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Помилка сервера' });
  }
});

module.exports = router;
