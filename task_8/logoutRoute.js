const express = require('express');
const User = require('../task_2/User');
const auth = require('../task_5/auth');

const router = express.Router();

// POST /api/logout
router.post('/logout', auth, async (req, res) => {
  try {
    // знаходимо юзера і видаляємо його refresh токен з бази
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'Користувача не знайдено' });
    }

    // обнуляємо refresh токен — після цього оновити access токен неможливо
    user.refreshToken = null;
    await user.save();

    res.status(200).json({ message: 'Ви успішно вийшли з системи' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Помилка сервера' });
  }
});

module.exports = router;
